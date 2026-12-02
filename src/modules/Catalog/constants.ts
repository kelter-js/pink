import type { FormValues } from "./types";

export enum Hobby {
  Music = "Music",
  Sport = "Sport",
  Travel = "Travel",
  Reading = "Reading",
}

export enum HobbyTablet {
  Sport = "Sport",
  Smoking = "Smoking",
  Bed = "Bed",
}

export enum HobbyTranslated {
  Music = "Музыка",
  Sport = "Спорт",
  Travel = "Путешествия",
  Reading = "Чтение",
}

export enum HobbyTabletTranslated {
  Sport = "Спортзал",
  Smoking = "Кальян",
  Bed = "Диван",
}

export enum Music {
  HeavyRock = "HeavyRock",
  RussianRap = "RussianRap",
  Eurodance = "Eurodance",
}

export enum MusicTranslated {
  HeavyRock = "Тяжелый рок",
  RussianRap = "Русский рэп",
  Eurodance = "Евроденс",
}

export enum Food {
  Meat = "Meat",
  Fish = "Fish",
  Vegetables = "Vegetables",
  FastFood = "FastFood",
}

export enum FoodTablet {
  Meat = "Meat",
  PP = "PP",
  Vegan = "Vegan",
}

export enum FoodTranslated {
  Meat = "Мясо",
  Fish = "Рыба",
  Vegetables = "Овощи",
  FastFood = "Фастфуд",
}

export enum FoodTabletTranslated {
  Meat = "Мясоед",
  PP = "Сидит на ПП",
  Vegan = "Веган-сыроед",
}

export enum Transport {
  Air = "Air",
  Bus = "Bus",
  Bicycle = "Bicycle",
  Run = "Run",
}

export const DEFAULT_VALUES: FormValues = {
  hobbies: [Hobby.Music],

  music: [Music.HeavyRock, Music.RussianRap],

  food: [],

  transport: [Transport.Bus],

  level: {
    min: 30,
    max: 100,
  },
};
