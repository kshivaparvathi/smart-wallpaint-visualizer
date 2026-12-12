import { User, ColorItem, Project, PatternItem } from '../types';

const API_BASE = '/api';

export const getAuthToken = () => localStorage.getItem('wall_paint_token');
export const setAuthToken = (token: string) => localStorage.setItem('wall_paint_token', token);
export const removeAuthToken = () => localStorage.removeItem('wall_paint_token');

export const getCurrentUser = (): User | null => {
  const userStr = localStorage.getItem('wall_paint_user');
  return userStr ? JSON.parse(userStr) : null;
};

export const setCurrentUser = (user: User | null) => {
  if (user) {
    localStorage.setItem('wall_paint_user', JSON.stringify(user));
  } else {
    localStorage.removeItem('wall_paint_user');
  }
};

// Generic request helper with mock fallback
async function request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const token = getAuthToken();
  const headers: Record<string, string> = {
    ...(options.headers || {})
  };

  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    method: options.method || 'GET',
    headers,
    body: options.body instanceof FormData ? options.body : (options.body ? JSON.stringify(options.body) : undefined)
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'API request failed');
  }
  return data as T;
}

interface RequestOptions {
  method?: string;
  headers?: Record<string, string>;
  body?: any;
}

// Default fallback mock colors if API fails
export const DEFAULT_COLORS: ColorItem[] = [
  { _id: 'c1', name: 'Pure Alabaster', hexCode: '#F4F4F0', rgbCode: '244, 244, 240', category: 'White', finishTypes: ['matte', 'satin'], isActive: true },
  { _id: 'c2', name: 'Warm Cashmere', hexCode: '#EADBC8', rgbCode: '234, 219, 200', category: 'Cream', finishTypes: ['matte', 'glossy'], isActive: true },
  { _id: 'c3', name: 'Desert Sand', hexCode: '#D6C0B3', rgbCode: '214, 192, 179', category: 'Beige', finishTypes: ['matte', 'satin'], isActive: true },
  { _id: 'c4', name: 'Coastal Horizon', hexCode: '#A0C4DF', rgbCode: '160, 196, 223', category: 'Blue', finishTypes: ['matte', 'glossy'], isActive: true },
  { _id: 'c5', name: 'Sage Sanctuary', hexCode: '#84A98C', rgbCode: '132, 169, 140', category: 'Green', finishTypes: ['matte', 'satin'], isActive: true },
  { _id: 'c6', name: 'Forest Canopy', hexCode: '#354F52', rgbCode: '53, 79, 82', category: 'Green', finishTypes: ['matte', 'glossy'], isActive: true },
  { _id: 'c7', name: 'Sunlit Amber', hexCode: '#F4A261', rgbCode: '244, 162, 97', category: 'Yellow', finishTypes: ['matte', 'satin'], isActive: true },
  { _id: 'c8', name: 'Blush Petal', hexCode: '#F6BDC0', rgbCode: '246, 189, 192', category: 'Pink', finishTypes: ['matte', 'satin'], isActive: true },
  { _id: 'c9', name: 'Urban Pewter', hexCode: '#6C757D', rgbCode: '108, 117, 125', category: 'Grey', finishTypes: ['matte', 'glossy'], isActive: true },
  { _id: 'c10', name: 'Terracotta Clay', hexCode: '#E76F51', rgbCode: '231, 111, 81', category: 'Red', finishTypes: ['matte', 'satin'], isActive: true },
  { _id: 'c11', name: 'Royal Amethyst', hexCode: '#5C4033', rgbCode: '92, 64, 51', category: 'Brown', finishTypes: ['matte', 'glossy'], isActive: true },
  { _id: 'c12', name: 'Lavender Mist', hexCode: '#D8B4FE', rgbCode: '216, 180, 254', category: 'Purple', finishTypes: ['matte', 'satin'], isActive: true }
];

export const DEFAULT_PATTERNS: PatternItem[] = [
  { _id: 'p1', name: 'Modern Geometric Stripe', description: 'Clean contemporary vertical lines', category: 'Geometric', imageUrl: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=600', isActive: true },
  { _id: 'p2', name: 'Botanical Leaf Print', description: 'Subtle tropical botanical texture', category: 'Nature', imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600', isActive: true },
  { _id: 'p3', name: 'Classic Brick Veneer', description: 'Rustic exposed brick pattern', category: 'Industrial', imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600', isActive: true }
];

export const api = {
  auth: {
    register: (data: any) => request<any>('/auth/register', { method: 'POST', body: data }),
    login: (data: any) => request<any>('/auth/login', { method: 'POST', body: data }),
    me: () => request<User>('/auth/me')
  },
  projects: {
    list: () => request<Project[]>('/projects'),
    create: (data: any) => request<Project>('/projects', { method: 'POST', body: data }),
    get: (id: string) => request<Project>(`/projects/${id}`),
    update: (id: string, data: any) => request<Project>(`/projects/${id}`, { method: 'PUT', body: data }),
    delete: (id: string) => request<any>(`/projects/${id}`, { method: 'DELETE' })
  },
  colors: {
    list: async (): Promise<ColorItem[]> => {
      try {
        return await request<ColorItem[]>('/colors');
      } catch {
        return DEFAULT_COLORS;
      }
    },
    create: (data: any) => request<ColorItem>('/colors', { method: 'POST', body: data }),
    update: (id: string, data: any) => request<ColorItem>(`/colors/${id}`, { method: 'PUT', body: data }),
    delete: (id: string) => request<any>(`/colors/${id}`, { method: 'DELETE' })
  },
  patterns: {
    list: async (): Promise<PatternItem[]> => {
      try {
        return await request<PatternItem[]>('/patterns');
      } catch {
        return DEFAULT_PATTERNS;
      }
    },
    create: (data: any) => request<PatternItem>('/patterns', { method: 'POST', body: data })
  },
  favorites: {
    get: () => request<any>('/favorites'),
    add: (data: any) => request<any>('/favorites', { method: 'POST', body: data }),
    remove: (data: any) => request<any>('/favorites', { method: 'DELETE', body: data })
  },
  admin: {
    dashboard: () => request<any>('/admin/dashboard'),
    users: () => request<any>('/admin/users')
  },
  uploads: {
    room: async (file: File): Promise<{ imageUrl: string }> => {
      const formData = new FormData();
      formData.append('image', file);
      try {
        return await request<{ imageUrl: string }>('/uploads/room', { method: 'POST', body: formData });
      } catch {
        // Fallback to local DataURL if server upload fails
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (e) => resolve({ imageUrl: e.target?.result as string });
          reader.readAsDataURL(file);
        });
      }
    }
  }
};
