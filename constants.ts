import { Product, Review, CommunityPost, ShortFormContent } from './types';

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    category: '내돈내산',
    title: '카카오 지분 없음',
    content: '카카오 지분없고 직원도 아니고 일절 관계자 아니에요. 이런 래플은 처음이라 너무 신기하네요...',
    imageUrl: 'https://picsum.photos/200/200?random=1',
    likes: 30,
    comments: 9,
    timeAgo: '1달 전'
  },
  {
    id: 'r2',
    category: '총 상금',
    title: '총 상금 2천만원?',
    content: '지그재그에서 이번에 블랙프라이데이 기념으로 엄청난 이벤트를 하네요.',
    imageUrl: 'https://picsum.photos/200/200?random=2',
    likes: 156,
    comments: 42,
    timeAgo: '2시간 전'
  },
  {
    id: 'r3',
    category: '꿀팁',
    title: '공구 성공하는 법',
    content: '알림 설정 필수입니다. 5분 전에 미리 대기하고 있어야 성공 확률이 높아요.',
    imageUrl: 'https://picsum.photos/200/200?random=3',
    likes: 88,
    comments: 12,
    timeAgo: '3일 전'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    imageUrl: 'https://picsum.photos/400/400?random=10',
    categoryTag: '대체식/쉐이크',
    sellerName: '박현서',
    title: '건강한 식단관리 필수템, 플라이밀 마녀스프',
    discountRate: 46,
    originalPrice: 49500,
    salePrice: 26900,
    endDate: '11.27',
    isAvailable: true,
    reviews: [
      { id: 'p1-r1', userName: '다이어터', content: "진짜 맛있어요 🥣 아침대용으로 딱!" },
      { id: 'p1-r2', userName: '김지은', content: "벌써 3번째 재구매입니다 👍" },
      { id: 'p1-r3', userName: '건강최고', content: "배송도 빠르고 포장도 꼼꼼해요" },
      { id: 'p1-r4', userName: '이민지', content: "마녀스프 맛집 인정 😋" },
      { id: 'p1-r5', userName: '살빼자', content: "살 빠지는 느낌 제대로예요 🔥" }
    ]
  },
  {
    id: 'p2',
    imageUrl: 'https://picsum.photos/400/400?random=11',
    categoryTag: '뷰티',
    sellerName: '주양 / 김주연',
    title: 'zero스윗구마 ~46% 할인 공동구매',
    discountRate: 41,
    originalPrice: 34000,
    salePrice: 19900,
    endDate: '11.23',
    isAvailable: true,
    reviews: [
      { id: 'p2-r1', userName: '구마러버', content: "너무 달고 맛나요 🍠 다이어트 간식 최고" },
      { id: 'p2-r2', userName: '에프요정', content: "에프 굽굽하면 천국가는 맛..." },
      { id: 'p2-r3', userName: '알뜰살뜰', content: "가격이 착해서 쟁여둡니다 💸" },
      { id: 'p2-r4', userName: '식단관리중', content: "식단관리할 때 입터짐 방지용으로 굿" }
    ]
  },
  {
    id: 'p3',
    imageUrl: 'https://picsum.photos/400/400?random=12',
    categoryTag: '헤어케어',
    sellerName: '꼬잉커플',
    title: '[달리프X꼬잉커플 5차] 24시간 앞머리고정 최저가 마켓 🔥',
    discountRate: 35,
    originalPrice: 18000,
    salePrice: 11900,
    isAvailable: false, // Closed
    reviews: [
      { id: 'p3-r1', userName: '앞머리사수', content: "앞머리 고정력 대박입니다 ✨" },
      { id: 'p3-r2', userName: '바람이분다', content: "바람 불어도 끄떡 없어요 ㅋㅋ" },
      { id: 'p3-r3', userName: '떡짐방지', content: "떡지지 않아서 너무 좋아요" },
      { id: 'p3-r4', userName: '인생템', content: "인생 픽서 만났어요 🥰" }
    ]
  },
  {
    id: 'p4',
    imageUrl: 'https://picsum.photos/400/400?random=13',
    categoryTag: '이너뷰티',
    sellerName: '건강한습관',
    title: '붓기 싹 빠지는 호박즙, 오늘 마감입니다.',
    discountRate: 50,
    originalPrice: 60000,
    salePrice: 30000,
    isAvailable: true,
    reviews: [
      { id: 'p4-r1', userName: '붓기타파', content: "매일 아침 마시는데 붓기 진짜 잘 빠져요 🎃" },
      { id: 'p4-r2', userName: '달달구리', content: "맛이 진하고 달달해서 먹기 편해요" },
      { id: 'p4-r3', userName: '선물추천', content: "선물용으로도 강추합니다 🎁" },
      { id: 'p4-r4', userName: '가성비갑', content: "가성비 최고예요!" }
    ]
  }
];

