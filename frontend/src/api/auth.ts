import { apiClient } from './client';
import type { LoginParams, TokenResponse, CreateUserSchema, CreateUserResponse } from '../types/users/schemas.ts';

export const authApi = {
  login: async (params: LoginParams): Promise<TokenResponse> => {
    const response = await apiClient.post<TokenResponse>('/users/login', params);
    return response.data;
  },

  register: async (params: CreateUserSchema): Promise<CreateUserResponse> => {
    console.log(params, 'params');
    console.log(apiClient, 'apiClient');
    const response = await apiClient.post<CreateUserResponse>('/users/create-user', params);
    return response.data;
  },

  logout: async (refreshToken: string): Promise<void> => {
    await apiClient.post('/users/logout', { refresh_token: refreshToken });
  },

  refreshToken: async (): Promise<TokenResponse> => {
    const response = await apiClient.post<TokenResponse>('/users/refresh');
    return response.data;
  },
};