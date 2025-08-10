import type { Order } from '@/interfaces';
import { http } from '@/utils/config';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import type { AppDispatch, RootState } from '../conFigstore';

interface OrderState {
    arrOrder: Order[];
}

const initialState: OrderState = {
    arrOrder: [],
}

const orderReducer = createSlice({
    name: 'orderReducer',
    initialState,
    reducers: {
        getAllOrderAction: (state: OrderState, action: PayloadAction<Order[]>) => {
            state.arrOrder = action.payload;
        },
        updateOrderAction: (state: OrderState, action: PayloadAction<Order>) => {
            state.arrOrder = state.arrOrder.map(item => {
                if (item.order_id === action.payload.order_id) {
                    return action.payload;
                }
                return item;
            });
        },
        getOrderUser: (state: OrderState, action: PayloadAction<Order[]>) => {
            state.arrOrder = action.payload;
        },
        addOrderAction: (state: OrderState, action: PayloadAction<Order>) => {
            state.arrOrder.push(action.payload);
        },
        removeOrderAction: (state: OrderState, action: PayloadAction<number>) => {
            state.arrOrder = state.arrOrder.filter(order => order.order_id !== action.payload);
        },
    }
});

export const {
    getAllOrderAction,
    updateOrderAction,
    getOrderUser,
    addOrderAction,
    removeOrderAction
} = orderReducer.actions;

export default orderReducer.reducer;

interface UpdateOrderStatusData {
    delivery_status?: string;
    payment_status?: string;
    payment_method?: string;
}

interface CreateOrderData {
    total_price: number;
    delivery_status?: string;
    payment_status?: string;
    payment_method: string;
    shipping_address: string;
    order_items: Array<{
        product_id: number;
        quantity: number;
        price: number;
    }>;
    stripe_session_id?: string;
}


export const getAllOrderActionApi = () => {
    return async (dispatch: AppDispatch) => {
        try {
            const result = await http.get<Order[]>('/order/getAllOrder');
            const action = getAllOrderAction(result.data);
            dispatch(action);
            return { success: true, data: result.data };
        } catch (err: any) {
            console.log("Error fetching all orders:", err.response?.data?.message);
            return { success: false, error: err.response?.data?.message };
        }
    }
}

// Admin - Update order status
export const updateOrderStatusApi = (id: number, newStatus: string) => {
    return async (dispatch: AppDispatch) => {
        try {
            console.log(`Updating order ID: ${id} to status: ${newStatus}`);
            const result = await http.put<Order>(`/order/updateOrder/${id}`, {
                delivery_status: newStatus
            });
            const action = updateOrderAction(result.data);
            dispatch(action);
            toast.success("Update order successful");
            return { success: true, data: result.data };
        } catch (err: any) {
            console.error("Error updating order status:", err.response?.data?.message);
            toast.error("Failed to update order");
            return { success: false, error: err.response?.data?.message };
        }
    };
};

// Admin - Update full order
export const updateOrderApi = (id: number, orderData: UpdateOrderStatusData) => {
    return async (dispatch: AppDispatch) => {
        try {
            const result = await http.put<Order>(`/order/updateOrder/${id}`, orderData);
            const action = updateOrderAction(result.data);
            dispatch(action);
            toast.success("Order updated successfully");
            return { success: true, data: result.data };
        } catch (err: any) {
            console.error("Error updating order:", err.response?.data?.message);
            toast.error("Failed to update order");
            return { success: false, error: err.response?.data?.message };
        }
    };
};

// User - Get user's orders
export const getOrderUserApi = () => {
    return async (dispatch: AppDispatch, getState: () => RootState) => {
        try {
            const { activeSession }: any = getState().userReducer;
            const token = activeSession?.token;

            if (!token) {
                toast.error("Please log in to see items of orders.");
                return { success: false, error: "No authentication token" };
            }

            const result = await http.get<Order[]>(`/order/getOrderWithUser`);
            const action = getOrderUser(result.data);
            dispatch(action);
            return { success: true, data: result.data };
        } catch (err: any) {
            console.log("Error fetching user orders:", err.response?.data?.message);
            toast.error("Failed to fetch your orders");
            return { success: false, error: err.response?.data?.message };
        }
    }
}

// Create new order
export const createOrderApi = (orderData: CreateOrderData) => {
    return async (dispatch: AppDispatch, getState: () => RootState) => {
        try {
            const { activeSession }: any = getState().userReducer;
            const token = activeSession?.token;

            if (!token) {
                toast.error("Please log in to create an order.");
                return { success: false, error: "No authentication token" };
            }

            const result = await http.post<Order>('/order/createOrder', orderData);
            const action = addOrderAction(result.data);
            dispatch(action);
            toast.success("Order created successfully");
            return { success: true, data: result.data };
        } catch (err: any) {
            console.error("Error creating order:", err.response?.data?.message);
            toast.error("Failed to create order");
            return { success: false, error: err.response?.data?.message };
        }
    }
}

// Get order by ID
export const getOrderByIdApi = (orderId: number) => {
    return async () => {
        try {
            const result = await http.get<Order>(`/order/getOrder/${orderId}`);
            return { success: true, data: result.data };
        } catch (err: any) {
            console.log("Error fetching order by ID:", err.response?.data?.message);
            return { success: false, error: err.response?.data?.message };
        }
    }
}

export const deleteOrderApi = (orderId: number) => {
    return async (dispatch: AppDispatch) => {
        try {
            await http.delete(`/order/deleteOrder/${orderId}`);
            const action = removeOrderAction(orderId);
            dispatch(action);
            toast.success("Order deleted successfully");
            return { success: true };
        } catch (err: any) {
            console.error("Error deleting order:", err.response?.data?.message);
            toast.error("Failed to delete order");
            return { success: false, error: err.response?.data?.message };
        }
    }
}