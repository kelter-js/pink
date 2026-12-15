import { v4 } from "uuid";

export const DEFAULT_TARIFF_INDEX = 1;

export const TARIFFICATION_DATA = [
  {
    isHit: false,
    price: 1.99,
    title: "БАЗА",
    pinkFilter: true,
    smiles: false,
    comments: false,
    id: v4(),
  },
  {
    isHit: true,
    price: 3.99,
    title: "СТАНДАРТ",
    pinkFilter: true,
    smiles: true,
    comments: false,
    id: v4(),
  },
  {
    isHit: false,
    price: 9.99,
    title: "АНЛИМ",
    pinkFilter: true,
    smiles: true,
    comments: true,
    id: v4(),
  },
];
