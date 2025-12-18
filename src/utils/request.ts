import axios from 'axios';
import type { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from 'axios'
// 1. 创建 Axios 实例
const instance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASE_API,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 2. 定义请求拦截器
instance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {

    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // 开发环境下打印请求信息，方便调试
    if (import.meta.env.DEV) {
      console.log(`[Request] ${config.method?.toUpperCase()} ${config.url}`, config.data || config.params);
    }

    return config;
  },
  (error: AxiosError) => {
    console.error('Request Interceptor Error:', error);
    return Promise.reject(error);
  }
);

// 3. 定义响应拦截器
instance.interceptors.response.use(
  (response: AxiosResponse) => {
    // 假设后端返回的数据结构为 { code: number, data: any, message: string }
    const { code, data, message } = response.data;

    if (code === 0 || code === 200) {
      return data;
    } else {
      // 业务逻辑错误（如 token 失效、权限不足等）
      console.error(`[Business Error] Code: ${code}, Message: ${message}`);

      // 可以在这里处理特定的业务错误码
      if (code === 401) {
        window.location.href = '/login';
      }

      // 返回一个 Promise rejection，让业务代码的 catch 块可以捕获
      return Promise.reject(new Error(message || '请求失败'));
    }
  },
  (error: AxiosError) => {
    // 对响应错误做点什么
    // 例如：处理 HTTP 状态码错误
    if (error.response) {
      const { status, data } = error.response;
      const errorMessage = (data as any)?.message || `HTTP Error: ${status}`;
      console.error(`[HTTP Error] Status: ${status}, Message: ${errorMessage}`);

      // 可以根据状态码做统一处理，如 404, 500 等
      // ...
    } else if (error.request) {
      // 请求已发出，但没有收到响应
      console.error('Network Error: No response received.', error.request);
    } else {
      // 在设置请求时触发了错误
      console.error('Request Setup Error:', error.message);
    }

    // 统一返回一个用户友好的错误信息
    return Promise.reject(new Error('网络或服务器异常，请稍后再试'));
  }
);

export default instance;

