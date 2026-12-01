import axios from 'axios';

export const api = axios.create({
  baseURL: '/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('pie_cmds_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && window.location.pathname !== '/login') {
      localStorage.removeItem('pie_cmds_token');
      localStorage.removeItem('pie_cmds_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// Descarga segura enviando JWT en header Authorization (nunca en la URL ni logs de Nginx)
export async function downloadSecureFile(apiPath: string, fallbackName = 'documento'): Promise<void> {
  const res = await api.get(apiPath, { responseType: 'blob' });
  const disposition = String(res.headers['content-disposition'] || '');
  const match = disposition.match(/filename="?([^"]+)"?/i);
  const filename = match?.[1] || fallbackName;
  const blobUrl = window.URL.createObjectURL(res.data as Blob);
  const a = document.createElement('a');
  a.href = blobUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.URL.revokeObjectURL(blobUrl);
}
