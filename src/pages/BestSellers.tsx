import useProducts from "@/hooks/useProduct";
import useProductDetail from "@/hooks/useProductDetail";
import { motion } from "framer-motion";
import React from "react";

const BestSellers: React.FC = () => {
    const { bestSellers } = useProducts();
    const { handleAddtoCart } = useProductDetail(bestSellers?.product_id || 0);

    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat("vi-VN", {
            style: 'currency',
            currency: 'VND'
        }).format(price).replace('₫', '') + '$';
    };
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5
            }
        }
    };

    if (!bestSellers || bestSellers.product_id <= 0) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-12 text-center bg-gray-50 rounded-xl"
            >
                <div className="max-w-md mx-auto">
                    <svg
                        className="w-16 h-16 mx-auto text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.5"
                            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                    </svg>
                    <h1 className="text-2xl font-bold text-gray-900 mt-4">
                        Hiện không có sản phẩm bán chạy
                    </h1>
                    <p className="text-gray-500 mt-2">
                        Chúng tôi đang cập nhật danh sách sản phẩm mới nhất
                    </p>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.section
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white"
        >
            <div className="max-w-7xl mx-auto">
                {/* Section Title */}
                <motion.div variants={itemVariants} className="text-center mb-16">
                    <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
                        Sản phẩm bán chạy
                    </h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-red-500 to-pink-500 mx-auto rounded-full"></div>
                </motion.div>

                {/* Product Card */}
                <motion.div
                    variants={itemVariants}
                    className="bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 hover:shadow-3xl"
                >
                    <div className="flex flex-col lg:flex-row">
                        {/* Image Section */}
                        <div className="lg:w-1/2 p-8 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
                            <motion.div
                                whileHover={{ scale: 1.03 }}
                                className="relative w-full h-96"
                            >
                                <img
                                    src={`http://localhost:8080/public${bestSellers.image_path}`}
                                    alt={bestSellers.product_name}
                                    className="w-full h-full object-contain"
                                />
                                {bestSellers.discount_percent > 0 && (
                                    <div className="absolute top-4 right-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow-md">
                                        -{bestSellers.discount_percent}%
                                    </div>
                                )}
                            </motion.div>
                        </div>

                        {/* Info Section */}
                        <div className="lg:w-1/2 p-10 flex flex-col justify-center">
                            <motion.div variants={itemVariants} className="mb-6">
                                <span className="inline-block bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs px-3 py-1 rounded-full uppercase font-bold tracking-wide">
                                    Bán chạy nhất
                                </span>
                            </motion.div>

                            <motion.h1
                                variants={itemVariants}
                                className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
                            >
                                {bestSellers.product_name}
                            </motion.h1>

                            {/* Ratings */}
                            <motion.div variants={itemVariants} className="flex items-center mb-6">
                                <div className="flex mr-2">
                                    {[...Array(5)].map((_, i) => (
                                        <svg
                                            key={i}
                                            className={`w-6 h-6 ${i < 5 ? 'text-yellow-400' : 'text-gray-300'} fill-current`}
                                            viewBox="0 0 20 20"
                                        >
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    ))}
                                </div>
                                <span className="text-gray-600 text-sm">
                                    ({bestSellers.review_count || 42} đánh giá)
                                </span>
                            </motion.div>

                            {/* Price */}
                            <motion.div variants={itemVariants} className="mb-8">
                                <div className="flex items-center">
                                    <span className="text-4xl font-bold text-red-600 mr-3">
                                        {formatPrice(bestSellers.output_price)}
                                    </span>
                                </div>
                            </motion.div>

                            {/* Description */}
                            <motion.div variants={itemVariants} className="mb-8">
                                <p className="text-gray-700 leading-relaxed">
                                    {bestSellers.description || (
                                        <span className="text-gray-400">Không có mô tả sản phẩm.</span>
                                    )}
                                </p>
                            </motion.div>

                            {/* Add to Cart */}
                            <motion.div
                                variants={itemVariants}
                                className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-8"
                            >
                                <button
                                    onClick={handleAddtoCart}
                                    className="flex-1 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white py-4 px-8 rounded-xl font-bold transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl"
                                >
                                    <svg
                                        className="w-6 h-6 mr-3"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                                        />
                                    </svg>
                                    Thêm vào giỏ hàng
                                </button>
                                <button className="flex-1 border-2 border-gray-300 hover:border-gray-400 text-gray-800 py-4 px-8 rounded-xl font-bold transition-all duration-300 flex items-center justify-center">
                                    <svg
                                        className="w-6 h-6 mr-3"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                        />
                                    </svg>
                                    Yêu thích
                                </button>
                            </motion.div>

                            {/* Stock & Delivery Info */}
                            <motion.div
                                variants={itemVariants}
                                className="pt-6 border-t border-gray-200"
                            >
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="flex items-center">
                                        <div className="p-2 bg-green-100 rounded-full mr-3">
                                            <svg
                                                className="w-5 h-5 text-green-600"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M5 13l4 4L19 7"
                                                />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-600">Tình trạng</p>
                                            <p className="text-sm font-bold text-gray-900">
                                                {bestSellers.quantity > 0
                                                    ? `Còn ${bestSellers.quantity} sản phẩm`
                                                    : 'Tạm hết hàng'}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        <div className="p-2 bg-blue-100 rounded-full mr-3">
                                            <svg
                                                className="w-5 h-5 text-blue-600"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-600">Giao hàng</p>
                                            <p className="text-sm font-bold text-gray-900">
                                                Miễn phí với đơn trên 500$
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.section>
    );
};

export default BestSellers;