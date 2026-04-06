export type PackageOption = {
  id: string;
  label: string;
  price: number;
};

export type InputType = "game" | "giftcard" | "subscription";

export type Product = {
  id: number;
  name: string;
  category: "games" | "giftcards" | "subscriptions";
  price: number | null;
  description: string | null;
  image: string | null;
  stock: number;
  emoji: string | null;
  gradientFrom: string | null;
  gradientTo: string | null;
  inputType: InputType | null;
  packages: PackageOption[] | null;
};
