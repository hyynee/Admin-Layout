import useProducts from '@/hooks/useProduct';
import type { Brand, Category, Product } from '@/interfaces';
import { HeartIcon, ShoppingBagIcon, StarIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';
import React from 'react';
import { Link } from 'react-router-dom';

interface ProductCardProps {
    product: Product;
    index: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
    const displayProduct: Product = {
        ...product,
        product_name: product.product_name || "Tên sản phẩm không xác định",
        output_price: product.output_price || 0,
        quantity: product.quantity || 0,
        image_path: product.image_path || 'placeholder-image-url',
        category_id: product.category_id || 0,
        brand_id: product.brand_id || 0,
        input_price: product.input_price || 0,
        country: product.country || '',
        year_of_product: product.year_of_product || 0,
        discount_percent: product.discount_percent || 0,
        goodsreceipt_detail: product.goodsreceipt_detail || [],
        brand: product.brand || {} as Brand,
        category: product.category || {} as Category,
        Renamedreturn: product.Renamedreturn || [],
        warrantydetail: product.warrantydetail || [],
        order_items: product.order_items || [],
        cart: product.cart || [],
        reviews: product.reviews || [],
        product_entry: product.product_entry || [],
    };

    const { handleAddToCart } = useProducts();
    const [isFavorite, setIsFavorite] = React.useState(false);

    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat('vi-VN').format(price);
    };

    return (
        <motion.div
            className="group relative bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.5 }}
            whileHover={{ y: -5 }}
        >
            {/* Product Image with Badges */}
            <div className="relative">
                <Link to={`/detail/${displayProduct.product_id}`}>
                    <div className="aspect-square w-full overflow-hidden bg-gray-50">
                        <motion.img
                            alt={displayProduct.product_name}
                            src={`http://localhost:8080/public${displayProduct.image_path}`}
                            className="h-full w-full object-contain transition-all duration-500 group-hover:scale-110"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5 }}
                            loading="lazy"
                        />
                    </div>
                </Link>

                {/* Favorite Button */}
                <button
                    className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md"
                    onClick={(e) => {
                        e.preventDefault();
                        setIsFavorite(!isFavorite);
                    }}
                    aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                >
                    <HeartIcon
                        className={`h-5 w-5 ${isFavorite ? 'text-red-500 fill-current' : 'text-gray-400'}`}
                    />
                </button>

                {/* Discount Badge */}
                {displayProduct.discount_percent > 0 && (
                    <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md">
                        -{displayProduct.discount_percent}%
                    </div>
                )}

                {/* Stock Status */}
                <div className="absolute bottom-3 left-3 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded-md">
                    {displayProduct.quantity > 0 ?
                        `Còn ${displayProduct.quantity} sản phẩm` :
                        'Tạm hết hàng'}
                </div>
            </div>

            {/* Product Info */}
            <div className="p-4">
                <div className="mb-2 flex justify-between items-start">
                    <Link to={`/detail/${displayProduct.product_id}`}>
                        <h3 className="text-lg font-semibold text-gray-900 line-clamp-2 hover:text-blue-600 transition-colors">
                            {displayProduct.product_name}
                        </h3>
                    </Link>
                </div>

                {/* Price Section */}
                <div className="mb-3">
                    <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-red-600">
                            ${formatPrice(displayProduct.output_price)}
                        </span>
                        {displayProduct.discount_percent > 0 && (
                            <span className="text-sm text-gray-500 line-through">
                                ${formatPrice(displayProduct.input_price)}
                            </span>
                        )}
                    </div>
                </div>

                {/* Rating and Add to Cart */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <div className="flex">
                            {[...Array(5)].map((_, i) => (
                                <StarIcon
                                    key={i}
                                    className={`h-4 w-4 ${i < Math.floor(displayProduct.rating || 4.8) ? 'text-yellow-400' : 'text-gray-300'}`}
                                />
                            ))}
                        </div>
                        <span className="ml-1 text-xs text-gray-500">
                            ({displayProduct.reviews?.length || 0})
                        </span>
                    </div>

                    <motion.button
                        className="flex items-center justify-center p-2 bg-blue-600 rounded-full text-white shadow-md"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                            e.preventDefault();
                            handleAddToCart(displayProduct.product_id);
                        }}
                        aria-label="Add to cart"
                    >
                        <ShoppingBagIcon className="h-5 w-5" />
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;