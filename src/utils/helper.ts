import { Payslip, FileType } from "../types";

export const getFileType = (payslip: Payslip): FileType => {
  const fname = payslip?.fileName?.toLowerCase();
  if (!fname) return "Unknown";
  if (fname.indexOf(".pdf") === fname.length - 4) return "PDF";
  if (
    fname.indexOf(".jpg") === fname.length - 4 ||
    fname.indexOf(".jpeg") === fname.length - 5 ||
    fname.indexOf(".png") === fname.length - 4
  )
    return "Image";
  return "Unknown";
};

export const formatDate = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch (error) {
    return dateString; // Return original string if parsing fails
  }
};

export const formatDateRange = (fromDate: string, toDate: string): string => {
  const formattedFrom = formatDate(fromDate);
  const formattedTo = formatDate(toDate);
  return `${formattedFrom} – ${formattedTo}`;
};
