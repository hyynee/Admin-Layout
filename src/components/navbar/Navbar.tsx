import useNavbar from '@/hooks/useNavbar';
import {
    Disclosure,
    DisclosureButton,
    DisclosurePanel,
    Menu,
    MenuButton,
    MenuItem,
    MenuItems
} from '@headlessui/react';
import { Bars3Icon, BellIcon, XMarkIcon } from '@heroicons/react/24/outline';
import React, { useEffect, useState } from 'react';
import { NavLink } from "react-router-dom";
interface NavigationItem {
    name: string;
    href: string;
    current?: boolean;
}

const navigation: NavigationItem[] = [
    { name: 'Home', href: '/', current: true },
    { name: 'All Products', href: '/products', current: false },
    { name: 'Services', href: '/service', current: false },
    { name: 'Work', href: '/work', current: false },
];

const Navbar: React.FC = () => {
    const { location, cart, userLogin, searchProd, setSearchProd, handleLogout } = useNavbar()

    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    // console.log("cart", cart);
    const renderLogin = () => {
        if (userLogin?.token) {
            return (
                <div className="flex items-center space-x-4">
                    <button
                        type="button"
                        className={`relative rounded-full p-1 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800 ${isScrolled ? "text-gray-700 hover:text-gray-900" : "text-white hover:text-gray-300"}`}
                    >
                        <span className="sr-only">View notifications</span>
                        <NavLink to="tablecart">
                            <BellIcon className="h-6 w-6" aria-hidden="true" />
                        </NavLink>
                        <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                            {cart?.items.length}
                        </span>
                    </button>

                    <Menu as="div" className="relative ml-3">
                        <div>
                            <MenuButton className="relative flex rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800">
                                <span className="sr-only">Open user menu</span>
                                <img
                                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                                    alt="User Avatar"
                                    className="h-8 w-8 rounded-full"
                                />
                            </MenuButton>
                        </div>
                        <MenuItems className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                            <MenuItem>
                                <NavLink to="profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                                    Account Setting
                                </NavLink>
                            </MenuItem>
                            <MenuItem>
                                <NavLink to="my-orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                                    Order
                                </NavLink>
                            </MenuItem>
                            <MenuItem>
                                <button
                                    onClick={handleLogout}
                                    className="block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-left"
                                >
                                    Sign out
                                </button>
                            </MenuItem>
                        </MenuItems>
                    </Menu>
                </div>
            );
        } else {
            return (
                <div className="flex items-center space-x-8">
                    <NavLink
                        to="/register"
                        className={({ isActive }) =>
                            `capitalize font-medium transition-all ${isActive ? 'text-accent border-b-2 border-accent' : isScrolled ? 'text-gray-700 hover:text-gray-900' : 'text-white hover:text-gray-300'}`
                        }
                    >
                        Register
                    </NavLink>
                    <NavLink
                        to="/login"
                        className={({ isActive }) =>
                            `capitalize font-medium transition-all ${isActive ? 'text-accent border-b-2 border-accent' : isScrolled ? 'text-gray-700 hover:text-gray-900' : 'text-white hover:text-gray-300'}`
                        }
                    >
                        Login
                    </NavLink>
                </div>
            );
        }
    };

    return (
        <Disclosure as="nav" className={`fixed top-0 left-0 w-full transition-all duration-500 z-50 ${isScrolled ? "bg-indigo-400 shadow-md backdrop-blur-lg py-4" : "bg-indigo-500 py-4"}`}>
            {({ open }) => (
                <>
                    <div className="mx-auto px-4 md:px-16">
                        <div className="relative flex items-center justify-between">
                            {/* Logo */}
                            <div className="flex items-center gap-2">
                                <img
                                    src="https://prebuiltui.com/logo.svg"
                                    alt="logo"
                                    className={`h-9 ${isScrolled ? "invert opacity-80" : ""}`}
                                />
                            </div>

                            {/* Desktop Nav */}
                            <div className="hidden md:flex items-center gap-8">
                                {navigation.map((item, index) => (
                                    <NavLink
                                        key={index}
                                        to={item.href}
                                        className={`group flex flex-col gap-0.5 capitalize ${item.href === location.pathname ? 'text-accent' : isScrolled ? 'text-gray-700' : 'text-white'}`}
                                    >
                                        {item.name}
                                        <div className={`${item.href === location.pathname ? 'bg-accent' : isScrolled ? 'bg-gray-700' : 'bg-white'} h-0.5 w-0 group-hover:w-full transition-all duration-300`} />
                                    </NavLink>
                                ))}
                            </div>

                            {/* Desktop Right */}
                            <div className="hidden md:flex items-center gap-4">
                                {renderLogin()}
                            </div>

                            {/* Mobile Menu Button */}
                            <div className="flex items-center gap-3 md:hidden">
                                <DisclosureButton
                                    className={`relative inline-flex items-center justify-center rounded-md p-2 focus:outline-none ${isScrolled ? "text-gray-700" : "text-white"}`}
                                >
                                    <span className="sr-only">Open main menu</span>
                                    {open ? (
                                        <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
                                    ) : (
                                        <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
                                    )}
                                </DisclosureButton>
                            </div>
                        </div>
                    </div>

                    {/* Mobile Menu */}
                    <DisclosurePanel className={`md:hidden bg-white text-base flex flex-col items-center justify-center gap-6 font-medium text-gray-800 transition-all duration-500 ${open ? "block" : "hidden"}`}>
                        <div className="py-12 space-y-6 w-full text-center">
                            {navigation.map((item, index) => (
                                <DisclosureButton
                                    key={index}
                                    as={NavLink}
                                    to={item.href}
                                    className={`block py-2 ${item.href === location.pathname ? 'text-accent' : 'text-gray-700'}`}
                                >
                                    {item.name}
                                </DisclosureButton>
                            ))}

                            {userLogin?.token ? (
                                <>
                                    <DisclosureButton
                                        as={NavLink}
                                        to="profile"
                                        className="block py-2 text-gray-700"
                                    >
                                        Account Setting
                                    </DisclosureButton>
                                    <DisclosureButton
                                        as={NavLink}
                                        to="my-orders"
                                        className="block py-2 text-gray-700"
                                    >
                                        Order
                                    </DisclosureButton>
                                    <DisclosureButton
                                        as="button"
                                        onClick={handleLogout}
                                        className="block py-2 text-gray-700 w-full"
                                    >
                                        Sign out
                                    </DisclosureButton>
                                </>
                            ) : (
                                <>
                                    <DisclosureButton
                                        as={NavLink}
                                        to="/register"
                                        className="block py-2 text-gray-700"
                                    >
                                        Register
                                    </DisclosureButton>
                                    <DisclosureButton
                                        as={NavLink}
                                        to="/login"
                                        className="block py-2 text-gray-700"
                                    >
                                        Login
                                    </DisclosureButton>
                                </>
                            )}
                        </div>
                    </DisclosurePanel>
                </>
            )}
        </Disclosure>
    );
};

export default Navbar;
