import { PAGES } from "../../../constants/enums";
import { v4 } from "uuid";

export type MenuItem = {
  title: string;
  id: string;
  url?: (typeof PAGES)[keyof typeof PAGES];
};

export const MENU_ITEMS: MenuItem[] = [
  { title: "Главная", url: PAGES.HOME, id: v4() },
  { title: "Фотографии", url: PAGES.CATALOG, id: v4() },
  { title: "Конкурс", url: PAGES.FORM, id: v4() },
  { title: "HTML Academy", id: v4() },
];
