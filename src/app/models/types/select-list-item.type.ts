export type SelectListItem<T> = {
  value: T;
  text: string;
  description?: string;
  code?: string;
  grouped?: string;
  boolInfo?: boolean;
};
