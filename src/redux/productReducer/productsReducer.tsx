import type { Product } from '@/interfaces';
import { http } from '@/utils/config';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import type { AppDispatch } from '../conFigstore';

interface ProductsState {
    arrProd: Product[];
    loading: boolean;
}

const initialState: ProductsState = {
    arrProd: [],
    loading: false,
}

const productsReducer = createSlice({
    name: 'productsReducer',
    initialState,
    reducers: {
        setLoading: (state: ProductsState, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
        getAllProdAction: (state: ProductsState, action: PayloadAction<Product[]>) => {
            state.arrProd = action.payload;
        },
        AdminAddProdAction: (state: ProductsState, action: PayloadAction<Product>) => {
            state.arrProd.push(action.payload);
        },
        AdminDeleteProdAction: (state: ProductsState, action: PayloadAction<number>) => {
            state.arrProd = state.arrProd.filter(item => item.product_id !== action.payload);
        },
        AdminUpdateProdAction: (state: ProductsState, action: PayloadAction<Product>) => {
            const updatedProduct = action.payload;
            const index = state.arrProd.findIndex(item => item.product_id === updatedProduct.product_id);
            if (index !== -1) {
                state.arrProd[index] = updatedProduct;
            }
        },
        clearProducts: (state: ProductsState) => {
            state.arrProd = [];
        }
    }
});

export const {
    setLoading,
    getAllProdAction,
    AdminAddProdAction,
    AdminDeleteProdAction,
    AdminUpdateProdAction,
    clearProducts
} = productsReducer.actions;

export default productsReducer.reducer;

interface CreateProductData {
    category_id: number;
    brand_id: number;
    product_name: string;
    output_price: number;
    input_price: number;
    country: string;
    year_of_product: number;
    discount_percent?: number;
    quantity: number;
    image_path: string;
    supplier_id?: number;
}

interface UpdateProductData extends Partial<CreateProductData> {
    product_id: number;
}

interface SearchProductParams {
    name?: string;
    category_id?: number;
    brand_id?: number;
    min_price?: number;
    max_price?: number;
    page?: number;
    limit?: number;
}

// Get all products
export const getAllProdActionApi = () => {
    return async (dispatch: AppDispatch) => {
        try {
            dispatch(setLoading(true));
            const result = await http.get<Product[]>('/products/getAllProducts');
            const action = getAllProdAction(result.data);
            dispatch(action);
            return { success: true, data: result.data };
        } catch (err: any) {
            console.log("Error fetching products:", err.response?.data?.message);
            toast.error("Failed to fetch products");
            return { success: false, error: err.response?.data?.message };
        } finally {
            dispatch(setLoading(false));
        }
    }
}

// Admin - Add new product
export const AdminAddProdActionApi = (newProduct: CreateProductData) => {
    return async (dispatch: AppDispatch) => {
        dispatch(setLoading(true));
        try {
            const result = await http.post<Product>('/products/themSanPham', newProduct);
            const action = AdminAddProdAction(result.data);
            dispatch(action);
            toast.success("Product added successfully!");
            return { success: true, data: result.data };
        } catch (err: any) {
            console.log("Error adding product:", err.response?.data?.message);
            toast.error("Failed to add product");
            return { success: false, error: err.response?.data?.message };
        } finally {
            dispatch(setLoading(false));
        }
    };
};

// Admin - Delete product
export const AdminDeleteProdActionApi = (productId: number) => {
    return async (dispatch: AppDispatch) => {
        try {
            dispatch(setLoading(true));
            const result = await http.delete<{ message: string }>(`/products/deleteProduct/${productId}`);
            const action = AdminDeleteProdAction(productId);
            dispatch(action);
            toast.success(result.data.message || "Product deleted successfully!");
            return { success: true };
        } catch (err: any) {
            console.log("Error deleting product:", err.response?.data?.message);
            toast.error("Failed to delete product");
            return { success: false, error: err.response?.data?.message };
        } finally {
            dispatch(setLoading(false));
        }
    }
}

// Admin - Update product
export const AdminUpdateProdActionApi = (updatedProduct: UpdateProductData) => {
    return async (dispatch: AppDispatch) => {
        try {
            dispatch(setLoading(true));
            const result = await http.put<Product>(`/products/updateProductById/${updatedProduct.product_id}`, updatedProduct);
            const action = AdminUpdateProdAction(result.data);
            dispatch(action);
            toast.success("Product updated successfully!");
            return { success: true, data: result.data };
        } catch (err: any) {
            console.log("Error updating product:", err.response?.data?.message);
            toast.error("Failed to update product!");
            return { success: false, error: err.response?.data?.message };
        } finally {
            dispatch(setLoading(false));
        }
    }
}

// Search products by name
export const searchProductActionAPI = (nameProd: string) => {
    return async (dispatch: AppDispatch) => {
        try {
            dispatch(setLoading(true));
            const result = await http.get<Product[]>(`/products/getProductsByName/${encodeURIComponent(nameProd)}`);
            console.log("Search result:", result.data);
            dispatch(getAllProdAction(result.data));
            return { success: true, data: result.data };
        } catch (err: any) {
            console.log("Error searching products:", err.response?.data?.message);
            toast.error("Search failed");
            return { success: false, error: err.response?.data?.message };
        } finally {
            dispatch(setLoading(false));
        }
    }
}

// Advanced search products
export const advancedSearchProductAPI = (searchParams: SearchProductParams) => {
    return async (dispatch: AppDispatch) => {
        try {
            dispatch(setLoading(true));
            const queryParams = new URLSearchParams();

            Object.entries(searchParams).forEach(([key, value]) => {
                if (value !== undefined && value !== null && value !== '') {
                    queryParams.append(key, value.toString());
                }
            });

            const result = await http.get<Product[]>(`/products/search?${queryParams.toString()}`);
            dispatch(getAllProdAction(result.data));
            return { success: true, data: result.data };
        } catch (err: any) {
            console.log("Error in advanced search:", err.response?.data?.message);
            toast.error("Advanced search failed");
            return { success: false, error: err.response?.data?.message };
        } finally {
            dispatch(setLoading(false));
        }
    }
}

// Get product by ID
export const getProductByIdAPI = (productId: number) => {
    return async () => {
        try {
            const result = await http.get<Product>(`/products/getProduct/${productId}`);
            return { success: true, data: result.data };
        } catch (err: any) {
            console.log("Error fetching product by ID:", err.response?.data?.message);
            return { success: false, error: err.response?.data?.message };
        }
    }
}

// Get products by category
export const getProductsByCategoryAPI = (categoryId: number) => {
    return async (dispatch: AppDispatch) => {
        try {
            dispatch(setLoading(true));
            const result = await http.get<Product[]>(`/products/getProductsByCategory/${categoryId}`);
            dispatch(getAllProdAction(result.data));
            return { success: true, data: result.data };
        } catch (err: any) {
            console.log("Error fetching products by category:", err.response?.data?.message);
            toast.error("Failed to fetch products by category");
            return { success: false, error: err.response?.data?.message };
        } finally {
            dispatch(setLoading(false));
        }
    }
}

// Get products by brand
export const getProductsByBrandAPI = (brandId: number) => {
    return async (dispatch: AppDispatch) => {
        try {
            dispatch(setLoading(true));
            const result = await http.get<Product[]>(`/products/getProductsByBrand/${brandId}`);
            dispatch(getAllProdAction(result.data));
            return { success: true, data: result.data };
        } catch (err: any) {
            console.log("Error fetching products by brand:", err.response?.data?.message);
            toast.error("Failed to fetch products by brand");
            return { success: false, error: err.response?.data?.message };
        } finally {
            dispatch(setLoading(false));
        }
    }
}