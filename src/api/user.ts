import request from '@/utils/request'
import type { UserInfo } from '@/services/user'

// 登录
export function login(username: string, password: string): Promise<UserInfo> {
  return request({
    method: 'POST',
    url: '/api/oauth/anyTenant/login',
    data: {
      username,
      password,
    },
  })
}
export function getUser(): Promise<UserInfo> {
  return request({
    method: 'GET',
    url: '/api/oauth/anyone/getUserInfoById',
  })
}