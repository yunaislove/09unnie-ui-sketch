import React, { useState } from 'react';
import { Product, ProductReviewItem } from '../types';
import { ChevronRight, X, Send, User } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Use local state to manage reviews so newly added ones appear immediately
  const [reviews, setReviews] = useState<ProductReviewItem[]>(product.reviews || []);
  const [newReviewText, setNewReviewText] = useState('');

  const handleAddReview = () => {
    if (!newReviewText.trim()) return;
    
    const newReview: ProductReviewItem = {
      id: Date.now().toString(),
      userName: '나', // Default name for the current user
      content: newReviewText.trim()
    };
    
    // Add new review to the top of the list
    setReviews([newReview, ...reviews]);
    setNewReviewText('');
  };

  return (
    <>
      <div className="mb-8 w-full bg-white p-3 rounded-2xl sm:bg-transparent sm:p-0 sm:rounded-none flex flex-col">
        {/* Main Product Info Row */}
        <div className="flex items-start w-full">
          {/* Image Section */}
          <div className="relative w-[110px] h-[110px] flex-shrink-0 rounded-xl overflow-hidden bg-gray-200">
            <img 
              src={product.imageUrl} 
              alt={product.title} 
              className="w-full h-full object-cover"
            />
            {!product.isAvailable && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <span className="text-white text-xs font-bold">마감</span>
              </div>
            )}
          </div>

          {/* Content Section */}
          <div className="ml-4 flex-1 flex flex-col justify-between min-h-[110px]">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <span className="bg-black text-white text-[10px] px-2 py-0.5 rounded-full font-medium">
                  {product.categoryTag}
                </span>
                {product.endDate && (
                  <span className="border border-primary text-primary text-[10px] px-2 py-0.5 rounded-full font-medium">
                    {product.endDate}~
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-500 mb-0.5">{product.sellerName}</p>
              <h3 className="text-sm sm:text-base font-bold text-gray-900 leading-snug line-clamp-2 mb-2">
                {product.title}
              </h3>
            </div>

            <div className="flex items-end justify-between">
              <div>
                <div className="flex items-baseline space-x-1.5">
                  <span className="text-primary font-bold text-lg sm:text-xl">{product.discountRate}%</span>
                  <span className="text-gray-300 text-xs line-through decoration-gray-300">
                    {product.originalPrice.toLocaleString()}원
                  </span>
                </div>
                <div className="text-lg sm:text-xl font-bold text-gray-900">
                  {product.salePrice.toLocaleString()}원
                </div>
              </div>

              {/* Action Button */}
              <button 
                className={`
                  w-[50px] h-[50px] rounded-full flex flex-col items-center justify-center shadow-lg transform active:scale-95 transition-transform
                  ${product.isAvailable ? 'bg-primary text-white' : 'bg-gray-300 text-gray-500'}
                `}
              >
                <span className="text-[10px] font-bold leading-none mb-0.5">알림</span>
                <span className="text-[10px] font-bold leading-none">받기</span>
              </button>
            </div>
          </div>
        </div>

        {/* Review Preview Section - Uses local reviews state */}
        {reviews.length > 0 ? (
          <div className="mt-3 bg-gray-50 rounded-lg py-2.5 px-3 flex justify-between items-center cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => setIsModalOpen(true)}>
             <div className="flex items-center overflow-hidden flex-1 mr-2">
                <span className="text-[11px] font-bold text-gray-700 bg-white border border-gray-200 px-1.5 py-0.5 rounded whitespace-nowrap mr-2">후기</span>
                <div className="flex items-center truncate text-[11px]">
                   <span className="font-bold text-gray-900 mr-2">{reviews[0].userName}</span>
                   <span className="text-gray-600 truncate">{reviews[0].content}</span>
                </div>
             </div>
             <div className="flex items-center space-x-0.5 text-gray-400">
                <span className="text-[10px] font-medium whitespace-nowrap">전체보기</span>
                <ChevronRight size={12} />
             </div>
          </div>
        ) : (
           <div className="mt-3 bg-gray-50 rounded-lg py-2.5 px-3 flex justify-center items-center cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => setIsModalOpen(true)}>
              <span className="text-[11px] text-gray-500 font-medium">첫 번째 후기를 남겨보세요! ✍️</span>
           </div>
        )}
      </div>

      {/* Review Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="bg-white w-full max-w-[340px] rounded-2xl overflow-hidden relative z-10 shadow-2xl animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[80vh]">
             
             {/* Modal Header */}
             <div className="flex justify-between items-center px-5 py-4 border-b border-gray-100 flex-shrink-0">
                <h3 className="font-bold text-gray-900 text-base">상품 한줄 리뷰</h3>
                <button 
                  onClick={() => setIsModalOpen(false)} 
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  <X size={18} className="text-gray-600" />
                </button>
             </div>

             {/* Modal List */}
             <div className="p-5 overflow-y-auto no-scrollbar bg-gray-50/50 flex-1">
                <ul className="space-y-3">
                   {reviews.length > 0 ? reviews.map((review, idx) => (
                     <li key={idx} className="bg-white p-3.5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center space-x-2 mb-1.5">
                           <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200">
                               <User size={10} className="text-gray-400"/>
                           </div>
                           <span className="text-xs font-bold text-gray-900">{review.userName}</span>
                        </div>
                        <p className="text-[13px] text-gray-700 leading-relaxed pl-7 break-keep">
                           {review.content}
                        </p>
                     </li>
                   )) : (
                     <li className="text-center text-gray-400 text-xs py-10">
                        아직 작성된 리뷰가 없습니다.<br/>첫 리뷰의 주인공이 되어보세요!
                     </li>
                   )}
                </ul>
             </div>
             
             {/* Modal Footer (Input Form) */}
             <div className="p-3 bg-white border-t border-gray-100 flex-shrink-0">
                <div className="flex items-center space-x-2">
                   <input 
                      type="text"
                      value={newReviewText}
                      onChange={(e) => setNewReviewText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                          handleAddReview();
                        }
                      }}
                      placeholder="리뷰를 입력해주세요..."
                      className="flex-1 bg-gray-100 text-gray-800 text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-gray-400"
                   />
                   <button 
                      onClick={handleAddReview}
                      disabled={!newReviewText.trim()}
                      className="bg-primary disabled:bg-gray-300 text-white p-3 rounded-xl transition-colors active:scale-95"
                   >
                      <Send size={18} fill="white" />
                   </button>
                </div>
             </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCard;