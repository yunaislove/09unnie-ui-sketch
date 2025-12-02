import React from 'react';
import { Pencil } from 'lucide-react';
import { COMMUNITY_POSTS } from '../constants';
import CommunityPostItem from './CommunityPostItem';

const CATEGORIES = ['전체', '공구후기', '자기관리', '동기부여', '다이어트'];

interface CommunityViewProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const CommunityView: React.FC<CommunityViewProps> = ({ selectedCategory, onSelectCategory }) => {
  
  const filteredPosts = selectedCategory === '전체' 
    ? COMMUNITY_POSTS 
    : COMMUNITY_POSTS.filter(post => post.category === selectedCategory);

  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md pt-12 px-5 pb-2">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">게시판</h1>
        
        {/* Category Filter */}
        <div className="flex overflow-x-auto space-x-2 pb-2 no-scrollbar">
          {CATEGORIES.map((category) => (
            <button 
              key={category}
              onClick={() => onSelectCategory(category)}
              className={`
                whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors
                ${selectedCategory === category 
                  ? 'bg-primary text-white shadow-md shadow-pink-200 border border-primary' 
                  : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'}
              `}
            >
              {category}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-5 pb-24 no-scrollbar">
        <div className="divide-y divide-gray-100">
          {filteredPosts.length > 0 ? (
            filteredPosts.map(post => (
              <CommunityPostItem key={post.id} post={post} />
            ))
          ) : (
            <div className="py-20 text-center text-gray-400 text-sm">
              작성된 글이 없습니다.
            </div>
          )}
        </div>
      </main>

      {/* Floating Write Button */}
      <button className="absolute bottom-24 right-5 bg-primary text-white px-5 py-3 rounded-full shadow-lg shadow-pink-300 flex items-center space-x-2 active:scale-95 transition-transform z-50">
        <Pencil size={18} />
        <span className="font-bold text-sm">+ 글쓰기</span>
      </button>
    </>
  );
};

export default CommunityView;