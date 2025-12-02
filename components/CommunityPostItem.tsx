import React from 'react';
import { ThumbsUp, MessageCircle } from 'lucide-react';
import { CommunityPost } from '../types';

interface CommunityPostItemProps {
  post: CommunityPost;
}

const CommunityPostItem: React.FC<CommunityPostItemProps> = ({ post }) => {
  return (
    <div className="flex justify-between items-start py-5 border-b border-gray-100 last:border-0">
      {/* Text Content */}
      <div className="flex-1 pr-4">
        {/* Category Tag (Optional: Hidden in list view to match reference) */}
        {/* <div className="mb-2">
          <span className="bg-gray-100 text-gray-600 text-[11px] font-medium px-2 py-1 rounded-md">
            {post.category}
          </span>
        </div> */}
        
        {/* Title & Desc */}
        <h3 className="text-[15px] font-bold text-gray-900 mb-1 leading-snug line-clamp-2">
          {post.title}
        </h3>
        <p className="text-xs text-gray-500 mb-3 line-clamp-2">
          {post.description}
        </p>

        {/* Metadata & Stats */}
        <div className="flex items-center justify-between mt-auto">
           <div className="flex items-center text-[11px] text-gray-400 space-x-1">
             <span className="text-primary font-medium">{post.author}</span>
             <span>·</span>
             <span>{post.date}</span>
             <span>·</span>
             <span>조회 {post.views}</span>
           </div>
        </div>
        
        <div className="flex items-center space-x-3 mt-2">
             <div className="flex items-center space-x-1 text-primary">
                <ThumbsUp size={12} fill="#FF5A8E" />
                <span className="text-xs font-medium text-primary">{post.likes}</span>
             </div>
             <div className="flex items-center space-x-1 text-gray-400">
                <MessageCircle size={12} />
                <span className="text-xs font-medium">{post.comments}</span>
             </div>
        </div>
      </div>

      {/* Image */}
      {post.imageUrl && (
        <div className="relative w-[80px] h-[80px] flex-shrink-0 rounded-lg overflow-hidden bg-gray-200 mt-1">
          <img 
            src={post.imageUrl} 
            alt={post.title} 
            className="w-full h-full object-cover"
          />
          {/* Play Icon Overlay */}
          {post.isVideo && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/10">
               <div className="w-6 h-6 rounded-full bg-black/50 flex items-center justify-center backdrop-blur-sm">
                  <div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[6px] border-l-white border-b-[4px] border-b-transparent ml-0.5"></div>
               </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CommunityPostItem;