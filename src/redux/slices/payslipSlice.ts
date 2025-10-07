import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Payslip, PayslipState } from "../../types";
import { mockPayslips } from "../../utils/mockPayslips";
import { RootState } from "../store";

const initialState: PayslipState = {
  payslips: mockPayslips,
  selectedPayslip: null,
};

const payslipSlice = createSlice({
  name: "payslip",
  initialState,
  reducers: {
    setSelectedPayslip: (state, action: PayloadAction<string>) => {
      state.selectedPayslip =
        state.payslips.find((p: Payslip) => p.id === action.payload) || null;
    },
  },
});
export const selectPayslips = (state: RootState) => state.payslip.payslips;
export const { setSelectedPayslip } = payslipSlice.actions;
export default payslipSlice.reducer;
