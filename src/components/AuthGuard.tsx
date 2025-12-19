import { type ReactNode, useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useUserQuery, isAuthenticated } from '@/services/user';

interface AuthGuardProps {
  children: ReactNode;
}

/**
 * 权限守卫组件
 * 用于保护需要认证的路由
 */
const AuthGuard = ({ children }: AuthGuardProps) => {
  const location = useLocation();
  // 检查用户是否已登录（有token）
  const isLoggedIn = isAuthenticated();

  console.log('isLoggedIn:', isLoggedIn);
  // 获取用户信息
  const { data: userInfo, isLoading, error, refetch } = useUserQuery();

  // 当有token但没有用户信息时，尝试重新获取用户信息
  useEffect(() => {
    if (isLoggedIn && !userInfo && !isLoading) {
      refetch();
    }
  }, [isLoggedIn, userInfo, isLoading, refetch]);

  // 如果没有登录，重定向到登录页面
  if (!isLoggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 如果正在加载用户信息，显示加载状态
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          <p className="mt-2 text-gray-600">正在加载用户信息...</p>
        </div>
      </div>
    );
  }

  // 如果获取用户信息失败，可能是token失效，清除token并重定向到登录页面
  if (error) {
    console.error('获取用户信息失败:', error);
    localStorage.removeItem('token');
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 如果用户已登录且获取到用户信息，允许访问受保护的路由
  return <>{children}</>;
};

export default AuthGuard;
