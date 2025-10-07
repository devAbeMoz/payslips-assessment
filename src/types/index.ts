import { ImageSourcePropType } from "react-native";

export type PayslipFile = ImageSourcePropType | { uri: string };

export interface Payslip {
  id: string;
  fromDate: string;
  toDate: string;
  file: PayslipFile;
  fileName: string;
}

export type FileType = "PDF" | "Image" | "Unknown";

export interface DownloadPayslipParams {
  file: PayslipFile;
  fileName: string;
}

export interface PayslipState {
  payslips: Payslip[];
  selectedPayslip: Payslip | null;
}
