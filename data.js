export const VEGETABLE_DATA = [
  {
    id: '1',
    name: 'อ้อย (คั้นน้ำ)',
    price: '฿0.89/kg',
    farmName: 'Citrus Grove',
    image: require('./assets/Vegetables/Soil.jpg'),
    category: 'Vegetables',
    isGroupOrder: true,
    minQuantity: 500,        // ขั้นต่ำ 500 กิโลกรัม
    currentQuantity: 320,    // จองแล้ว 320
    discountPercent: 15      // ลด 15%
  },
  {
    id: '2',
    name: 'กะหล่ำปลี',
    price: '฿30.50/kg',
    farmName: 'Sunny Acres',
    image: require('./assets/Vegetables/Cabbage.jpg'),
    category: 'Vegetables',
    isGroupOrder: false      // ขายปลีกปกติ
  },
  {
    id: '3',
    name: 'ปุ๋ยเคมี ตราพีดี',
    price: '฿1300.50/bag',
    farmName: 'Green Valley Farm',
    image: require('./assets/Vegetables/Fertilizer.jpg'),
    category: 'Fertilizer',
    isGroupOrder: true,
    minQuantity: 100,        // ขั้นต่ำ 100 กระสอบ
    currentQuantity: 85,     // จองแล้ว 85 (ขาดอีก 15)
    discountPercent: 20      // ลดเยอะหน่อย 20%
  },
  {
    id: '4',
    name: 'Carrots',
    price: '฿35/kg',
    farmName: 'Organic Roots',
    image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?q=80&w=500',
    category: 'Vegetables',
    isGroupOrder: true,
    minQuantity: 200,
    currentQuantity: 45,
    discountPercent: 10
  },
  {
    id: '5',
    name: 'Broccoli',
    price: '฿50/kg',
    farmName: 'Highland Farms',
    image: 'https://images.unsplash.com/photo-1453306458620-5bbef13a5bca?q=80&w=500',
    category: 'Vegetables',
    isGroupOrder: false
  },
  {
    id: '6',
    name: 'Spinach',
    price: '฿25/bundle',
    farmName: 'Emerald Fields',
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=500',
    category: 'Leafy Greens',
    isGroupOrder: false
  },
  {
    id: '7',
    name: 'Cabbage',
    price: '฿20/kg',
    farmName: 'Cool Breeze Farm',
    image: 'https://images.unsplash.com/photo-1550147760-44c9966d6bc7?q=80&w=500',
    category: 'Vegetables',
    isGroupOrder: true,
    minQuantity: 150,
    currentQuantity: 150,    // ครบจำนวนแล้ว!
    discountPercent: 25
  },
  {
    id: '8',
    name: 'Tomatoes',
    price: '฿40/kg',
    farmName: 'Green Valley Farm',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?q=80&w=500',
    category: 'Vegetables',
    isGroupOrder: false
  }
];


