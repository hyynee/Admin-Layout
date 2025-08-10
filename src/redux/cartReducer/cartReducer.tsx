import type { Cart } from '@/interfaces';
import { navigateTo } from '@/utils/config';
import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import { toast } from 'react-toastify';
import type { AppDispatch, RootState } from '../conFigstore';

interface CartState {
    items: Cart[];
    paymentUrl: string | null;
    paymentStatus: string | null;
}

interface ShippingInfo {
    address: string;
    [key: string]: any;
}

interface ChangeQuantityPayload {
    product_id: number;
    quantity: number;
    total_price: number;
}

const initialState: CartState = {
    items: [],
    paymentUrl: null,
    paymentStatus: null,
};

const cartReducer = createSlice({
    name: 'cartReducer',
    initialState,
    reducers: {
        addToCartAction: (state, action: PayloadAction<Cart>) => {
            state.items.push(action.payload);
        },
        getItemsAction: (state, action: PayloadAction<Cart[]>) => {
            state.items = action.payload;
        },
        removeItemsAction: (state, action: PayloadAction<number>) => {
            state.items = state.items.filter(item => item.product_id !== action.payload);
        },
        changeQuantityAction: (state, action: PayloadAction<ChangeQuantityPayload>) => {
            const { product_id, quantity, total_price } = action.payload;
            const productIndex = state.items.findIndex(item => item.product_id === product_id);
            if (productIndex !== -1) {
                state.items[productIndex].quantity = quantity;
                state.items[productIndex].price = total_price;
            }
        },
        setPaymentUrl: (state, action: PayloadAction<string | null>) => {
            state.paymentUrl = action.payload;
        },
        setPaymentStatus: (state, action: PayloadAction<string | null>) => {
            state.paymentStatus = action.payload;
        },
    },
});

export const {
    addToCartAction,
    getItemsAction,
    removeItemsAction,
    changeQuantityAction,
    setPaymentUrl,
    setPaymentStatus,
} = cartReducer.actions;

export default cartReducer.reducer;

