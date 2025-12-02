import React, { useState } from 'react';
import { Home, Compass, User, Users } from 'lucide-react';
import HomeView from './components/HomeView';
import CommunityView from './components/CommunityView';
import DiscoveryView from './components/DiscoveryView';

type Tab = 'home' | 'discovery' | 'community' | 'my';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [communityCategory, setCommunityCategory] = useState<string>('전체');

  const handleNavigateToCommunityReviews = () => {
    setCommunityCategory('공구후기');
    setActiveTab('community');
  };

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    if (tab === 'community') {
      // If we are just clicking the tab, we might want to keep the previous category
      // or reset it. For now, let's keep it as is, or reset if coming from home without specific intent?
      // Let's reset to '전체' only if we want a fresh start, but usually state persistence is better.
      // If the user manually clicks "Community", we won't override the category.
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center font-sans">
      {/* Mobile Container */}
      <div className="w-full max-w-[430px] bg-white min-h-screen flex flex-col shadow-2xl relative">
        
        {/* Tab Content */}
        {activeTab === 'home' && (
          <HomeView onNavigateToCommunity={handleNavigateToCommunityReviews} />
        )}
        {activeTab === 'community' && (
          <CommunityView 
            selectedCategory={communityCategory} 
            onSelectCategory={setCommunityCategory} 
          />
        )}
        {activeTab === 'discovery' && (
             <DiscoveryView />
        )}
        {activeTab === 'my' && (
             <div className="flex-1 flex items-center justify-center text-gray-400">마이 페이지 준비중</div>
        )}

        {/* Bottom Navigation */}
        <nav className={`sticky bottom-0 z-50 border-t border-gray-100 pb-8 pt-3 px-6 flex justify-between items-center text-[10px] font-medium transition-colors ${activeTab === 'discovery' ? 'bg-black border-gray-800 text-gray-400' : 'bg-white text-gray-400'}`}>
          <button 
            onClick={() => handleTabChange('home')}
            className={`flex flex-col items-center space-y-1 transition ${activeTab === 'home' ? 'text-primary' : 'hover:text-gray-800'}`}
          >
            <Home size={24} strokeWidth={activeTab === 'home' ? 2.5 : 2} />
            <span>홈</span>
          </button>
          
          <button 
             onClick={() => handleTabChange('discovery')}
             className={`flex flex-col items-center space-y-1 transition ${activeTab === 'discovery' ? 'text-white' : 'hover:text-gray-800'} ${activeTab === 'discovery' ? '' : ''}`}
          >
            <Compass size={24} strokeWidth={activeTab === 'discovery' ? 2.5 : 2} />
            <span>발견</span>
          </button>
          
          <button 
            onClick={() => handleTabChange('community')}
            className={`flex flex-col items-center space-y-1 transition ${activeTab === 'community' ? 'text-primary' : 'hover:text-gray-800'}`}
          >
            <Users size={24} strokeWidth={activeTab === 'community' ? 2.5 : 2} />
            <span>커뮤니티</span>
          </button>
          
          <button 
            onClick={() => handleTabChange('my')}
            className={`flex flex-col items-center space-y-1 transition ${activeTab === 'my' ? 'text-primary' : 'hover:text-gray-800'}`}
          >
            <User size={24} strokeWidth={activeTab === 'my' ? 2.5 : 2} />
            <span>마이</span>
          </button>
        </nav>

      </div>
    </div>
  );
};

export default App;