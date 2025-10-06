export interface DatePickerFieldProps {
  label: string;
  value: string;
  onChange: (date: string) => void;
  placeholder?: string;
  required?: boolean;
  maximumDate?: Date;
  minimumDate?: Date;
  showCurrentOption?: boolean;
  onCurrentPress?: () => void;
}

export interface UseDatePickerReturn {
  startDate: string;
  endDate: string;
  setStartDate: (date: string) => void;
  setEndDate: (date: string) => void;
  getStartDateAsDate: () => Date | undefined;
  resetDates: () => void;
}