// Async action to create cash payment
export const createCashPaymentActionApi = (cartItems: Cart[], shippingInfo: ShippingInfo) => {
    return async (dispatch: AppDispatch, getState: () => RootState) => {
        try {
            const { activeSession }: any = getState().userReducer;
            const token = activeSession?.token;
            if (!token) {
                toast.error('Vui lòng đăng nhập để thực hiện thanh toán.');
                return;
            }
            const response = await axios.post(
                'http://localhost:8080/payments/create-cash-payment',
                { ...shippingInfo, cartItems },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            if (response.status === 201) {
                await dispatch(clearCartActionApi());
                toast.success('Đơn hàng thanh toán tiền mặt được tạo thành công!');
                navigateTo('/my-orders');
            }
        } catch (error: any) {
            console.error('Lỗi khi tạo thanh toán tiền mặt:', error.response?.data?.message);
            toast.error('Không thể tạo đơn hàng thanh toán tiền mặt.');
        }
    };
};

// Async action to get all cart items
export const getItemsActionApi = () => {
    return async (dispatch: AppDispatch, getState: () => RootState) => {
        try {
            const { activeSession }: any = getState().userReducer;
            const token = activeSession?.token;
            if (!token) {
                toast.error('Vui lòng đăng nhập để xem giỏ hàng.');
                return;
            }
            const result = await axios.get<Cart[]>(
                'http://localhost:8080/cart/getAllItemsCart',
                { headers: { Authorization: `Bearer ${token}` } }
            );
            dispatch(getItemsAction(result.data));
        } catch (err: any) {
            console.log('Lỗi:', err.response?.data?.message);
        }
    };
};

// Async action to add a product to the cart
export const addProductToCartActionApi = (productId: number, quantity: number = 1) => {
    return async (dispatch: AppDispatch, getState: () => RootState) => {
        try {
            const { activeSession }: any = getState().userReducer;
            const token = activeSession?.token;
            if (!token) {
                toast.error('Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng.');
                return;
            }
            const response = await axios.post<Cart>(
                'http://localhost:8080/cart/addProductToCart',
                { product_id: productId, quantity },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            if (response.status === 201) {
                dispatch(addToCartAction(response.data));
                toast.success('Sản phẩm đã được thêm vào giỏ hàng!');
            }
        } catch (error: any) {
            console.error('Lỗi khi thêm vào giỏ hàng:', error.response?.data?.message);
            toast.error('Vui lòng đăng nhập trước.');
        }
    };
};

// Async action to remove a product from the cart
export const removeProductFromCartActionApi = (productId: number) => {
    return async (dispatch: AppDispatch, getState: () => RootState) => {
        try {
            const { activeSession }: any = getState().userReducer;
            const token = activeSession?.token;
            if (!token) {
                toast.error('Vui lòng đăng nhập để xóa sản phẩm khỏi giỏ hàng.');
                return;
            }
            const response = await axios.delete(
                'http://localhost:8080/cart/delProductToCart',
                {
                    data: { product_id: productId },
                    headers: { Authorization: `Bearer ${token}` },
                }
            );
            if (response.status === 201) {
                dispatch(removeItemsAction(productId));
                toast.warning('Sản phẩm đã được xóa khỏi giỏ hàng!');
            }
        } catch (error: any) {
            console.error('Lỗi khi xóa sản phẩm khỏi giỏ hàng:', error.response?.data?.message);
            toast.error('Không thể xóa sản phẩm khỏi giỏ hàng.');
        }
    };
};

// Async action to clear all products from the cart
export const clearCartActionApi = () => {
    return async (dispatch: AppDispatch, getState: () => RootState) => {
        try {
            const { activeSession }: any = getState().userReducer;
            const token = activeSession?.token;
            if (!token) {
                toast.error('Vui lòng đăng nhập để xóa tất cả sản phẩm khỏi giỏ hàng.');
                return;
            }
            const response = await axios.delete(
                'http://localhost:8080/cart/clearItemsFromCart',
                { headers: { Authorization: `Bearer ${token}` } }
            );
            if (response.status === 201) {
                dispatch(getItemsAction([]));
                toast.success('Đã xóa tất cả sản phẩm khỏi giỏ hàng!');
            }
        } catch (error: any) {
            console.error('Lỗi khi xóa giỏ hàng:', error.response?.data?.message);
            toast.error('Không thể xóa tất cả sản phẩm khỏi giỏ hàng.');
        }
    };
};

// Async action to change quantity
export const changeQuantityActionApi = (productId: number, quantityAction: string) => {
    return async (dispatch: AppDispatch, getState: () => RootState) => {
        try {
            const { activeSession }: any = getState().userReducer;
            const token = activeSession?.token;
            if (!token) {
                toast.error('Vui lòng đăng nhập để thay đổi số lượng sản phẩm.');
                return;
            }
            const response = await axios.post<{ data: ChangeQuantityPayload }>(
                'http://localhost:8080/cart/changeQuantity',
                { product_id: productId, action: quantityAction },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            if (response.status === 200) {
                dispatch(changeQuantityAction(response.data.data));
            }
        } catch (error: any) {
            console.error('Lỗi khi thay đổi số lượng:', error.response?.data?.message);
            toast.error('Không thể cập nhật số lượng.');
        }
    };
};

// Async action to create checkout session
export const createCheckoutSessionActionApi = (cartItems: Cart[]) => {
    return async (dispatch: AppDispatch, getState: () => RootState) => {
        try {
            const { activeSession }: any = getState().userReducer;
            const token = activeSession?.token;
            if (!token) {
                toast.error('Vui lòng đăng nhập để thực hiện thanh toán.');
                return;
            }
            const response = await axios.post<{ url: string }>(
                'http://localhost:8080/payments/create-checkout-session',
                cartItems,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            if (response.status === 201) {
                const paymentUrl = response.data.url;
                dispatch(setPaymentUrl(paymentUrl));
                toast.success('Đang chuyển hướng đến cổng thanh toán...');
                if (paymentUrl.startsWith('http')) {
                    window.location.href = paymentUrl;
                } else {
                    navigateTo(paymentUrl);
                }
            }
        } catch (error: any) {
            console.error('Lỗi khi tạo phiên thanh toán:', error.response?.data?.message);
            toast.error('Không thể khởi tạo thanh toán.');
        }
    };
};
