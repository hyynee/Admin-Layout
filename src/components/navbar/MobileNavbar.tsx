import type { AppDispatch, RootState } from "@/redux/conFigstore";
import { getAllProdActionApi, searchProductActionAPI } from "@/redux/productReducer/productsReducer";
import { sessionStorageUtils } from "@/utils/config";
import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { debounce } from "lodash";
import { useCallback, useEffect, useState } from "react";
import { BsFillCartCheckFill, BsPersonCircle } from "react-icons/bs";
import { FiSettings, FiShoppingBag } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import { clearSessions } from "../../redux/userReducer/userReducer";

const MobileNavbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [searchProd, setSearchProd] = useState<string>("");
    const dispatch = useDispatch<AppDispatch>();
    const { activeSession } = useSelector((state: RootState) => state.userReducer);
    const cart = useSelector((state: RootState) => state.cartReducer);

    const handleSearch = useCallback(
        debounce((value: string) => {
            if (value.trim() !== "") {
                dispatch(searchProductActionAPI(value));
            } else {
                dispatch(getAllProdActionApi());
            }
        }, 500),
        [dispatch]
    );

    useEffect(() => {
        handleSearch(searchProd);
        return () => {
            handleSearch.cancel();
        };
    }, [searchProd, handleSearch]);

    const handleLogout = () => {
        sessionStorageUtils.clearAllSessions();
        dispatch(clearSessions());
        window.location.reload();
    };

    return (
        <>
            {/* Hamburger Menu Button */}
            <button
                className="xl:hidden p-2 text-gray-800 hover:text-blue-600 transition-colors"
                onClick={() => setIsOpen(true)}
                aria-label="Open menu"
            >
                <Bars3Icon className="w-7 h-7" />
            </button>

            {/* Mobile Menu */}
            <Dialog open={isOpen} onClose={setIsOpen} className="relative z-50">
                <DialogBackdrop className="fixed inset-0 bg-black/30 backdrop-blur-sm" />
                <div className="fixed inset-0 flex justify-end">
                    <DialogPanel className="w-72 h-full bg-white shadow-xl">
                        <div className="flex flex-col h-full">
                            {/* Header with Close Button */}
                            <div className="flex justify-between items-center px-5 py-4 border-b border-gray-100">
                                <h2 className="text-xl font-bold text-gray-800">Menu</h2>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                                    aria-label="Close menu"
                                >
                                    <XMarkIcon className="w-6 h-6 text-gray-500" />
                                </button>
                            </div>

                            {/* Main Navigation */}
                            <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-2">
                                <NavLink
                                    to="/"
                                    className={({ isActive }) =>
                                        `flex items-center px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'}`
                                    }
                                    onClick={() => setIsOpen(false)}
                                >
                                    <span className="font-medium">Home</span>
                                </NavLink>

                                <NavLink
                                    to="/service"
                                    className={({ isActive }) =>
                                        `flex items-center px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'}`
                                    }
                                    onClick={() => setIsOpen(false)}
                                >
                                    <span className="font-medium">Services</span>
                                </NavLink>

                                <NavLink
                                    to="/work"
                                    className={({ isActive }) =>
                                        `flex items-center px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'}`
                                    }
                                    onClick={() => setIsOpen(false)}
                                >
                                    <span className="font-medium">Work</span>
                                </NavLink>

                                {/* Cart Section */}
                                <NavLink
                                    to="tablecart"
                                    className={({ isActive }) =>
                                        `flex items-center px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'}`
                                    }
                                    onClick={() => setIsOpen(false)}
                                >
                                    <div className="relative">
                                        <BsFillCartCheckFill className="w-5 h-5 mr-3" />
                                        {cart.items.length > 0 && (
                                            <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                                                {cart.items.length}
                                            </span>
                                        )}
                                    </div>
                                    <span className="font-medium">Cart</span>
                                </NavLink>
                            </nav>

                            {/* User Section */}
                            <div className="border-t border-gray-100 px-4 py-4">
                                {activeSession?.token ? (
                                    <>
                                        <div className="mb-4 space-y-2">
                                            <NavLink
                                                to="profile"
                                                className={({ isActive }) =>
                                                    `flex items-center px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'}`
                                                }
                                                onClick={() => setIsOpen(false)}
                                            >
                                                <BsPersonCircle className="w-5 h-5 mr-3" />
                                                <span className="font-medium">My Account</span>
                                            </NavLink>

                                            <NavLink
                                                to="order"
                                                className={({ isActive }) =>
                                                    `flex items-center px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'}`
                                                }
                                                onClick={() => setIsOpen(false)}
                                            >
                                                <FiShoppingBag className="w-5 h-5 mr-3" />
                                                <span className="font-medium">My Orders</span>
                                            </NavLink>
                                        </div>

                                        <button
                                            className="w-full py-2 px-4 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium rounded-lg transition-colors flex items-center justify-center"
                                            onClick={handleLogout}
                                        >
                                            <FiSettings className="w-5 h-5 mr-2" />
                                            Sign Out
                                        </button>
                                    </>
                                ) : (
                                    <div className="space-y-3">
                                        <NavLink
                                            to="register"
                                            className="block w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors text-center"
                                            onClick={() => setIsOpen(false)}
                                        >
                                            Register
                                        </NavLink>
                                        <NavLink
                                            to="login"
                                            className="block w-full py-2 px-4 border border-gray-300 hover:bg-gray-50 text-gray-800 font-medium rounded-lg transition-colors text-center"
                                            onClick={() => setIsOpen(false)}
                                        >
                                            Login
                                        </NavLink>
                                    </div>
                                )}
                            </div>
                        </div>
                    </DialogPanel>
                </div>
            </Dialog>
        </>
    );
};

export default MobileNavbar;