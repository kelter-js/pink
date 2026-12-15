export interface SliderProps {
  items: any[];
  onClick?: (index: number) => void;
  selectedItem: number;
  className?: string;
}
