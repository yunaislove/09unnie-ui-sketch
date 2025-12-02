import React from 'react';
import { Heart, MessageCircle, Share2, Music2, Plus } from 'lucide-react';
import { DISCOVERY_CONTENT } from '../constants';

const DiscoveryView: React.FC = () => {
  return (
    <div className="flex-1 h-0 overflow-y-auto snap-y snap-mandatory bg-black">
      {DISCOVERY_CONTENT.map((item) => (
        <div 
          key={item.id} 
          className="relative w-full h-full snap-start flex items-center justify-center bg-gray-900"
        >
          {/* Background Image (Simulating Video) */}
          <img 
            src={item.thumbnailUrl} 
            alt={item.description}
            className="absolute inset-0 w-full h-full object-cover opacity-90"
          />
          
          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80" />

          {/* Right Sidebar Actions */}
          <div className="absolute right-3 bottom-24 flex flex-col items-center space-y-6 z-20">
            {/* Author Avatar with Plus */}
            <div className="relative mb-2">
              <div className="w-10 h-10 rounded-full border border-white overflow-hidden">
                <img 
                   src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${item.author}`} 
                   alt="avatar" 
                   className="w-full h-full bg-white"
                />
              </div>
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-primary text-white rounded-full p-0.5">
                <Plus size={12} strokeWidth={4} />
              </div>
            </div>

            {/* Like */}
            <div className="flex flex-col items-center space-y-1">
              <Heart size={30} color="white" strokeWidth={1.5} className="drop-shadow-lg active:scale-90 transition-transform" />
              <span className="text-white text-xs font-medium drop-shadow-md">{item.likes}</span>
            </div>

            {/* Comment */}
            <div className="flex flex-col items-center space-y-1">
              <MessageCircle size={30} color="white" strokeWidth={1.5} className="drop-shadow-lg" />
              <span className="text-white text-xs font-medium drop-shadow-md">{item.comments}</span>
            </div>

            {/* Share */}
            <div className="flex flex-col items-center space-y-1">
              <Share2 size={30} color="white" strokeWidth={1.5} className="drop-shadow-lg" />
              <span className="text-white text-xs font-medium drop-shadow-md">공유</span>
            </div>

             {/* Rotating Music Disc */}
             <div className="mt-4 animate-spin-slow">
                 <div className="w-10 h-10 rounded-full bg-gray-800 border-4 border-gray-700 flex items-center justify-center overflow-hidden">
                    <img 
                       src={item.thumbnailUrl} 
                       alt="disc" 
                       className="w-full h-full object-cover opacity-70"
                    />
                 </div>
             </div>
          </div>

          {/* Bottom Info Area */}
          <div className="absolute bottom-6 left-0 right-0 px-4 pb-4 z-10 pr-16 text-white text-left">
            <div className="flex items-center space-x-2 mb-3">
              <h3 className="font-bold text-base">@{item.author}</h3>
              <span className="bg-white/20 px-2 py-0.5 rounded text-[10px] font-medium backdrop-blur-sm">팔로우</span>
            </div>
            
            <p className="text-sm mb-2 leading-snug line-clamp-2">
              {item.description}
            </p>
            
            <div className="flex flex-wrap gap-1 mb-3">
              {item.tags.map((tag, idx) => (
                <span key={idx} className="text-sm font-bold opacity-90">#{tag}</span>
              ))}
            </div>

            {/* Music Ticker */}
            <div className="flex items-center space-x-2 opacity-90">
              <Music2 size={14} />
              <div className="overflow-hidden w-40">
                <p className="text-xs truncate">{item.musicTitle}</p>
              </div>
            </div>
          </div>
          
        </div>
      ))}
    </div>
  );
};

export default DiscoveryView;