export const COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'review1',
    category: '공구후기',
    title: '후기] 공구 구매한 비채수 솔직후기 (내돈내산 | 출산 후 붓기)',
    description: '지금 공구 진행 중 !!! 놓치지 않게 공구 언니에서 마감 알림 받아봐',
    author: '안뇽',
    date: '11월 13일',
    views: 76,
    likes: 4,
    comments: 1,
    imageUrl: 'https://picsum.photos/200/200?random=99',
    isVideo: true
  },
  {
    id: 'review2',
    category: '공구후기',
    title: '보감비책 효과 좋아요!',
    description: '다음달 초에 조카 결혼식이 있어 급하게 빼려고 한달치 주문했어요. 50대에 접어드니까 운동만으로는 힘들고 식단관리도 병행해야 ...',
    author: '안뇽',
    date: '11월 13일',
    views: 68,
    likes: 4,
    comments: 0,
    // No image
  },
  {
    id: 'review3',
    category: '공구후기',
    title: '[바르너] 아치스본&필라스본 사용 후기 [출처] [바르너] 아치스본&필라스본 사용 후기|작성자 지니',
    description: '요즘 인스타 광고에 엄청 많이 뜨는 바르너의 아치스본! ※ 지극히 개인적인 사용후기임을 밝힙니다 ※ 사실 아치깔창을 구입할 생...',
    author: '안뇽',
    date: '11월 13일',
    views: 66,
    likes: 3,
    comments: 0,
    // No image
  },
  {
    id: 'c1',
    category: '동기부여',
    title: '기본템 입었을 때 빛나기',
    description: '손나은 최고야 정말',
    author: '안뇽',
    date: '11월 24일',
    views: 73,
    likes: 3,
    comments: 0,
    imageUrl: 'https://picsum.photos/200/200?random=20',
    isVideo: true
  },
  {
    id: 'c2',
    category: '동기부여',
    title: '엽떡 한 번도 안 먹어 봤을 것 같은 전설의 손나은',
    description: '너무 부러운 라인 .... 살 빼야지',
    author: '안뇽',
    date: '11월 24일',
    views: 73,
    likes: 3,
    comments: 0,
    imageUrl: 'https://picsum.photos/200/200?random=21',
    isVideo: true
  },
  {
    id: 'c3',
    category: '자기관리',
    title: '다이어트 자극 .... 원영 존예',
    description: '넘 예부다아앙',
    author: '안뇽',
    date: '11월 24일',
    views: 79,
    likes: 0,
    comments: 0,
    imageUrl: 'https://picsum.photos/200/200?random=22',
    isVideo: true
  }
];

export const DISCOVERY_CONTENT: ShortFormContent[] = [
  {
    id: 's1',
    thumbnailUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop', // Workout / Stretching
    author: '필라테스지니',
    description: '하루 10분! 집에서 하는 전신 순환 스트레칭 🧘‍♀️ #오운완 #스트레칭',
    tags: ['홈트', '다이어트', '눈바디'],
    likes: '1.2k',
    comments: '42',
    musicTitle: 'NewJeans - Hype Boy (Sped up)',
  },
  {
    id: 's2',
    thumbnailUrl: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800&auto=format&fit=crop', // Healthy Food
    author: '살빠지는식단',
    description: '맛있는데 살 안찌는 연어 포케 레시피 🥗 소스는 댓글 확인!',
    tags: ['식단관리', '다이어트레시피', '클린식'],
    likes: '5.6k',
    comments: '128',
    musicTitle: 'Original Sound - CookingASMR',
  },
  {
    id: 's3',
    thumbnailUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800&auto=format&fit=crop', // Gym Motivation
    author: '득근득근',
    description: '오늘도 헬스장 출석 완료 🔥 등운동 루틴 공유합니다',
    tags: ['헬스', '운동하는여자', '동기부여'],
    likes: '892',
    comments: '23',
    musicTitle: 'Imagine Dragons - Believer',
  },
  {
    id: 's4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1544367563-121955377d68?q=80&w=800&auto=format&fit=crop', // Yoga/Morning
    author: '미라클모닝',
    description: '아침 6시 기상 챌린지 14일차! 몸이 가벼워지는 습관 ✨',
    tags: ['갓생살기', '모닝루틴', '자기관리'],
    likes: '2.1k',
    comments: '67',
    musicTitle: 'Lo-fi Morning Vibe',
  }
];