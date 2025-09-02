export interface Trend {
  id: string;
  title: string;
  description: string;
  country: string; // Changed from union type to string to support 'Global' and other countries
  category: string; // Changed from union type to string to support all categories
  source: string;
  trendingScore?: number; // Made optional since API doesn't always provide this
  createdAt: Date;
  updatedAt: Date;
  isCompleted?: boolean; // Made optional for backward compatibility
  completedAt?: Date;
  tags: string[];
  url?: string; // Added for API data
  imageUrl?: string; // Added for API data
}

export interface Event {
  id: string;
  title: string;
  description: string;
  country: string; // Changed from union type to string to support 'Global'
  type: string; // Changed from union type to string to support all types
  startDate: Date;
  endDate: Date;
  location?: string;
  isCompleted?: boolean; // Made optional for backward compatibility
  completedAt?: Date;
  tags: string[];
  source?: string; // Added for API data
  url?: string; // Added for API data
  imageUrl?: string; // Added for API data
}

export interface DesignPrompt {
  id: string;
  productType: 't-shirt' | 'poster' | 'pillow' | 'mug' | 'hat' | 'sticker' | 'magnet' | 'phone-case' | 'tote-bag' | 'notebook' | 'keychain' | 'wall-art' | 'calendar' | 'bookmark' | 'coaster';
  prompt: string;
  sourceTrendId?: string;
  sourceEventId?: string;
  createdAt: Date;
  isUsed: boolean;
  usedAt?: Date;
}

export interface CompletionStats {
  totalTrends: number;
  completedTrends: number;
  totalEvents: number;
  completedEvents: number;
  completionRate: number;
  lastUpdated: Date;
}

export interface FilterOptions {
  country?: string;
  category?: string;
  status?: 'active' | 'completed' | 'all';
  dateRange?: {
    start: Date;
    end: Date;
  };
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  timestamp: Date;
}
