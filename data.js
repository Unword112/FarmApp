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
    content: '📢 [Group Order] เปิดหารค่าส่งครับ! ผมจะสั่งเมล็ดพันธุ์ผักสลัดจากญี่ปุ่นมาลงฟาร์ม ใครอยู่โซนคลองหลวงมารวมตัวกันได้ครับ ยิ่งคนเยอะค่าส่งยิ่งถูกลงเกือบ 50% เลยนะ! 🥬✈️',
    postImage: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2',
    likes: 124,
    commentsCount: 3,
    isVerified: true,
    comments: [
      {
        id: 'c1',
        author: 'Sarah Miller',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
        time: '45m ago',
        text: 'สนใจค่ะ อยู่แถวธรรมศาสตร์รังสิตรวมกลุ่มด้วยได้ไหมคะ?'
      },
      {
        id: 'c2',
        author: 'หมอเกษตร',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tom',
        time: '12m ago',
        text: 'เมล็ดพันธุ์เจ้านี้อัตราการงอกสูงมาก รวมด้วย 2 ซองครับ'
      }
    ]
  },
  {
    id: 'p2',
    userName: 'ลุงโรจน์ สวนครัว',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Roger',
    tag: 'Tips',
    timeAgo: '5 hours ago',
    content: '💡 [Tips] เทคนิคการปลูกกะหล่ำปลีในกระถางให้หัวแน่น! เคล็ดลับคือการเตรียมดินผสมปุ๋ยคอกหมัก 2 สัปดาห์ก่อนปลูก และต้องได้รับแสงแดดอย่างน้อย 6 ชั่วโมงต่อวันครับ 👨‍🌾📖',
    postImage: 'https://images.unsplash.com/photo-1550147760-44c9966d6bc7',
    likes: 890,
    commentsCount: 2,
    isVerified: false,
    comments: [
      {
        id: 'c3',
        author: 'Farmer Joe',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Joe',
        time: '2h ago',
        text: 'ขอบคุณครับลุงโรจน์ กำลังหาวิธีปลูกบนคอนโดพอดีเลย'
      }
    ]
  },
  {
    id: 'p3',
    userName: 'Agri-Insight',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Insight',
    tag: 'Market Trends',
    timeAgo: '1 day ago',
    content: '📈 [Market Trends] อัปเดตราคาพืชผลสัปดาห์นี้ครับ! ช่วงนี้ความต้องการ "ผักเคล" และ "เบบี้สปินิช" ในตลาดสุขภาพพุ่งสูงขึ้นมาก ราคาหน้าฟาร์มขยับขึ้น 15% ใครมีผลผลิตเตรียมระบายของได้เลยครับ 💰🥗',
    postImage: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399',
    likes: 345,
    commentsCount: 4,
    isVerified: true,
    comments: [
      {
        id: 'c4',
        author: 'Green BK',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Green',
        time: '5h ago',
        text: 'จริงครับ ช่วงนี้ร้านสลัดสั่งของเยอะมาก ผลผลิตโตไม่ทันเลย'
      }
    ]
  },
  {
    id: 'p4',
    userName: 'หมอพืช มหัศจรรย์',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Doc',
    tag: 'Pest Control',
    timeAgo: '3 hours ago',
    content: '🚫 [Pest Control] เตือนภัย! ช่วงหน้าฝนระวังเพลี้ยกระโดดสีน้ำตาลระบาดหนัก วิธีแก้ไขเบื้องต้นแบบชีวภาพ ให้ใช้น้ำส้มควันไม้ผสมน้ำฉีดพ่นช่วงเย็นนะครับ ปลอดภัยและได้ผลดีมาก 🐛💦',
    postImage: 'https://images.unsplash.com/photo-1599584449467-932f94674068',
    likes: 156,
    commentsCount: 2,
    isVerified: false,
    comments: [
      {
        id: 'c5',
        author: 'สวนแม่มะลิ',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mali',
        time: '1h ago',
        text: 'ที่สวนกำลังเจอเลยค่ะ ขอบคุณสำหรับคำแนะนำนะคะ จะรีบไปทำตามเลย'
      }
    ]
  },
  {
    id: 'p5',
    userName: 'Healthy Eating BK',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Healthy',
    tag: 'Group Order',
    timeAgo: '6 hours ago',
    content: '🛒 [Group Order] รวมตัวซื้อปุ๋ยอินทรีย์ตราพีดีครับ! ถ้าเราสั่งรวมกันได้ 20 กระสอบ จะได้ราคาส่งลดลงกระสอบละ 100 บาทเลย ตอนนี้ขาดอีกแค่ 5 กระสอบจะครบจำนวนแล้ว ใครสนใจกดจอยเลยครับ 📦🌾',
    postImage: 'https://images.unsplash.com/photo-1591193680689-d58623199836',
    likes: 56,
    commentsCount: 5,
    isVerified: true,
    comments: [
      {
        id: 'c6',
        author: 'Suda Rakdee',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Suda',
        time: '3h ago',
        text: 'รับ 2 กระสอบค่ะ รวมกลุ่มด้วยคนนะคะ'
      },
      {
        id: 'c7',
        author: 'Anan Tech',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anan',
        time: '2h ago',
        text: 'ยังทันไหมครับ? อยากได้มาลงที่ฟาร์มพอดี'
      }
    ]
  },
  {
    id: 'p6',
    userName: 'ป้าศรี สวนผสม',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sri',
    tag: 'Tips',
    timeAgo: '15 mins ago',
    content: '💡 [Tips] อากาศร้อนจัดแบบนี้ รดน้ำผักช่วงไหนดีที่สุด? ป้าแนะนำช่วงเช้าตรู่ 6.00-8.00 น. หรือช่วงเย็นหลังแดดร่มนะคะ เพื่อลดการระเหยของน้ำและป้องกันใบอุณหภูมิเปลี่ยนกระทันหันจนใบไหม้ค่ะ 🌞💧',
    postImage: 'https://images.unsplash.com/photo-1515150144380-bca9f1650ed9',
    likes: 89,
    commentsCount: 2,
    isVerified: true,
    comments: [
      {
        id: 'c8',
        author: 'น้องใหม่ หัดปลูก',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mai',
        time: '5m ago',
        text: 'มิน่าละคะ หนูรดน้ำตอนเที่ยงผักเฉาหมดเลย ขอบคุณสำหรับคำแนะนำค่ะป้าศรี'
      },
      {
        id: 'c9',
        author: 'ลุงทศ',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tos',
        time: '2m ago',
        text: 'ใช่ครับ ช่วงเย็นควรรดให้พอดี อย่าให้ดินแฉะข้ามคืนเดี๋ยวเชื้อราจะตามมา'
      }
    ]
  },
  {
    id: 'p7',
    userName: 'Agri-Data Market',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DataMarket',
    tag: 'Market Trends',
    timeAgo: '4 hours ago',
    content: '📈 [Market Trends] อัปเดตตลาดผลไม้: "มะนาว" หน้าแล้งปีนี้ราคาพุ่งสูงขึ้นเร็วกว่าปกติครับ ราคาหน้าสวนเฉลี่ยตอนนี้อยู่ที่ลูกละ 4-5 บาท ใครมีผลผลิตสามารถกระจายเข้าตลาดสดหรือร้านอาหารได้เลย ความต้องการสูงมาก! 🍋💸',
    postImage: 'https://images.unsplash.com/photo-1590502593747-422ea5310974',
    likes: 210,
    commentsCount: 2,
    isVerified: true,
    comments: [
      {
        id: 'c10',
        author: 'เจ๊น้ำ ร้านยำ',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nam',
        time: '3h ago',
        text: 'รับซื้อมะนาวแป้นจำนวนมากค่ะ ใครมีสวนอยู่ใกล้นนทบุรีทักมาได้เลย'
      },
      {
        id: 'c11',
        author: 'สวนลุงชัย',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Chai',
        time: '1h ago',
        text: 'ปีนี้แล้งจัด ดอกร่วงหมดเลยครับ ได้ผลผลิตน้อยกว่าปีที่แล้วครึ่งนึง'
      }
    ]
  },
  {
    id: 'p8',
    userName: 'ฟาร์มอินทรีย์ วิถีไทย',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=OrganicLife',
    tag: 'Pest Control',
    timeAgo: '7 hours ago',
    content: '🚫 [Pest Control] หอยทากบุกแปลงผักช่วงหลังฝนตก! วิธีแก้ง่ายๆ สไตล์อินทรีย์ ลองใช้ "เปลือกไข่" ทุบหยาบๆ โรยรอบโคนต้นไม้ดูครับ ขอบเปลือกไข่ที่คมจะช่วยป้องกันหอยทาก แถมพอสลายตัวยังเป็นปุ๋ยแคลเซียมให้พืชด้วย 🐌🥚',
    postImage: null,
    likes: 175,
    commentsCount: 3,
    isVerified: false,
    comments: [
      {
        id: 'c12',
        author: 'Mama Garden',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mama',
        time: '6h ago',
        text: 'ทิ้งเปลือกไข่มาตลอดเลย เพิ่งรู้ว่ามีประโยชน์แบบนี้ด้วย'
      },
      {
        id: 'c13',
        author: 'Tonkhaw',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ton',
        time: '5h ago',
        text: 'นอกจากเปลือกไข่ กากกาแฟก็ใช้ไล่หอยทากได้เหมือนกันนะครับ ลองดู'
      },
      {
        id: 'c14',
        author: 'Farmery',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Farmery',
        time: '1h ago',
        text: 'ขอบคุณทริคดีๆ ครับ'
      }
    ]
  },
  {
    id: 'p9',
    userName: 'วิทย์ เกษตรก้าวหน้า',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Wit',
    tag: 'Group Order',
    timeAgo: '10 hours ago',
    content: '🛒 [Group Order] หาคนหารค่าถาดเพาะกล้าแบบ 104 หลุมครับ! สั่งจากโรงงานโดยตรง ขั้นต่ำต้อง 500 ถาด ตอนนี้สวนผมเอา 200 ถาด ขาดอีก 300 ถาด ตกถาดละไม่ถึง 10 บาท ใครจะเอาไปลงกล้าผักหน้าฝนทักมาเลยครับ พิกัดรับของ: นครปฐม 🌱📦',
    postImage: 'https://images.unsplash.com/photo-1592424001806-b333a9c72e21',
    likes: 64,
    commentsCount: 2,
    isVerified: true,
    comments: [
      {
        id: 'c15',
        author: 'ไร่ริมน้ำ',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=River',
        time: '8h ago',
        text: 'ขอแบ่ง 100 ถาดครับ สะดวกไปรับของวันอาทิตย์นี้ครับพี่วิทย์'
      },
      {
        id: 'c16',
        author: 'ก้อง สมุนไพร',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kong',
        time: '6h ago',
        text: 'ผมรับเหมา 200 ถาดที่เหลือเองครับ จะเอามาเพาะกล้ากะเพราพอดี'
      }
    ]
  },
  {
    id: 'p10',
    userName: 'น้องพลอย ผักสลัด',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ploy',
    tag: 'Tips',
    timeAgo: '1 day ago',
    content: '💡 [Tips] มือใหม่หัดปลูกสลัด ใครเจอปัญหา "ผักสลัดมีรสขม" บ้างคะ? สาเหตุหลักมาจากอากาศที่ร้อนจัดและการขาดน้ำค่ะ ลองขึงสแลนพรางแสง 50% และรดน้ำให้สม่ำเสมอ รสชาติจะกลับมาหวานกรอบเหมือนเดิมค่ะ 🥬🌤️',
    postImage: 'https://images.unsplash.com/photo-1628773822503-ae4cfcb9bc22',
    likes: 432,
    commentsCount: 1,
    isVerified: false,
    comments: [
      {
        id: 'c17',
        author: 'คุณแม่สายสุขภาพ',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mom',
        time: '20h ago',
        text: 'มิน่าล่ะ ปลูกรอบที่แล้วขมปี๋เลย เพราะตากแดดร้อยเปอร์เซ็นต์นี่เอง ขอบคุณค่ะน้องพลอย'
      }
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