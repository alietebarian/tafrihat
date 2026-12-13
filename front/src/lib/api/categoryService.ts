import type { Category } from "../types/types";

const titles = [
  "تفریحات آبی",
  "شهربازی",
  "اتاق فرار",
  "طبیعت‌گردی",
  "تفریحات هیجانی",
  "پینت‌بال",
  "کارتینگ",
  "بولینگ",
  "سینما",
  "تئاتر",
  "کنسرت",
  "سوارکاری",
  "غارنوردی",
  "قایق‌سواری",
  "پاراگلایدر",
];

const mockCategories: Category[] = titles.map((title, index) => ({
  id: index + 1,
  img: `test${index + 1}`,
  title,
}));

export async function getCategories(): Promise<Category[]> {
  return mockCategories;
}
