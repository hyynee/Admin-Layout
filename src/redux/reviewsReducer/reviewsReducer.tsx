import type { Review } from '@/interfaces';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { toast } from 'react-toastify';
import type { AppDispatch, RootState } from '../conFigstore';

interface ReviewsState {
    CommentByProductId: Review[];
}

const initialState: ReviewsState = {
    CommentByProductId: [],
};

const reviewsReducer = createSlice({
    name: 'reviewsReducer',
    initialState,
    reducers: {
        getCommentByProductId: (state, action: PayloadAction<Review[]>) => {
            state.CommentByProductId = action.payload;
        },
        addCommentByProductId: (state, action: PayloadAction<Review>) => {
            state.CommentByProductId.push(action.payload);
        },
    },
});

export const { getCommentByProductId, addCommentByProductId } = reviewsReducer.actions;
export default reviewsReducer.reducer;

export const getCommentByProductIdActionApi = (product_id: number) => {
    return async (dispatch: AppDispatch, getState: () => RootState) => {
        try {
            const { activeSession }: any = getState().userReducer;
            const token = activeSession?.token;

            if (!token) {
                toast.error("Please log in first.");
                return;
            }

            const response = await axios.get<Review[]>(
                `http://localhost:8080/reviews/getAllCommentByProductId/${product_id}`
            );

            if (response.status === 200) {
                dispatch(getCommentByProductId(response.data));
            } else {
                console.error('Error fetching comments:', response.data);
            }
        } catch (error: any) {
            console.error('Error fetching comments:', error?.response?.data?.message || error.message);
        }
    };
};

// ==== Thunk: Thêm comment ====
export const addCommentByProductIdActionApi = (product_id: number, payload: { comment: string; rating: number }) => {
    return async (dispatch: AppDispatch, getState: () => RootState) => {
        try {
            const { activeSession }: any = getState().userReducer;
            const token = activeSession?.token;

            if (!token) {
                toast.error("Please log in first.");
                return;
            }

            const response = await axios.post<Review>(
                `http://localhost:8080/reviews/createComment/${product_id}`,
                payload,
                { headers: { Authorization: `Bearer ${token}` } }
            );

            if (response.status === 201) {
                dispatch(addCommentByProductId(response.data));
            } else {
                console.error('Error adding comment:', response.data);
            }
        } catch (error: any) {
            console.error('Error adding comment:', error?.response?.data?.message || error.message);
        }
    };
};
