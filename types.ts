export interface Review {
  id: string;
  category: string;
  title: string;
  content: string;
  imageUrl: string;
  likes: number;
  comments: number;
  timeAgo: string;
}

export interface ProductReviewItem {
  id: string;
  userName: string;
  content: string;
}

export interface Product {
  id: string;
  imageUrl: string;
  categoryTag: string;
  sellerName: string;
  title: string;
  discountRate: number;
  originalPrice: number;
  salePrice: number;
  endDate?: string;
  isAvailable: boolean;
  reviews: ProductReviewItem[];
}

export interface CommunityPost {
  id: string;
  category: string; // e.g., '동기부여', '자기관리'
  title: string;
  description: string;
  author: string;
  date: string;
  views: number;
  likes: number;
  comments: number;
  imageUrl?: string;
  isVideo?: boolean;
}

export interface ShortFormContent {
  id: string;
  thumbnailUrl: string;
  author: string;
  description: string;
  tags: string[];
  likes: string; // e.g., "1.2k"
  comments: string; // e.g., "342"
  musicTitle?: string;
}