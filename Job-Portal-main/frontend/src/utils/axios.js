// import axios from 'axios';

// const API = axios.create({
//   baseURL: 'http://localhost:5000/api/v1',
//   withCredentials: true
// });

// export default API;

import axios from 'axios';

const API = axios.create({
  baseURL: process.env.NODE_ENV === 'production'
    ? 'https://your-vercel-url.vercel.app/api/v1'
    : 'http://localhost:5000/api/v1',
  withCredentials: true,
});

API.interceptors.request.use((c) => {
  const t = localStorage.getItem('token');
  if (t) c.headers.Authorization = 'Bearer ' + t;
  return c;
});

export default API;