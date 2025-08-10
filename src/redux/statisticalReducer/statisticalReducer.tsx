import type { BestSellingProduct, MonthlyRevenue, MonthlySalesData, TopCustomer, TotalPriceItem, TotalProfit } from '@/interfaces';
import { http } from '@/utils/config';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AppDispatch } from '../conFigstore';

interface StatisticalState {
    totalPrice: TotalPriceItem[];
    bestSellingProducts: BestSellingProduct[];
    totalProfit: TotalProfit | null;
    topCustomers: TopCustomer[];
    monthlyRevenue: MonthlyRevenue | null;
    monthlySales: MonthlySalesData[] | null;
    loading: boolean;
    error: string | null;
}

const initialState: StatisticalState = {
    totalPrice: [],
    bestSellingProducts: [],
    totalProfit: null,
    topCustomers: [],
    monthlySales: null,
    monthlyRevenue: null,
    loading: false,
    error: null,
};

const statisticalReducer = createSlice({
    name: 'statisticalReducer',
    initialState,
    reducers: {
        getAllStaAction: (state, action: PayloadAction<TotalPriceItem[]>) => {
            state.totalPrice = action.payload;
            state.loading = false;
        },
        getBestSellingProductsAction: (state, action: PayloadAction<BestSellingProduct[]>) => {
            state.bestSellingProducts = action.payload;
            state.loading = false;
        },
        getTotalProfitAction: (state, action: PayloadAction<TotalProfit>) => {
            state.totalProfit = action.payload;
            state.loading = false;
        },
        getTopCustomersAction: (state, action: PayloadAction<TopCustomer[]>) => {
            state.topCustomers = action.payload;
            state.loading = false;
        },
        getMonthlyRevenueAction: (state, action: PayloadAction<MonthlyRevenue>) => {
            state.monthlyRevenue = action.payload;
            state.loading = false;
        },
        getMonthlySalesAction: (state, action: PayloadAction<MonthlySalesData[]>) => {
            state.monthlySales = action.payload;
            state.loading = false;
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
        setError: (state, action: PayloadAction<string>) => {
            state.error = action.payload;
            state.loading = false;
        },
        clearError: (state) => {
            state.error = null;
        },
    },
});

export const {
    getAllStaAction,
    getBestSellingProductsAction,
    getTotalProfitAction,
    getTopCustomersAction,
    getMonthlySalesAction,
    getMonthlyRevenueAction,
    setLoading,
    setError,
    clearError,
} = statisticalReducer.actions;

export default statisticalReducer.reducer;

export const getAllStaActionAPI = () => {
    return async (dispatch: AppDispatch) => {
        try {
            dispatch(setLoading(true));
            const result = await http.get<TotalPriceItem[]>(`/statistical/getTotalDeliveredOrdersPrice`);
            dispatch(getAllStaAction(result.data));
        } catch (error: any) {
            dispatch(setError(error.response?.data?.message || 'Failed to fetch total price'));
        }
    };
};

export const getBestSellingProductsAPI = () => {
    return async (dispatch: AppDispatch) => {
        try {
            dispatch(setLoading(true));
            const result = await http.get<BestSellingProduct[]>(`/statistical/getBestSellingProducts`);
            dispatch(getBestSellingProductsAction(result.data));
        } catch (error: any) {
            dispatch(setError(error.response?.data?.message || 'Failed to fetch best selling products'));
        }
    };
};

export const getTotalProfitActionApi = () => {
    return async (dispatch: AppDispatch) => {
        try {
            dispatch(setLoading(true));
            const result = await http.get<TotalProfit>('/statistical/compare-revenue-cost');
            dispatch(getTotalProfitAction(result.data));
        } catch (error: any) {
            dispatch(setError(error.response?.data?.message || 'Failed to fetch total profit'));
        }
    };
};

export const getTopCustomersAPI = (startDate: string, endDate: string) => {
    return async (dispatch: AppDispatch) => {
        try {
            dispatch(setLoading(true));
            const result = await http.get<TopCustomer[]>(
                `/statistical/top-customers?startDate=${startDate}&endDate=${endDate}`
            );
            dispatch(getTopCustomersAction(result.data));
        } catch (error: any) {
            dispatch(setError(error.response?.data?.message || 'Failed to fetch top customers'));
        }
    };
};

export const getMonthlyRevenueAPI = (year: number, month: number) => {
    return async (dispatch: AppDispatch) => {
        try {
            dispatch(setLoading(true));
            const result = await http.get<MonthlyRevenue>(
                `/statistical/revenue-comparison?year=${year}&month=${month}`
            );
            dispatch(getMonthlyRevenueAction(result.data));
        } catch (error: any) {
            dispatch(setError(error.response?.data?.message || 'Failed to fetch monthly revenue'));
        }
    };
};

export const getMonthlySalesAPI = (year: number) => {
    return async (dispatch: AppDispatch) => {
        try {
            dispatch(setLoading(true));
            const result = await http.get<MonthlySalesData[]>(
                `/statistical/monthly-sales?year=${year}`
            );
            dispatch(getMonthlySalesAction(result.data));
        } catch (error: any) {
            dispatch(setError(error.response?.data?.message || 'Failed to fetch monthly sales'));
        }
    };
};

export const selectStatisticalLoading = (state: { statisticalReducer: StatisticalState }) =>
    state.statisticalReducer.loading;
export const selectStatisticalError = (state: { statisticalReducer: StatisticalState }) =>
    state.statisticalReducer.error;
export const selectMonthlyRevenue = (state: { statisticalReducer: StatisticalState }) =>
    state.statisticalReducer.monthlyRevenue;
export const selectMonthlySales = (state: { statisticalReducer: StatisticalState }) =>
    state.statisticalReducer.monthlySales;