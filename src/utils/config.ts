import type { AppSession } from "@/interfaces";
import axios, { AxiosHeaders } from "axios";

export const domain = "http://localhost:8080";
export const USERLOGIN = "userLogin";
export const ADMINLOGIN = "adminLogin";
export const ACTIVE_SESSIONS = "activeSessions";

let globalNavigate: ((path: string) => void) | null = null;

export const setGlobalNavigate = (navigate: (path: string) => void) => {
  globalNavigate = navigate;
};

export const navigateTo = (path: string) => {
  if (globalNavigate) {
    globalNavigate(path);
  } else {
    console.warn(
      "Navigation function not initialized. Make sure to call setGlobalNavigate in your App component."
    );
  }
};

export const http = axios.create({
  baseURL: domain,
  timeout: 30000,
});

// API admin interceptor
http.interceptors.request.use((config) => {
  const headers = new AxiosHeaders(config.headers);
  const activeSessions: AppSession[] = JSON.parse(
    sessionStorage.getItem(ACTIVE_SESSIONS) || "[]"
  );
  const currentSession = activeSessions.find((session) => session.isActive);
  const token = currentSession?.token;
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  config.headers = headers;
  return config;
});

http.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      navigateTo("/login");
    }
    return Promise.reject(err);
  }
);

// Session storage utilities
export const sessionStorageUtils = {
  saveSession: (sessionData: AppSession) => {
    const activeSessions: AppSession[] = JSON.parse(
      sessionStorage.getItem(ACTIVE_SESSIONS) || "[]"
    );
    // Check if session with same email already exists
    const existingSessionIndex = activeSessions.findIndex(
      (session) => session.email === sessionData.email
    );

    if (existingSessionIndex !== -1) {
      // Update existing session
      activeSessions[existingSessionIndex] = { ...sessionData, isActive: true };
    } else {
      // Add new session
      activeSessions.push({ ...sessionData, isActive: true });
    }

    // Deactivate other sessions
    activeSessions.forEach((session) => {
      if (session.email !== sessionData.email) {
        session.isActive = false;
      }
    });

    sessionStorage.setItem(ACTIVE_SESSIONS, JSON.stringify(activeSessions));
  },

  getActiveSession: (): AppSession | null => {
    const activeSessions: AppSession[] = JSON.parse(
      sessionStorage.getItem(ACTIVE_SESSIONS) || "[]"
    );
    return activeSessions.find((session) => session.isActive) || null;
  },

  getAllSessions: (): AppSession[] => {
    return JSON.parse(sessionStorage.getItem(ACTIVE_SESSIONS) || "[]");
  },

  switchSession: (email: string) => {
    const activeSessions: AppSession[] = JSON.parse(
      sessionStorage.getItem(ACTIVE_SESSIONS) || "[]"
    );
    activeSessions.forEach((session) => {
      session.isActive = session.email === email;
    });
    sessionStorage.setItem(ACTIVE_SESSIONS, JSON.stringify(activeSessions));
  },

  removeSession: (email: string) => {
    const activeSessions: AppSession[] = JSON.parse(
      sessionStorage.getItem(ACTIVE_SESSIONS) || "[]"
    );
    const updatedSessions = activeSessions.filter(
      (session) => session.email !== email
    );
    sessionStorage.setItem(ACTIVE_SESSIONS, JSON.stringify(updatedSessions));
  },

  clearAllSessions: () => {
    sessionStorage.removeItem(ACTIVE_SESSIONS);
  },
};

export const { saveStorageJSON, getStorageJSON, clearStorageJSON } = {
  saveStorageJSON: <T>(name: string, data: T) => {
    const sData = JSON.stringify(data);
    localStorage.setItem(name, sData);
  },
  getStorageJSON: <T>(name: string): T => {
    const sData = localStorage.getItem(name);
    if (sData) {
      return JSON.parse(sData) as T;
    }
    return {} as T;
  },
  clearStorageJSON: (name: string) => {
    localStorage.removeItem(name);
  },
};
