// Dashboard Page Types
export interface DashboardStats {
  totalGenerations: number;
  creditsRemaining: number;
  storageUsed: number;
  apiCalls: number;
}

export interface RecentGeneration {
  id: string;
  type: 'image' | 'video';
  prompt: string;
  thumbnail: string;
  createdAt: Date;
  status: 'completed' | 'processing' | 'failed';
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    borderColor?: string;
    backgroundColor?: string;
  }[];
}

// User Profile Types
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  plan: 'free' | 'pro' | 'enterprise';
  credits: number;
  joinedAt: Date;
}

// Generation Types
export interface GenerationRequest {
  prompt: string;
  type: 'image' | 'video';
  style?: string;
  aspectRatio?: string;
  quality?: 'standard' | 'hd' | '4k';
}

// Library Item Types
export interface LibraryItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  thumbnail: string;
  prompt: string;
  createdAt: Date;
  settings: Record<string, unknown>;
  favorite: boolean;
  tags: string[];
}