export const COMMUNITY_POSTS = [
  {
    id: 'p1',
    userName: 'สมชาย ฟาร์มสุข',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Somchai',
    tag: 'Group Order',
    timeAgo: '2 hours ago',
    content: '📢 [Group Order] เปิดหารค่าส่งครับ! ผมจะสั่งเมล็ดพันธุ์ผักสลัดจากญี่ปุ่นมารวมตัวกันได้ครับ ยิ่งคนเยอะยิ่งถูก! 🥬✈️',
    postMedia: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2',
    mediaType: 'image',
    likes: 124,
    commentsCount: 2,
    isVerified: true,
    comments: [
      { id: 'c1', author: 'Sarah Miller', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah', time: '45m ago', text: 'สนใจค่ะ อยู่แถวรังสิตรวมกลุ่มด้วยได้ไหมคะ?' },
      { id: 'c2', author: 'หมอเกษตร', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tom', time: '12m ago', text: 'เมล็ดพันธุ์เจ้านี้อัตราการงอกสูงมาก รวมด้วยครับ' }
    ]
  },
  {
    id: 'p2',
    userName: 'ป้าศรี สวนผสม',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sri',
    tag: 'Tips',
    timeAgo: '5 hours ago',
    content: '💡 [Tips] บรรยากาศการรดน้ำผักช่วงเช้าตรู่ครับ ผักจะสดชื่นมาก ใครมีเทคนิคดูแลผักหน้าแล้งมาแชร์กันได้นะ 🌞💧',
    postMedia: 'https://www.w3schools.com/html/mov_bbb.mp4', 
    mediaType: 'video',
    likes: 89,
    commentsCount: 1,
    isVerified: true,
    comments: [
      { id: 'c8', author: 'น้องใหม่ หัดปลูก', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mai', time: '5m ago', text: 'ขอบคุณสำหรับแรงบันดาลใจค่ะป้าศรี' }
    ]
  },
  {
    id: 'p3',
    userName: 'Agri-Data Market',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DataMarket',
    tag: 'Market Trends',
    timeAgo: '4 hours ago',
    content: '📈 [Market Trends] อัปเดตตลาดมะนาว: หน้าแล้งราคาพุ่งลูกละ 4-5 บาท ความต้องการสูงมากครับ! 🍋💸',
    postMedia: 'https://images.unsplash.com/photo-1590502593747-422ea5310974',
    mediaType: 'image',
    likes: 210,
    commentsCount: 1,
    isVerified: true,
    comments: [
      { id: 'c10', author: 'เจ๊น้ำ ร้านยำ', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nam', time: '3h ago', text: 'รับซื้อมะนาวจำนวนมากค่ะ ใครมีสวนทักมาเลย' }
    ]
  },

  {
    id: 'p4',
    userName: 'หมอพืช มหัศจรรย์',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Doc',
    tag: 'Pest Control',
    timeAgo: '3 hours ago',
    content: '🚫 [Pest Control] เตือนภัย! ช่วงหน้าฝนระวังเพลี้ยกระโดดสีน้ำตาลระบาดหนัก ให้ใช้น้ำส้มควันไม้ผสมน้ำฉีดพ่นนะครับ 🐛💦',
    postMedia: 'https://images.unsplash.com/photo-1599584449467-932f94674068',
    mediaType: 'image',
    likes: 156,
    commentsCount: 1,
    isVerified: false,
    comments: [
      { id: 'c5', author: 'สวนแม่มะลิ', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mali', time: '1h ago', text: 'ที่สวนกำลังเจอเลยค่ะ ขอบคุณนะคะ' }
    ]
  },
  {
    id: 'p5',
    userName: 'Healthy Eating BK',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Healthy',
    tag: 'Group Order',
    timeAgo: '6 hours ago',
    content: '🛒 [Group Order] รวมตัวซื้อปุ๋ยอินทรีย์ตราพีดีครับ! ขาดอีกแค่ 5 กระสอบจะครบจำนวนแล้ว ใครสนใจกดจอยเลยครับ 📦🌾',
    postMedia: 'https://images.unsplash.com/photo-1591193680689-d58623199836',
    mediaType: 'image',
    likes: 56,
    commentsCount: 1,
    isVerified: true,
    comments: [
      { id: 'c6', author: 'Suda Rakdee', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Suda', time: '3h ago', text: 'รับ 2 กระสอบค่ะ รวมกลุ่มด้วยคนนะคะ' }
    ]
  },
  {
    id: 'p6',
    userName: 'ป้าศรี สวนผสม',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sri',
    tag: 'Tips',
    timeAgo: '15 mins ago',
    content: '💡 [Tips] อากาศร้อนจัดแบบนี้ ป้าแนะนำรดน้ำผักช่วงเช้าตรู่ 6.00-8.00 น. ดีที่สุดค่ะ 🌞💧',
    // ✅ แปลงจากวิดีโอเป็นรูปภาพที่เข้ากัน (รูปคนรดน้ำต้นไม้)
    postMedia: 'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e', 
    mediaType: 'image',
    likes: 89,
    commentsCount: 1,
    isVerified: true,
    comments: [
      { id: 'c8', author: 'น้องใหม่ หัดปลูก', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mai', time: '5m ago', text: 'ขอบคุณสำหรับคำแนะนำค่ะป้าศรี' }
    ]
  },
  {
    id: 'p7',
    userName: 'Agri-Data Market',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DataMarket',
    tag: 'Market Trends',
    timeAgo: '4 hours ago',
    content: '📈 [Market Trends] อัปเดตตลาดมะนาว: หน้าแล้งราคาพุ่งลูกละ 4-5 บาท ความต้องการสูงมากครับ! 🍋💸',
    postMedia: 'https://images.unsplash.com/photo-1590502593747-422ea5310974',
    mediaType: 'image',
    likes: 210,
    commentsCount: 1,
    isVerified: true,
    comments: [
      { id: 'c10', author: 'เจ๊น้ำ ร้านยำ', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nam', time: '3h ago', text: 'รับซื้อมะนาวจำนวนมากค่ะ ใครมีสวนทักมาเลย' }
    ]
  },
  {
    id: 'p8',
    userName: 'ฟาร์มอินทรีย์ วิถีไทย',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=OrganicLife',
    tag: 'Pest Control',
    timeAgo: '7 hours ago',
    content: '🚫 [Pest Control] หอยทากบุกแปลงผัก! ลองใช้ "เปลือกไข่" ทุบหยาบๆ โรยรอบโคนต้นไม้ดูครับ ช่วยป้องกันได้ดีมาก 🐌🥚',
    postMedia: 'https://images.unsplash.com/photo-1581577977465-b1a134d10499', // ✅ เพิ่มรูปภาพประกอบ (รูปหอยทากในสวน)
    mediaType: 'image',
    likes: 175,
    commentsCount: 1,
    isVerified: false,
    comments: [
      { id: 'c12', author: 'Mama Garden', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mama', time: '6h ago', text: 'ทิ้งเปลือกไข่มาตลอดเลย เพิ่งรู้ว่ามีประโยชน์' }
    ]
  },
  {
    id: 'p9',
    userName: 'วิทย์ เกษตรก้าวหน้า',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Wit',
    tag: 'Group Order',
    timeAgo: '10 hours ago',
    content: '🛒 [Group Order] หาคนหารค่าถาดเพาะกล้าครับ สั่งตรงจากโรงงานตกถาดละไม่ถึง 10 บาท ใครสนใจทักเลยครับ 🌱📦',
    postMedia: 'https://images.unsplash.com/photo-1592424001806-b333a9c72e21',
    mediaType: 'image',
    likes: 64,
    commentsCount: 1,
    isVerified: true,
    comments: [
      { id: 'c15', author: 'ไร่ริมน้ำ', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=River', time: '8h ago', text: 'ขอแบ่ง 100 ถาดครับ สะดวกไปรับของวันอาทิตย์' }
    ]
  },
  {
    id: 'p10',
    userName: 'น้องพลอย ผักสลัด',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ploy',
    tag: 'Tips',
    timeAgo: '1 day ago',
    content: '💡 [Tips] ใครเจอ "ผักสลัดขม" บ้างคะ? สาเหตุหลักคือขาดน้ำและอากาศร้อนจัด ลองขึงสแลนพรางแสงดูค่ะ 🥬🌤️',
    // ✅ แปลงจากวิดีโอเป็นรูปภาพที่เข้ากัน (รูปฟาร์มผักสลัดสวยๆ)
    postMedia: 'https://images.unsplash.com/photo-1628773822503-ae4cfcb9bc22', 
    mediaType: 'image',
    likes: 432,
    commentsCount: 1,
    isVerified: false,
    comments: [
      { id: 'c17', author: 'คุณแม่สายสุขภาพ', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mom', time: '20h ago', text: 'มิน่าล่ะ ปลูกรอบที่แล้วขมปี๋เลย ขอบคุณนะคะ' }
    ]
  }
];

export const LIVE_FARM_TOURS = [
  {
    id: 'l1',
    title: 'Organic Harvest Day',
    farmName: 'Green Valley Farm',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef',
    viewers: '1.2k',
    isLive: true,
    startTime: 'Now',
    comments: [
      { user: '@sarah_j', text: 'มะเขือเทศดูสดมากเลยค่ะ!', color: '#69F0AE' },
      { user: '@mike_roots', text: 'มีบริการส่งในกรุงเทพไหมครับ?', color: '#69F0AE' },
      { user: '@green_fan', text: 'อยากไปเก็บเองที่ฟาร์มจัง 🍅', color: '#69F0AE' }
    ]
  },
  {
    id: 'l2',
    title: 'Hydroponics Lab Tour',
    farmName: 'Smart Blue Farm',
    image: 'https://images.unsplash.com/photo-1558449028-b53a39d100fc',
    viewers: '856',
    isLive: true,
    startTime: 'Now',
    comments: [
      { user: '@tech_farmer', text: 'ระบบน้ำวนเจ๋งมากครับ', color: '#69F0AE' },
      { user: '@salad_lover', text: 'ผักกรีนโอ๊คสวยมากกก', color: '#69F0AE' }
    ]
  },
  {
    id: 'l3',
    title: 'Morning Egg Collection',
    farmName: 'Oak Valley Poultry',
    image: 'https://images.unsplash.com/photo-1530513475970-f2cff161d5a3',
    viewers: '430',
    isLive: true,
    startTime: 'Now',
    comments: [
      { user: '@egg_master', text: 'ไข่ไก่สดๆ จากฟาร์มเลย 🥚', color: '#69F0AE' },
      { user: '@mommy_kitchen', text: 'สั่งแบบยกแผงได้ที่ไหนคะ?', color: '#69F0AE' }
    ]
  },
  {
    id: 'l4',
    title: 'Strawberry Picking 101',
    farmName: 'Berry Paradise',
    image: 'https://images.unsplash.com/photo-1582231246203-d29630e6631b',
    viewers: '0',
    isLive: false,
    startTime: '14:00',
    comments: [] // ทัวร์ยังไม่เริ่ม
  },
  {
    id: 'l5',
    title: 'Bee Keeping & Honey',
    farmName: 'Honey Bee Garden',
    image: 'https://images.unsplash.com/photo-1587334274328-64186a80aeee',
    viewers: '2.1k',
    isLive: true,
    startTime: 'Now',
    comments: [
      { user: '@sweet_tooth', text: 'น้ำผึ้งแท้ไหมครับ?', color: '#69F0AE' },
      { user: '@bee_keeper', text: 'ผึ้งพันธุ์อะไรเหรอครับ?', color: '#69F0AE' }
    ]
  },
  {
    id: 'l6',
    title: 'Mushroom Greenhouse',
    farmName: 'Shroom Station',
    image: 'https://images.unsplash.com/photo-1528511413814-162758f70043',
    viewers: '150',
    isLive: true,
    startTime: 'Now',
    comments: [
      { user: '@chef_a', text: 'เห็ดนางฟ้าโลละเท่าไหร่ครับ?', color: '#69F0AE' }
    ]
  },
  {
    id: 'l7',
    title: 'Vertical Farming Tech',
    farmName: 'Future Greens',
    image: 'https://images.unsplash.com/photo-1592330173432-edc51ad2f14d',
    viewers: '980',
    isLive: true,
    startTime: 'Now',
    comments: [
      { user: '@city_farm', text: 'ใช้พื้นที่น้อยแต่ได้ผลผลิตเยอะมาก!', color: '#69F0AE' }
    ]
  },
  {
    id: 'l8',
    title: 'Dairy Milk Process',
    farmName: 'Happy Cow Dairy',
    image: 'https://images.unsplash.com/photo-1527153857715-3908f2bac55b',
    viewers: '0',
    isLive: false,
    startTime: '16:30',
    comments: []
  },
  {
    id: 'l9',
    title: 'Fish Pond Ecosystem',
    farmName: 'Aquatic Life Farm',
    image: 'https://images.unsplash.com/photo-1516233758813-a38d024919c5',
    viewers: '340',
    isLive: true,
    startTime: 'Now',
    comments: [
      { user: '@fisherman', text: 'น้ำใสมาก เลี้ยงปลาอะไรบ้างครับ?', color: '#69F0AE' }
    ]
  },
  {
    id: 'l10',
    title: 'Composting Masterclass',
    farmName: 'Earth First Farm',
    image: 'https://images.unsplash.com/photo-1591193680689-d58623199836',
    viewers: '520',
    isLive: true,
    startTime: 'Now',
    comments: [
      { user: '@organic_way', text: 'อยากรู้วิธีหมักปุ๋ยสูตรนี้จังครับ', color: '#69F0AE' }
    ]
  }
];

export const RECOMMENDED_FARMS = [
  {
    id: 'f1',
    name: 'Emerald Fields',
    rating: '4.9',
    description: 'Specializing in organic leafy greens and herbs.',
    tags: ['Certified Organic', 'Hydroponics'],
    distance: '2.4km',
    image: 'https://images.unsplash.com/photo-1500673922987-e212871fec22',
  },
  {
    id: 'f2',
    name: 'Oak Valley Poultry',
    rating: '4.7',
    description: 'Free-range eggs and premium poultry products.',
    tags: ['Free Range', 'Antibiotic Free'],
    distance: '5.8km',
    image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a',
  },
  {
    id: 'f3',
    name: 'Sunny Acres',
    rating: '4.8',
    description: 'Fresh cucumbers and seasonal root vegetables.',
    tags: ['Family Owned', 'Pesticide Free'],
    distance: '3.1km',
    image: 'https://images.unsplash.com/photo-1595855759920-86582396756a',
  },
  {
    id: 'f4',
    name: 'Citrus Grove',
    rating: '4.6',
    description: 'High-quality oranges and citrus fruits.',
    tags: ['Global GAP', 'Export Quality'],
    distance: '12.5km',
    image: 'https://images.unsplash.com/photo-1582979512210-99b6a53386f9',
  },
  {
    id: 'f5',
    name: 'Highland Farms',
    rating: '4.9',
    description: 'Crispy broccoli and mountain-grown vegetables.',
    tags: ['High Altitude', 'Organic'],
    distance: '15.2km',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399',
  },
  {
    id: 'f6',
    name: 'Smart Blue Farm',
    rating: '4.5',
    description: 'Tech-driven hydroponic lettuce and microgreens.',
    tags: ['Smart Farm', 'Indoor'],
    distance: '1.2km',
    image: 'https://images.unsplash.com/photo-1558449028-b53a39d100fc',
  },
  {
    id: 'f7',
    name: 'Happy Cow Dairy',
    rating: '4.8',
    description: 'Fresh raw milk and handmade farm cheese.',
    tags: ['Grass Fed', 'Raw Milk'],
    distance: '8.4km',
    image: 'https://images.unsplash.com/photo-1527153857715-3908f2bac55b',
  },
  {
    id: 'f8',
    name: 'Berry Paradise',
    rating: '4.7',
    description: 'Pick-your-own strawberries and berry preserves.',
    tags: ['Agro-Tourism', 'Sweet'],
    distance: '20.1km',
    image: 'https://images.unsplash.com/photo-1582231246203-d29630e6631b',
  },
  {
    id: 'f9',
    name: 'Mushroom Station',
    rating: '4.4',
    description: 'A wide variety of edible and medicinal mushrooms.',
    tags: ['Greenhouse', 'Fresh Daily'],
    distance: '4.7km',
    image: 'https://images.unsplash.com/photo-1528511413814-162758f70043',
  },
  {
    id: 'f10',
    name: 'Bee Garden',
    rating: '5.0',
    description: 'Wildflower honey and natural bee products.',
    tags: ['Natural', 'Eco-Friendly'],
    distance: '6.3km',
    image: 'https://images.unsplash.com/photo-1587334274328-64186a80aeee',
  }
];

export const USER_DATA = [
  {
    id: 'u1',
    fullName: 'John Jidee',
    email: 'john.j@example.com',
    phoneNumber: '0812345678',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e',
    lastLoginCode: '555456',
  },
  {
    id: 'u2',
    fullName: 'สมชาย รักเกษตร',
    email: 'somchai.farm@agri.com',
    phoneNumber: '0987654321',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
    lastLoginCode: '888888',
  }
];