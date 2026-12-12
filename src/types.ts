export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  isActive?: boolean;
}

export interface ColorItem {
  _id: string;
  name: string;
  hexCode: string;
  rgbCode: string;
  category: string;
  finishTypes: string[];
  isActive: boolean;
}

export interface PatternItem {
  _id: string;
  name: string;
  description?: string;
  category?: string;
  imageUrl?: string;
  isActive: boolean;
}

export interface WallSelection {
  id: string;
  wallName: string;
  points: { x: number; y: number }[];
  color?: ColorItem;
  finish?: string; // 'matte' | 'glossy' | 'satin'
  opacity?: number;
  brightness?: number;
  patternId?: string;
}

export interface FinishSettings {
  finish: 'matte' | 'glossy' | 'satin';
  opacity: number;
  brightness: number;
  intensity: number;
}

export interface Project {
  _id: string;
  userId: string | User;
  projectName: string;
  originalImage: string;
  finalImage?: string;
  wallSelections: WallSelection[];
  appliedColors: ColorItem[];
  finishSettings: FinishSettings;
  patterns: PatternItem[];
  createdAt: string;
  updatedAt: string;
}

export interface AdminStats {
  totalUsers: number;
  totalProjects: number;
  totalColors: number;
  recentProjects: Project[];
}
