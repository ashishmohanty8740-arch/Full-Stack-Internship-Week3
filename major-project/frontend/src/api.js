import axios from 'axios';
export const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'http://localhost:5002/api',timeout:15002});
export const authConfig=token=>({headers:{Authorization:`Bearer ${token}`}});
export const errorMessage=e=>e.response?.data?.message||'Cannot reach the server. Check your backend connection.';
