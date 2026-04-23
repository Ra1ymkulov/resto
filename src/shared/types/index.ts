// types.ts

export interface BaseItem {
  id: number;
  name: string;
  price: number | string;
  image: string;
}

export interface ChickenItem extends BaseItem {
  count: string;
  description?: string;
}

export interface MixItem extends BaseItem {
  description: string;
  price: number;
}

export interface PizzaSize {
  id: number;
  size: number;
}

export interface PizzaPrice {
  id: number;
  price: number;
}

export interface PizzaItem extends Omit<BaseItem, "price"> {
  size: PizzaSize[];
  price: PizzaPrice[];
}

export interface SimpleItem extends BaseItem {
  price: number;
}

export interface SpicyChickenCategory {
  id: number;
  category: "spicy_chicken";
  title: string;
  items: ChickenItem[];
}

export interface MixCategory {
  id: number;
  category: "mix";
  title: string;
  items: MixItem[];
}

export interface ChickenCategory {
  id: number;
  category: "chicken";
  title: string;
  items: ChickenItem[];
}

export interface SushiCategory {
  id: number;
  category: "sushi";
  title: string;
  items: SimpleItem[];
}

export interface WokCategory {
  id: number;
  category: "wok";
  title: string;
  items: SimpleItem[];
}

export interface FastfoodCategory {
  id: number;
  category: "fastfood";
  title: string;
  items: SimpleItem[];
}

export interface PizzaCategory {
  id: number;
  category: "pizza";
  title: string;
  items: PizzaItem[];
}

export type Category =
  | SpicyChickenCategory
  | MixCategory
  | ChickenCategory
  | SushiCategory
  | WokCategory
  | FastfoodCategory
  | PizzaCategory;

export type AnyItem = ChickenItem | MixItem | PizzaItem | SimpleItem;
