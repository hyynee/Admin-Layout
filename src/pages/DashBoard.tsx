import ProductCard from "@/components/productcard/ProductsCard";
import useProducts from "@/hooks/useProduct";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import BestSellers from "./BestSellers";

const Dashboard = () => {
    const { newArrivals } = useProducts();
    const navigate = useNavigate();

    return (
        <div className='min-h-screen'>
            <div className='container bg-cover w-full carousel'>
                {/* <Carousel /> */}
            </div>

            <div className='container'>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <BestSellers />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
                        {newArrivals.map((prod, index) => (
                            <ProductCard key={prod.product_id} product={prod} index={index} />
                        ))}
                    </div>

                    <div className="text-center mt-10">
                        <button
                            onClick={() => navigate('/products')}
                            className="my-4 px-4 py-2 text-sm font-medium border border-gray-300 rounded bg-white hover:bg-gray-100 transition-colors duration-300 shadow-md hover:shadow-lg text-gray-700 hover:text-gray-900"
                        >
                            View All Products
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Dashboard;
