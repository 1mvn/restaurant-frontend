const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

async function request(endpoint: string, options: RequestInit = {}) {
  const res = await fetch(`${API_URL}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}

function authHeader(token: string): HeadersInit {
  return { Authorization: `Bearer ${token}` };
}

export const saveToken = (t: string) => localStorage.setItem('access_token', t);
export const getToken = () => localStorage.getItem('access_token');
export const removeToken = () => localStorage.removeItem('access_token');

export const signIn = (username: string, password: string) =>
  request('/auth/sign-in', { method: 'POST', body: JSON.stringify({ username, password }) });

export const signUp = (data: any) =>
  request('/auth/sign-up', { method: 'POST', body: JSON.stringify(data) });

export const getMe = (token: string) =>
  request('/auth/me', { headers: authHeader(token) });

export const getCategories = () => request('/categories');
export const getCategoryById = (id: string) => request(`/categories/${id}`);

export const getProducts = (categoryId?: string) =>
  request(`/products${categoryId ? `?categoryId=${categoryId}` : ''}`);
export const getPopularProducts = () => request('/products/popular');
export const getProductById = (id: string) => request(`/products/${id}`);

export const getCart = (token: string) =>
  request('/cart', { headers: authHeader(token) });

export const addToCart = (token: string, productId: string, quantity = 1) =>
  request('/cart/add', {
    method: 'POST',
    headers: authHeader(token),
    body: JSON.stringify({ productId, quantity }),
  });

export const updateCartItem = (token: string, itemId: string, quantity: number) =>
  request(`/cart/${itemId}`, {
    method: 'PATCH',
    headers: authHeader(token),
    body: JSON.stringify({ quantity }),
  });

export const removeCartItem = (token: string, itemId: string) =>
  request(`/cart/${itemId}`, { method: 'DELETE', headers: authHeader(token) });

export const clearCart = (token: string) =>
  request('/cart', { method: 'DELETE', headers: authHeader(token) });

export const createOrder = (data: any, token?: string) =>
  request('/orders', {
    method: 'POST',
    headers: token ? authHeader(token) : {},
    body: JSON.stringify(data),
  });

export const getMyOrders = (token: string) => request('/orders/my', { headers: authHeader(token) });
export const getOrderById = (id: string, token: string) => request(`/orders/${id}`, { headers: authHeader(token) });
export const cancelOrder = (id: string, token: string) =>
  request(`/orders/${id}/cancel`, { method: 'PATCH', headers: authHeader(token) });

export const createReservation = (data: any) =>
  request('/reservations', { method: 'POST', body: JSON.stringify(data) });

export const getMyReservations = (token: string) =>
  request('/reservations/my', { headers: authHeader(token) });

export const getReviews = () => request('/reviews');
export const createReview = (data: any) =>
  request('/reviews', { method: 'POST', body: JSON.stringify(data) });

export const getTables = () => request('/tables');
export const getFreeTables = () => request('/tables/free');
export const getTableById = (id: string) => request(`/tables/${id}`);

export const getGalleries = (category?: string) =>
  request(`/galleries${category ? `?category=${category}` : ''}`);

export const getNews = () => request('/news');
export const getNewsBySlug = (slug: string) => request(`/news/slug/${slug}`);
export const getNewsById = (id: string) => request(`/news/${id}`);

export const sendContact = (data: any) =>
  request('/contact', { method: 'POST', body: JSON.stringify(data) });
