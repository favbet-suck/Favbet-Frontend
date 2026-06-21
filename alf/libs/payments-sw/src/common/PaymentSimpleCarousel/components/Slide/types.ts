export interface SlideProps {
  id: number | string;
  icon: string;
  name?: string;
  isSelected: boolean;
  inactive?: boolean;
  width: number;
  onClick?: () => void;
  className?: string;
}
