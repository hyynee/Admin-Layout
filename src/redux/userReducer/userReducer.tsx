import type { AppSession } from '@/interfaces';
import { http, navigateTo, sessionStorageUtils } from '@/utils/config';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { jwtDecode } from "jwt-decode";
import { toast } from 'react-toastify';
import type { AppDispatch, RootState } from '../conFigstore';

export interface UserProfile {
    user_id?: number;
    name?: string;
    email?: string;
    role_id?: string | number;
    [key: string]: any;
}

export interface UserState {
    activeSession: AppSession | null;
    allSessions: AppSession[];
    userProfile: UserProfile;
    isForgotPasswordSuccess: boolean;
    arrUser: UserProfile[];
    loading: boolean;
}

const initialState: UserState = {
    activeSession: sessionStorageUtils.getActiveSession() || null,
    allSessions: sessionStorageUtils.getAllSessions() || [],
    userProfile: {},
    isForgotPasswordSuccess: false,
    arrUser: [],
    loading: false,
};

// ==== Slice ====
const userReducer = createSlice({
    name: 'userReducer',
    initialState,
    reducers: {
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
        setActiveSession: (state, action: PayloadAction<AppSession | null>) => {
            state.activeSession = action.payload;
        },
        setAllSessions: (state, action: PayloadAction<AppSession[]>) => {
            state.allSessions = action.payload;
        },
        addSession: (state, action: PayloadAction<AppSession>) => {
            state.allSessions.push(action.payload);
            state.activeSession = action.payload;
        },
        removeSession: (state, action: PayloadAction<string>) => {
            state.allSessions = state.allSessions.filter(session => session.id !== action.payload);
            if (state.activeSession?.id === action.payload) {
                state.activeSession = state.allSessions[0] || null;
            }
        },
        switchSession: (state, action: PayloadAction<string>) => {
            const session = state.allSessions.find(s => s.id === action.payload);
            if (session) {
                state.activeSession = session;
            }
        },
        clearSessions: (state) => {
            state.activeSession = null;
            state.allSessions = [];
        },
        signUpAdminAction: (state, action: PayloadAction<UserProfile>) => {
            state.arrUser.push(action.payload);
        },
        changePasswordAction: (state, action: PayloadAction<boolean>) => {
            state.isForgotPasswordSuccess = action.payload;
        },
        forGotPasswordAction: (state, action: PayloadAction<boolean>) => {
            state.isForgotPasswordSuccess = action.payload;
        },
        getProfileAction: (state, action: PayloadAction<UserProfile>) => {
            state.userProfile = action.payload;
        },
        AdminGetAllUserAction: (state, action: PayloadAction<UserProfile[]>) => {
            state.arrUser = action.payload;
        },
        AdminDeleteAccountAction: (state, action: PayloadAction<number>) => {
            state.arrUser = state.arrUser.filter(item => item.user_id !== action.payload);
        },
        AdminUpdateAccountAction: (state, action: PayloadAction<UserProfile>) => {
            const updatedAccount = action.payload;
            const index = state.arrUser.findIndex(item => item.user_id === updatedAccount.user_id);
            if (index !== -1) {
                state.arrUser[index] = updatedAccount;
            }
        }
    }
});

export const {
    setLoading,
    setActiveSession,
    setAllSessions,
    addSession,
    removeSession,
    switchSession,
    clearSessions,
    signUpAdminAction,
    changePasswordAction,
    forGotPasswordAction,
    getProfileAction,
    AdminGetAllUserAction,
    AdminDeleteAccountAction,
    AdminUpdateAccountAction
} = userReducer.actions;

export default userReducer.reducer;

// ==== Async Actions ====
export const loginActionApi = (loginInfo: { email: string; password: string }) => {
    return async (dispatch: AppDispatch) => {
        dispatch(setLoading(true));
        try {
            const result = await http.post('/auth/login', loginInfo);
            if (result.data.status === 200) {
                const { token, email } = result.data;
                const { role_id } = (jwtDecode(token) as any).data;
                const sessionData: AppSession = {
                    token,
                    email,
                    role_id,
                    isActive: true
                };
                sessionStorageUtils.saveSession(sessionData);
                dispatch(addSession(sessionData));
                navigateTo(role_id === '1' ? '/admin' : '/');
                toast.success("Login successful");
            } else {
                toast.error("Login failed");
            }
        } catch (err: any) {
            toast.error(err.response?.data.message || "Login failed");
        } finally {
            dispatch(setLoading(false));
        }
    };
};

