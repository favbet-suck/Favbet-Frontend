export interface IMaxSessionTime {
  maxSessionTime: string | number;
}

export type FormMethods = {
  setValue: (name: string, value: string) => void;
  resetField: (name: string) => void;
};
