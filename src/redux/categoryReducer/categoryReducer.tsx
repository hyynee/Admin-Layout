import type { Category } from '@/interfaces';
import { http } from '@/utils/config';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AppDispatch } from '../conFigstore';

interface CategoryState {
    categories: Category[];
}

const initialState: CategoryState = {
    categories: [],
}

const categoryReducer = createSlice({
    name: "categoryReducer",
    initialState,
    reducers: {
        getAllCategoriesAction: (state: CategoryState, action: PayloadAction<Category[]>) => {
            state.categories = action.payload;
        },
        addCategoryAction: (state: CategoryState, action: PayloadAction<Category>) => {
            state.categories.push(action.payload);
        },
        updateCategoryAction: (state: CategoryState, action: PayloadAction<Category>) => {
            const index = state.categories.findIndex(cat => cat.category_id === action.payload.category_id);
            if (index !== -1) {
                state.categories[index] = action.payload;
            }
        },
        removeCategoryAction: (state: CategoryState, action: PayloadAction<number>) => {
            state.categories = state.categories.filter(cat => cat.category_id !== action.payload);
        },
    }
});

export const {
    getAllCategoriesAction,
    addCategoryAction,
    updateCategoryAction,
    removeCategoryAction
} = categoryReducer.actions;

export default categoryReducer.reducer;

// API Actions with proper TypeScript types
export const getAllCategoriesApi = () => {
    return async (dispatch: AppDispatch) => {
        try {
            const result = await http.get<Category[]>('/category/get-all-category');
            const action = getAllCategoriesAction(result.data);
            dispatch(action);
        } catch (err: any) {
            console.log("Error fetching categories:", err.response?.data?.message);
        }
    }
};

export const addCategoryApi = (category: Omit<Category, 'category_id' | 'createdAt' | 'updatedAt' | 'product'>) => {
    return async (dispatch: AppDispatch) => {
        try {
            const result = await http.post<Category>('/category/create-category', category);
            const action = addCategoryAction(result.data);
            dispatch(action);
            return { success: true, data: result.data };
        } catch (err: any) {
            console.log("Error creating category:", err.response?.data?.message);
            return { success: false, error: err.response?.data?.message };
        }
    }
};

export const updateCategoryApi = (categoryId: number, category: Partial<Omit<Category, 'category_id' | 'createdAt' | 'updatedAt' | 'product'>>) => {
    return async (dispatch: AppDispatch) => {
        try {
            const result = await http.put<Category>(`/category/update-category/${categoryId}`, category);
            const action = updateCategoryAction(result.data);
            dispatch(action);
            return { success: true, data: result.data };
        } catch (err: any) {
            console.log("Error updating category:", err.response?.data?.message);
            return { success: false, error: err.response?.data?.message };
        }
    }
};

export const deleteCategoryApi = (categoryId: number) => {
    return async (dispatch: AppDispatch) => {
        try {
            await http.delete(`/category/delete-category/${categoryId}`);
            const action = removeCategoryAction(categoryId);
            dispatch(action);
            return { success: true };
        } catch (err: any) {
            console.log("Error deleting category:", err.response?.data?.message);
            return { success: false, error: err.response?.data?.message };
        }
    }
};