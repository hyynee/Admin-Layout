import type { AppDispatch, RootState } from '@/redux/conFigstore';
import { sessionStorageUtils } from '@/utils/config';
import { debounce } from 'lodash';
import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { getItemsActionApi } from '../redux/cartReducer/cartReducer';
import { getAllProdActionApi, searchProductActionAPI } from '../redux/productReducer/productsReducer';
import { clearSessions } from '../redux/userReducer/userReducer';

interface ActiveSession {
    token?: string;
    role_id?: string;
    [key: string]: any;
}

const useNavbar = () => {
    const location = useLocation();
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const { activeSession } = useSelector((state: RootState) => state.userReducer);
    const cart = useSelector((state: RootState) => state.cartReducer);

    const isAdmin = activeSession?.role_id === "1";
    const [searchProd, setSearchProd] = useState<string>("");

    useEffect(() => {
        if (activeSession?.token && activeSession?.role_id !== "1") {
            dispatch(getItemsActionApi());
        }
    }, [activeSession?.token, activeSession?.role_id, cart?.items?.length, dispatch]);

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
    }, [searchProd, handleSearch]);

    const handleLogout = () => {
        sessionStorageUtils.clearAllSessions();
        dispatch(clearSessions());
        navigate("/");
    };

    return {
        location,
        cart,
        userLogin: activeSession as ActiveSession | null,
        isAdmin,
        searchProd,
        setSearchProd,
        handleLogout
    };
};

export default useNavbar;
