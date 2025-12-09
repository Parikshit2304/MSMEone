export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
    verifyOtp: '/auth/verify-otp'
  },
  user: {
    me: '/user/me',
    dashboard: '/user/dashboard'
  },
  registration: {
    save: '/registration/save',
    submit: '/registration/msme',
    status: (id: string) => `/registration/${id}/status`,
    get: (id: string) => `/registration/${id}`,
    draft: '/registration/draft/current'
  },
  schemes: {
    eligible: '/schemes/eligible',
    all: '/schemes/all'
  },
  ubic: {
    generate: '/ubic/generate',
    verify: (number: string) => `/ubic/verify/${number}`,
    download: (id: string, format: string) => `/ubic/download/${id}/${format}`
  },
  chat: {
    query: '/chat/query',
    history: (sessionId: string) => `/chat/history/${sessionId}`
  },
  upload: {
    document: '/upload',
    get: (fileId: string) => `/upload/${fileId}`,
    list: '/upload/user/list'
  }
};