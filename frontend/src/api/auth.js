import { http } from './request'

// 认证模块接口（路径与原站 1:1，见 docs/02-API接口文档.md）
export const login = form => http('login', form, 'post')
export const phoneCode = form => http('phone-code', form, 'post')
export const register = form => http('reg', form, 'post')
export const userInfo = () => http('userInfo')
