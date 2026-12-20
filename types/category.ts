export interface Subcategory {
  id: string;
  slug: string;
  name: string;
  description: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  iconName:
    | "drill"
    | "wrench"
    | "ruler"
    | "flame"
    | "hard-hat"
    | "wind";
  image: string;
  subcategories: Subcategory[];
}
