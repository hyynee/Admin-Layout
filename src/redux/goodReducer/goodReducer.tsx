import type { GoodsReceipt } from '@/interfaces';
import { http } from '@/utils/config';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AppDispatch } from '../conFigstore';

interface GoodsReceiptState {
    arrGoodsreceipt: GoodsReceipt[];
}

const initialState: GoodsReceiptState = {
    arrGoodsreceipt: [],
}

const goodReducer = createSlice({
    name: 'goodReducer',
    initialState,
    reducers: {
        getAllGoodsreceiptAction: (state: GoodsReceiptState, action: PayloadAction<GoodsReceipt[]>) => {
            state.arrGoodsreceipt = action.payload;
        },
        AddGoodsreceiptAction: (state: GoodsReceiptState, action: PayloadAction<GoodsReceipt>) => {
            state.arrGoodsreceipt.push(action.payload);
        },
        updateGoodsreceiptAction: (state: GoodsReceiptState, action: PayloadAction<GoodsReceipt>) => {
            const index = state.arrGoodsreceipt.findIndex(receipt => receipt.receipt_id === action.payload.receipt_id);
            if (index !== -1) {
                state.arrGoodsreceipt[index] = action.payload;
            }
        },
        removeGoodsreceiptAction: (state: GoodsReceiptState, action: PayloadAction<number>) => {
            state.arrGoodsreceipt = state.arrGoodsreceipt.filter(receipt => receipt.receipt_id !== action.payload);
        },
    }
});

export const {
    getAllGoodsreceiptAction,
    AddGoodsreceiptAction,
    updateGoodsreceiptAction,
    removeGoodsreceiptAction
} = goodReducer.actions;

export default goodReducer.reducer;
interface CreateGoodsReceiptData {
    goodsreceipt_name: string;
    total_price: number;
    supplier_id: number;
    account_id: number;
    goodsreceipt_detail?: Array<{
        product_id: number;
        quantity: number;
        input_price: number;
    }>;
}
// API Actions with proper TypeScript types
export const getAllGoodsreceiptActionAPI = () => {
    return async (dispatch: AppDispatch) => {
        try {
            const result = await http.get<GoodsReceipt[]>('/goodsreceipt/getAllGoodsreceipt');
            console.log("Goods receipt result:", result.data);
            const action = getAllGoodsreceiptAction(result.data);
            dispatch(action);
            return { success: true, data: result.data };
        } catch (err: any) {
            console.log("Error fetching goods receipts:", err.response?.data?.message);
            return { success: false, error: err.response?.data?.message };
        }
    }
}

export const addGoodsReceiptActionAPI = (data: CreateGoodsReceiptData) => {
    return async (dispatch: AppDispatch) => {
        try {
            const result = await http.post<GoodsReceipt>('/goodsreceipt/createGoodsreceipt', data);
            console.log("Create goods receipt result:", result.data);
            const action = AddGoodsreceiptAction(result.data);
            dispatch(action);
            return { success: true, data: result.data };
        } catch (err: any) {
            console.log("Error creating goods receipt:", err.response?.data?.message);
            return { success: false, error: err.response?.data?.message };
        }
    }
}
