import { useQuery, useMutation } from '@tanstack/react-query';
import { getUser } from '@/api/user';

// 用户信息类型定义
export interface UserInfo {
  id: string;
  username: string;
  email: string;
  // 可以根据实际API返回的用户信息扩展其他字段
  [key: string]: any;
}

/**
 * 使用React Query获取用户信息
 * @returns 用户信息查询对象
 */
export const useUserQuery = () => {
  return useQuery<UserInfo, Error>({
    queryKey: ['userInfo'],
    queryFn: () => getUser(),
    // 只有在有token的情况下才获取用户信息
    enabled: () => Boolean(localStorage.getItem('token')),
    // 缓存用户信息，避免重复请求
    staleTime: 5 * 60 * 1000, // 5分钟
    gcTime: 30 * 60 * 1000, // 30分钟后从缓存中移除
  });
};

/**
 * 检查用户是否已认证
 * @returns 是否已认证
 */
export const isAuthenticated = () => {
  return Boolean(localStorage.getItem('token'));
};

/**
 * 登录操作（模拟，需要根据实际API实现）
 * @param credentials 登录凭证
 * @returns 登录结果
 */
export const useLoginMutation = () => {
  return useMutation<{ token: string; user: UserInfo }, Error, { username: string; password: string }>({
    mutationFn: async (credentials) => {
      // 这里需要替换为实际的登录API调用
      // const response = await loginAPI(credentials);
      // localStorage.setItem('token', response.token);
      // return response;
      
      // 模拟登录成功
      const mockResponse = {
        token: 'mock-token-123456',
        user: {
          id: '1',
          username: credentials.username,
          email: `${credentials.username}@example.com`,
        },
      };
      localStorage.setItem('token', mockResponse.token);
      return mockResponse;
    },
  });
};

/**
 * 登出操作
 * @returns 登出结果
 */
export const useLogoutMutation = () => {
  return useMutation<void, Error>({
    mutationFn: async () => {
      // 这里可以添加实际的登出API调用（如果需要）
      // await logoutAPI();
      
      // 清除本地存储的token
      localStorage.removeItem('token');
    },
  });
};
