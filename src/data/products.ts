import butterscotchImg from "@/assets/butterscotch.jpeg";
import jamChocolateImg from "@/assets/jam-chocolate.jpeg";
import fruitNutImg from "@/assets/fruit-nut.jpeg";
import smileyImg from "@/assets/smiley.jpeg";
import storiesImg from "@/assets/stories.jpeg";

export interface Product {
  id: string;
  name: string;
  description: string;
  mrp: number;
  srp: number;
  moq: number;
  weight: string;
  image: string;
  category: "premium" | "bar" | "gift";
}

export const products: Product[] = [
  {
    id: "butterscotch-nut",
    name: "Butterscotch Nut",
    description: "Premium homemade butterscotch chocolates with crunchy nuts",
    mrp: 260,
    srp: 225,
    moq: 5,
    weight: "180gm",
    image: butterscotchImg,
    category: "premium",
  },
  {
    id: "jam-chocolate",
    name: "Jam & Chocolate",
    description: "Delicious combination of fruity jam and rich chocolate",
    mrp: 260,
    srp: 225,
    moq: 5,
    weight: "180gm",
    image: jamChocolateImg,
    category: "premium",
  },
  {
    id: "fruit-nut",
    name: "Fruit & Nut",
    description: "Classic fruit and nut chocolate with premium ingredients",
    mrp: 260,
    srp: 225,
    moq: 5,
    weight: "216gm",
    image: fruitNutImg,
    category: "premium",
  },
  {
    id: "smiley-bar",
    name: "Smiley Bar",
    description: "Butterscotch nut chocolate bar - happiness in every bite",
    mrp: 25,
    srp: 22,
    moq: 5,
    weight: "35gm",
    image: smileyImg,
    category: "bar",
  },
  {
    id: "stories",
    name: "Cocaodo Stories",
    description: "Limited edition chocolate - perfect for gifting",
    mrp: 35,
    srp: 30,
    moq: 10,
    weight: "35gm",
    image: storiesImg,
    category: "gift",
  },
];
