import React, { useState } from 'react';
import { Bell, Search } from 'lucide-react';
import { PRODUCTS, REVIEWS } from '../constants';
import ReviewCard from './ReviewCard';
import ProductCard from './ProductCard';

interface HomeViewProps {
  onNavigateToCommunity: () => void;
}

const PRODUCT_CATEGORIES = ['전체', '다이어트 보조제', '대체식/쉐이크', '뷰티', '기타'];

const HomeView: React.FC<HomeViewProps> = ({ onNavigateToCommunity }) => {
  const [showActiveOnly, setShowActiveOnly] = useState(false);
  const [selectedProductCategory, setSelectedProductCategory] = useState('전체');

  const filteredProducts = PRODUCTS.filter(p => {
    // Filter by Active status
    if (showActiveOnly && !p.isAvailable) return false;
    
    // Simple Category Filtering Logic
    if (selectedProductCategory === '전체') return true;
    if (selectedProductCategory === '뷰티' && (p.categoryTag === '뷰티' || p.categoryTag === '헤어케어' || p.categoryTag === '이너뷰티')) return true;
    if (selectedProductCategory === '대체식/쉐이크' && p.categoryTag === '대체식/쉐이크') return true;
    if (selectedProductCategory === '다이어트 보조제' && p.categoryTag === '다이어트 보조제') return true;
    if (selectedProductCategory === p.categoryTag) return true;

    return false;
  });

  const displayProducts = selectedProductCategory === '전체' ? 
    (showActiveOnly ? PRODUCTS.filter(p => p.isAvailable) : PRODUCTS) : 
    (showActiveOnly ? PRODUCTS.filter(p => p.isAvailable) : PRODUCTS); 

  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md pt-12 pb-4 px-5">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">공구 모아보기</h1>
          <div className="flex space-x-4 text-gray-600">
            <Search size={24} strokeWidth={2} />
            <Bell size={24} strokeWidth={2} />
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pb-24 no-scrollbar">
        
        {/* Section 1: Community Reviews Carousel */}
        <section className="mt-4 mb-8">
          <div className="px-5 mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-800 flex items-center">
              <span className="mr-2">🔥</span> 실시간 후기
            </h2>
            <button 
                onClick={onNavigateToCommunity}
                className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
            >
                더보기
            </button>
          </div>
          
          <div className="flex overflow-x-auto px-5 pb-4 space-x-1 no-scrollbar scroll-smooth">
            {REVIEWS.map(review => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </section>

        {/* Section 2: Product List */}
        <section className="px-5">
           <div className="mb-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold text-gray-800">
                추천 공구
              </h2>
              
              {/* iOS Style Toggle moved here */}
              <div className="flex items-center space-x-2">
                <div 
                  className={`w-11 h-6 rounded-full p-1 cursor-pointer transition-colors duration-300 ease-in-out ${showActiveOnly ? 'bg-primary' : 'bg-gray-200'}`}
                  onClick={() => setShowActiveOnly(!showActiveOnly)}
                >
                  <div 
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ease-in-out ${showActiveOnly ? 'translate-x-5' : 'translate-x-0'}`}
                  />
                </div>
                <span className="text-xs text-gray-600 font-medium">판매중만 보기</span>
              </div>
            </div>

            {/* NEW: Category Chips */}
            <div className="flex overflow-x-auto space-x-2 pb-1 no-scrollbar">
              {PRODUCT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedProductCategory(cat)}
                  className={`
                    whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-bold transition-colors border
                    ${selectedProductCategory === cat 
                      ? 'bg-primary text-white border-primary shadow-sm shadow-pink-100' 
                      : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'}
                  `}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col mt-4">
            {displayProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
            {displayProducts.length === 0 && (
               <div className="py-10 text-center text-gray-400">
                  판매중인 상품이 없습니다.
               </div>
            )}
          </div>
        </section>

        {/* Banner / Divider */}
        <div className="mx-5 my-4 bg-gray-100 rounded-xl p-6 text-center">
           <p className="text-sm text-gray-500">원하는 공구가 없으신가요?</p>
           <button className="mt-2 text-primary font-bold text-sm bg-white px-4 py-2 rounded-lg shadow-sm">
              공구 요청하기
           </button>
        </div>

      </main>
    </>
  );
};

export default HomeView;