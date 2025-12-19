import { lazy } from 'react';
import type { RouteObject } from 'react-router-dom';
import AuthGuard from '@/components/AuthGuard';

// 使用 lazy 实现代码分割，提升性能
const Home = lazy(() => import('@/pages/Home'));
const ErrorPage = lazy(() => import('@/pages/404'));
const About = lazy(() => import('@/pages/About'));
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const AI = lazy(() => import('@/pages/AI'));
const Login = lazy(() => import('@/pages/Login'));

// 定义路由对象数组
export const routes: RouteObject[] = [
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/',
    element: <Home />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: '/',
        element: <div>123</div>,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'dashboard',
        element: <Dashboard />,
      },
      {
        path: 'ai',
        element: (
          <AuthGuard>
            <AI />
          </AuthGuard>
        ),
      },
    ],
  },
];
