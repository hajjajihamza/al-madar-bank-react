import React, { createContext, useContext, type ReactNode } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiService from '@/services/api';
import type { User } from '@/types/user';
import type { LoginSchema } from '@/pages/auth/login';
import type { RegisterSchema } from '@/pages/auth/register';

type AuthContextType = {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (data: LoginSchema) => Promise<void>;
    loginWithToken: (token: string) => Promise<void>;
    register: (data: RegisterSchema) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const queryClient = useQueryClient();

    // Use React Query to fetch the current user
    const { data: user = null, isLoading, refetch } = useQuery<User | null>({
        queryKey: ['auth-user'],
        queryFn: async () => {
            const currentToken = apiService.getToken();
            if (!currentToken) return null;

            try {
                return await apiService.get<User>('/users/me');
            } catch (error) {
                console.error('Auth fetch failed:', error);
                apiService.removeToken();
                return null;
            }
        },
        retry: false,
        refetchOnWindowFocus: false,
        enabled: !!apiService.getToken(),
    });

    // Login function
    const login = async (data: any) => {
        const response = await apiService.post<{ token: string }>('/auth/login', data);
        apiService.setToken(response.token);
        await refetch();
    };

    // New function to handle login with a directly provided token (e.g., from Google auth)
    const loginWithToken = async (token: string) => {
        apiService.setToken(token);
        await refetch();
    };

    // Register Mutation
    const registerMutation = useMutation({
        mutationFn: async (data: unknown) => {
            await apiService.post<User>('/auth/register', data);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['auth-user'] });
        },
    });

    // Logout function
    const logout = async () => {
        try {
            await apiService.post('/auth/logout');
        } finally {
            apiService.removeToken();
            queryClient.setQueryData(['auth-user'], null);
        }
    };

    const register = async (data: unknown) => {
        await registerMutation.mutateAsync(data);
    };

    const value = {
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        loginWithToken,
        register,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
