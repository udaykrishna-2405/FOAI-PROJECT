export interface DashboardStats {
  activeUsers: number;
  totalPosts: number;
  engagementRate: number;
  scheduled: number;
}

export interface BrandVoiceAnalysis {
  tone: string;
  style: string;
  confidence: number;
  suggestions: string[];
}

export interface ContentVariant {
  title: string;
  content: string;
  score: number;
}

export interface PlannerTopic {
  day: string;
  topic: string;
  platform: string;
  contentType: string;
}

export interface TrendTopic {
  topic: string;
  relevance: number;
  summary: string;
}

export interface AnalyticsInsight {
    title: string;
    description: string;
    metric: string;
    change: string;
}

export interface AnalysisPrediction {
    score: number;
    optimizations: string[];
}

export interface RepurposedContent {
    platform: 'X Post' | 'LinkedIn Update' | 'Email Snippet' | 'Video Outline';
    content: string;
}
