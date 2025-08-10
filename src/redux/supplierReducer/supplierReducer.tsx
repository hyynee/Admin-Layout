import { http } from '@/utils/config';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import type { AppDispatch } from '../conFigstore';

export interface Supplier {
    supplier_id: number;
    name: string;
    address?: string;
    phone?: string;
    email?: string;
}

interface SupplierState {
    arrSupplier: Supplier[];
}

const initialState: SupplierState = {
    arrSupplier: [],
};

const supplierReducer = createSlice({
    name: 'supplierReducer',
    initialState,
    reducers: {
        getAllSupplierAction: (state, action: PayloadAction<Supplier[]>) => {
            state.arrSupplier = action.payload;
        },
        addSupplierAction: (state, action: PayloadAction<Supplier>) => {
            state.arrSupplier.push(action.payload);
        },
        deleteSupplierAction: (state, action: PayloadAction<number>) => {
            state.arrSupplier = state.arrSupplier.filter(
                (item) => item.supplier_id !== action.payload
            );
        },
        updateSupplierAction: (state, action: PayloadAction<Supplier>) => {
            const updatedSupplier = action.payload;
            const index = state.arrSupplier.findIndex(
                (item) => item.supplier_id === updatedSupplier.supplier_id
            );
            if (index !== -1) {
                state.arrSupplier[index] = updatedSupplier;
            }
        },
    },
});

export const {
    getAllSupplierAction,
    addSupplierAction,
    deleteSupplierAction,
    updateSupplierAction,
} = supplierReducer.actions;

export default supplierReducer.reducer;

// API actions
export const getAllSupplierActionAPI = () => {
    return async (dispatch: AppDispatch) => {
        try {
            const result = await http.get<Supplier[]>('/supplier/getAllSupplier');
            dispatch(getAllSupplierAction(result.data));
        } catch (err: any) {
            console.error('err', err.response?.data?.message);
        }
    };
};

export const addSupplierActionAPI = (data: Omit<Supplier, 'supplier_id'>) => {
    return async (dispatch: AppDispatch) => {
        try {
            const result = await http.post<Supplier>('/supplier/createSupplier', data);
            dispatch(addSupplierAction(result.data));
            toast.success('Supplier created successfully');
        } catch (err: any) {
            console.error('err', err.response?.data?.message);
        }
    };
};

export const deleteSupplierActionAPI = (supplier_id: number) => {
    return async (dispatch: AppDispatch) => {
        try {
            const result = await http.delete<{ message: string }>(
                `/supplier/deleteSupplier/${supplier_id}`
            );
            dispatch(deleteSupplierAction(supplier_id));
            toast.success(result.data.message);
        } catch (err: any) {
            console.error('err', err.response?.data?.message);
        }
    };
};

export const updateSupplierActionAPI = (data: Supplier) => {
    return async (dispatch: AppDispatch) => {
        try {
            const result = await http.put<Supplier>(
                `/supplier/updateSupplier/${data.supplier_id}`,
                data
            );
            dispatch(updateSupplierAction(result.data));
            toast.success('Update supplier successful');
        } catch (err: any) {
            console.error('err', err.response?.data?.message);
        }
    };
};
