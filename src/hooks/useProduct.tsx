import type { Product } from "@/interfaces";
import type { AppDispatch } from '@/redux/conFigstore';
import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addProductToCartActionApi } from "../redux/cartReducer/cartReducer";
import { getAllProdActionApi } from "../redux/productReducer/productsReducer";

interface PaginatedProductsResponse {
    products: Product[];
    totalPages: number;
    totalProducts: number;
}

type SortOrder = "price_asc" | "price_desc" | "newest" | "rating" | "";

const useProducts = () => {
    const dispatch = useDispatch<AppDispatch>();
    // Filter states
    const [filterKey, setFilterKey] = useState<string>("");
    const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
    const [minPrice, setMinPrice] = useState<number>(0);
    const [maxPrice, setMaxPrice] = useState<number>(99999);
    const [sortOrder, setSortOrder] = useState<SortOrder>("");

    // Pagination states
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [pageSize] = useState<number>(9);

    // Backend pagination data
    const [paginatedProducts, setPaginatedProducts] = useState<Product[]>([]);
    const [totalPages, setTotalPages] = useState<number>(0);
    const [totalProducts, setTotalProducts] = useState<number>(0);
    const [loading, setLoading] = useState<boolean>(false);

    // Other states
    const [bestSellers, setBestSellers] = useState<Product>();
    const [newArrivals, setNewArrivals] = useState<Product[]>([]);

    useEffect(() => {
        dispatch(getAllProdActionApi());
    }, [dispatch]);

    // Fetch paginated products
    const fetchPaginatedProducts = useCallback(async () => {
        if (currentPage < 1) return;
        setLoading(true);
        try {
            const params: Record<string, string | number> = {
                page: currentPage,
                pageSize,
            };
            if (filterKey) params.search = filterKey;
            if (selectedBrands.length > 0) params.brands = selectedBrands.join(",");
            if (minPrice > 0) params.minPrice = minPrice;
            if (maxPrice < 99999) params.maxPrice = maxPrice;
            if (sortOrder) params.sort = sortOrder;

            const { data } = await axios.get<PaginatedProductsResponse>(
                "http://localhost:8080/products/searchProducts",
                { params }
            );

            setPaginatedProducts(data.products || []);
            setTotalPages(data.totalPages || 0);
            setTotalProducts(data.totalProducts || 0);

            if (data.totalPages > 0 && currentPage > data.totalPages) {
                setCurrentPage(1);
            }
        } catch (error) {
            console.error("Error fetching paginated products:", error);
            setPaginatedProducts([]);
            setTotalPages(0);
            setTotalProducts(0);
        } finally {
            setLoading(false);
        }
    }, [currentPage, pageSize, filterKey, selectedBrands, minPrice, maxPrice, sortOrder]);

    useEffect(() => {
        fetchPaginatedProducts();
    }, [fetchPaginatedProducts]);

    // Reset to page 1 when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [filterKey, selectedBrands, minPrice, maxPrice, sortOrder]);

    // Fetch best sellers
    useEffect(() => {
        const fetchBestSellers = async () => {
            try {
                const { data } = await axios.get<Product>(
                    "http://localhost:8080/products/best-sellers"
                );
                setBestSellers(data);
            } catch (error) {
                console.error("Error fetching best sellers:", error);
            }
        };
        fetchBestSellers();
    }, []);

    // Fetch new arrivals
    useEffect(() => {
        const fetchNewArrivals = async () => {
            try {
                const { data } = await axios.get<Product[]>(
                    "http://localhost:8080/products/new-arrivals"
                );
                setNewArrivals(data);
            } catch (error) {
                console.error("Error fetching new arrivals:", error);
            }
        };
        fetchNewArrivals();
    }, []);

    const brandsList: string[] = ["Nike", "Converse", "Van", "Adidas", "Jodan", "Balenciaga"];

    const handleAddToCart = (product_id: number) => {
        dispatch(addProductToCartActionApi(product_id, 1));
    };

    // Reset all filters
    const resetFilters = () => {
        setFilterKey("");
        setSelectedBrands([]);
        setMinPrice(0);
        setMaxPrice(99999);
        setSortOrder("");
        setCurrentPage(1);
    };

    // Change page
    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return {
        paginatedProducts,
        totalProducts,
        totalPages,
        pageSize,
        currentPage,
        loading,
        filterKey,
        selectedBrands,
        minPrice,
        maxPrice,
        sortOrder,
        brandsList,
        bestSellers,
        newArrivals,
        setFilterKey,
        setSelectedBrands,
        setMinPrice,
        setMaxPrice,
        setSortOrder,
        handleAddToCart,
        resetFilters,
        handlePageChange,
    };
};

export default useProducts;
