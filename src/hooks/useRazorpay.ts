import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface ShopDetails {
  shopName: string;
  ownerName: string;
  mobile: string;
  address: string;
  pinCode: string;
}

interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
}

declare global {
  interface Window {
    Razorpay: any;
  }
}

export const useRazorpay = () => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const loadRazorpayScript = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const initiatePayment = async (
    amount: number,
    billNumber: string,
    shopDetails: ShopDetails,
    items: OrderItem[],
    totalItems: number,
    onSuccess: () => void,
    onFailure: () => void
  ) => {
    setLoading(true);

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error("Failed to load payment gateway");
      }

      // Create order via edge function
      const { data, error } = await supabase.functions.invoke("create-razorpay-order", {
        body: {
          amount,
          billNumber,
          shopDetails,
          items,
          totalItems,
        },
      });

      if (error || !data) {
        throw new Error(error?.message || "Failed to create order");
      }

      const options = {
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: "COCAODO",
        description: `Order ${billNumber}`,
        order_id: data.orderId,
        handler: async (response: any) => {
          try {
            // Verify payment
            const { error: verifyError } = await supabase.functions.invoke(
              "verify-razorpay-payment",
              {
                body: {
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                },
              }
            );

            if (verifyError) {
              throw new Error("Payment verification failed");
            }

            toast({
              title: "Payment Successful",
              description: "Your order has been placed successfully!",
            });
            onSuccess();
          } catch (err: any) {
            toast({
              title: "Verification Failed",
              description: err.message,
              variant: "destructive",
            });
            onFailure();
          }
        },
        prefill: {
          name: shopDetails.ownerName,
          contact: shopDetails.mobile,
        },
        notes: {
          shop_name: shopDetails.shopName,
          address: shopDetails.address,
        },
        theme: {
          color: "#6B1F3D",
        },
        modal: {
          ondismiss: () => {
            toast({
              title: "Payment Cancelled",
              description: "You cancelled the payment",
              variant: "destructive",
            });
            onFailure();
          },
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error: any) {
      toast({
        title: "Payment Error",
        description: error.message || "Something went wrong",
        variant: "destructive",
      });
      onFailure();
    } finally {
      setLoading(false);
    }
  };

  return { initiatePayment, loading };
};
