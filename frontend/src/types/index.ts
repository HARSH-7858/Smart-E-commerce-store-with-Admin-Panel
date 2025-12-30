export type Category = {
  _id: string;
  name: string;
  slug: string;
};

export type Product = {
  _id: string;
  title: string;
  description: string;
  price: number;
  category: Category | string;
  stock: number;
  images: { url: string; alt?: string }[];
  rating: number;
  numReviews: number;
};
