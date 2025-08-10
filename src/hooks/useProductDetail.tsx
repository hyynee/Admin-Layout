import type { Product } from "@/interfaces";
import { addProductToCartActionApi } from "@/redux/cartReducer/cartReducer";
import type { AppDispatch } from "@/redux/conFigstore";
import { http } from "@/utils/config";
import { useCallback, useEffect, useState } from "react";
import { useDispatch } from "react-redux";

interface UseProductDetailResult {
    prodDetail: Product | null;
    loading: boolean;
    error: string | null;
    quantity: number;
    handleChangeQuantity: (action: "increment" | "decrement") => void;
    handleAddtoCart: () => void;
}

const useProductDetail = (
    productId: number
): UseProductDetailResult => {
    const dispatch = useDispatch<AppDispatch>();

    const [prodDetail, setProdDetail] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        const getProdDetail = async () => {
            try {
                setLoading(true);
                setError(null);

                const result = await http.get<Product[]>(
                    `/products/getProductsById/${productId}`
                );

                if (result.data.length > 0) {
                    setProdDetail(result.data[0]);
                } else {
                    setError("Product not found");
                    setProdDetail(null);
                }
            } catch {
                setError("Error fetching product details");
                setProdDetail(null);
            } finally {
                setLoading(false);
            }
        };

        if (productId) {
            getProdDetail();
        }
    }, [productId]);

    const handleChangeQuantity = (action: "increment" | "decrement") => {
        setQuantity((prev) => {
            if (action === "decrement" && prev > 1) return prev - 1;
            if (
                action === "increment" &&
                prodDetail &&
                prev < prodDetail.quantity
            ) {
                return prev + 1;
            }
            return prev;
        });
    };

    const handleAddtoCart = useCallback(() => {
        if (!prodDetail || prodDetail.quantity === 0) return;
        dispatch(addProductToCartActionApi(prodDetail.product_id, quantity));
    }, [dispatch, prodDetail, quantity]);

    return {
        prodDetail,
        loading,
        error,
        quantity,
        handleChangeQuantity,
        handleAddtoCart,
    };
};

export default useProductDetail;
