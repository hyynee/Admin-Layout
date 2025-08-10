import type { Brand } from '@/interfaces';
import { http } from '@/utils/config';
import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { AppDispatch } from '../conFigstore';

interface BrandState {
    arrBrand: Brand[];
}

const initialState: BrandState = {
    arrBrand: [],
};

const brandReducer = createSlice({
    name: "brandReducer",
    initialState,
    reducers: {
        getAllBrandAction: (state: BrandState, action: PayloadAction<Brand[]>) => {
            state.arrBrand = action.payload;
        },
    },
});

export const { getAllBrandAction } = brandReducer.actions;

export default brandReducer.reducer;

export const getAllBrandActionAPI = () => {
    return async (dispatch: AppDispatch) => {
        try {
            const result = await http.get<Brand[]>('/brand/get-all-brand');
            const action = getAllBrandAction(result.data);
            dispatch(action);
        } catch (err: any) {
            console.log("err", err.response?.data?.message || err.message);
        }
    };
};