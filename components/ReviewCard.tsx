import React from 'react';
import { Heart, MessageCircle } from 'lucide-react';
import { Review } from '../types';

interface ReviewCardProps {
  review: Review;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  return (
    <div className="min-w-[260px] max-w-[260px] bg-white rounded-2xl p-4 mr-3 shadow-sm border border-gray-100 flex flex-col justify-between h-[180px]">
      <div className="flex justify-between items-start">
        <div className="flex-1 pr-2">
          <span className="inline-block bg-pink-100 text-primary text-[10px] font-bold px-2 py-1 rounded-md mb-2">
            {review.category}
          </span>
          <h3 className="font-bold text-gray-900 text-sm mb-1 truncate">{review.title}</h3>
          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
            {review.content}
          </p>
        </div>
        <div className="w-[60px] h-[60px] flex-shrink-0 rounded-lg overflow-hidden bg-gray-200">
           <img src={review.imageUrl} alt="review thumbnail" className="w-full h-full object-cover" />
        </div>
      </div>

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
        <div className="flex items-center space-x-3 text-gray-400">
          <div className="flex items-center space-x-1">
            <Heart size={14} />
            <span className="text-xs">{review.likes}</span>
          </div>
          <div className="flex items-center space-x-1">
            <MessageCircle size={14} />
            <span className="text-xs">{review.comments}</span>
          </div>
        </div>
        <span className="text-xs text-gray-400">{review.timeAgo}</span>
      </div>
    </div>
  );
};

export default ReviewCard;