export const signUpActionApi = (userLogin: Record<string, any>) => {
    return async (dispatch: AppDispatch) => {
        dispatch(setLoading(true));
        try {
            const result = await http.post('/auth/signup', userLogin);
            if (!result.data.success) {
                throw new Error(result.data.message);
            }
            dispatch(signUpAdminAction(result.data));
            toast.success("Register successful");
            return { success: true };
        } catch (err: any) {
            console.error("errsignup", err.message);
            toast.error(err.message || "Register failed");
            return { success: false, error: err.message };
        } finally {
            dispatch(setLoading(false));
        }
    };
};

export const getProfileActionApi = () => {
    return async (dispatch: AppDispatch, getState: () => RootState) => {
        const { activeSession }: any = getState().userReducer;
        const token = activeSession?.token;
        try {
            const result = await axios.get('http://localhost:8080/account/currentUser', {
                headers: { Authorization: `Bearer ${token}` }
            });
            dispatch(getProfileAction(result.data));
        } catch (err: any) {
            console.log("err", err.response?.data?.message);
            const allSessions = sessionStorageUtils.getAllSessions();
            const otherSession = allSessions.find(session => session.email !== activeSession?.email);
            if (otherSession) {
                sessionStorageUtils.switchSession(otherSession.email);
                dispatch(setActiveSession(otherSession));
                dispatch(getProfileActionApi());
            }
        }
    };
};

export const changePasswordActionApi = (data: { oldPassword: string; newPassword: string }) => {
    return async (dispatch: AppDispatch, getState: () => RootState) => {
        const { activeSession }: any = getState().userReducer;
        const token = activeSession?.token;
        try {
            const result = await http.put('/auth/change-password', data, {
                headers: { Authorization: `Bearer ${token}` }
            });
            dispatch(changePasswordAction(true));
            toast.success(result.data.message || "Password changed");
        } catch (err: any) {
            dispatch(changePasswordAction(false));
            toast.error(err.response?.data?.message || "Change password failed");
        }
    };
};

export const forgotPasswordActionApi = (email: string) => {
    return async (dispatch: AppDispatch) => {
        try {
            await http.post('/auth/forgot-password', { email });
            dispatch(forGotPasswordAction(true));
            toast.success("Reset password email sent");
        } catch (err: any) {
            dispatch(forGotPasswordAction(false));
            toast.error(err.response?.data?.message || "Failed to send email");
        }
    };
};

export const adminGetAllUserApi = () => {
    return async (dispatch: AppDispatch, getState: () => RootState) => {
        const token = getState().userReducer.activeSession?.token;
        try {
            const result = await http.get('/admin/users', {
                headers: { Authorization: `Bearer ${token}` }
            });
            dispatch(AdminGetAllUserAction(result.data));
        } catch (err: any) {
            toast.error("Failed to get users");
        }
    };
};

export const adminDeleteAccountApi = (user_id: number) => {
    return async (dispatch: AppDispatch, getState: () => RootState) => {
        const token = getState().userReducer.activeSession?.token;
        try {
            await http.delete(`/admin/users/${user_id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            dispatch(AdminDeleteAccountAction(user_id));
            toast.success("Account deleted");
        } catch (err: any) {
            toast.error("Delete account failed");
        }
    };
};

export const adminUpdateAccountApi = (updatedAccount: UserProfile) => {
    return async (dispatch: AppDispatch, getState: () => RootState) => {
        const token = getState().userReducer.activeSession?.token;
        try {
            await http.put(`/admin/users/${updatedAccount.user_id}`, updatedAccount, {
                headers: { Authorization: `Bearer ${token}` }
            });
            dispatch(AdminUpdateAccountAction(updatedAccount));
            toast.success("Account updated");
        } catch (err: any) {
            toast.error("Update account failed");
        }
    };
};