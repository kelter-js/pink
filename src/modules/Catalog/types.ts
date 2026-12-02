import type { Food, Hobby, Music, Transport } from "./constants";

export interface FormValues {
  hobbies: Hobby[];
  music: Music[];
  food: Food[];
  transport: Transport[];
  level: {
    min: number;
    max: number;
  };
}
