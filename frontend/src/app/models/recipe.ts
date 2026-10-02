export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface Recipe {
  id: number;
  title: string;
  slug: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  duration: number;
  categories: Category[];
}
