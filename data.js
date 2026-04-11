export const VEGETABLE_DATA = [
  {
    id: '1',
    name: 'อ้อย',
    price: '฿0.89/kg',
    farmName: 'Citrus Grove',
    image: require('./assets/Vegetables/Soil.jpg'),
    category: 'Vegetables'
  },
  {
    id: '2',
    name: 'กะหล่ำปลี',
    price: '฿30.50/kg',
    farmName: 'Sunny Acres',
    image: require('./assets/Vegetables/Cabbage.jpg'),
    category: 'Vegetables'
  },
  {
    id: '3',
    name: 'ปุ๋ยเคมี ตราพีดี',
    price: '฿1300.50/kg',
    farmName: 'Green Valley Farm',
    image: require('./assets/Vegetables/Fertilizer.jpg'),
    category: 'Fertilizer'
  },
  {
    id: '4',
    name: 'Carrots',
    price: '฿35/kg',
    farmName: 'Organic Roots',
    image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?q=80&w=500',
    category: 'Vegetables'
  },
  {
    id: '5',
    name: 'Broccoli',
    price: '฿50/kg',
    farmName: 'Highland Farms',
    image: 'https://images.unsplash.com/photo-1453306458620-5bbef13a5bca?q=80&w=500',
    category: 'Vegetables'
  },
  {
    id: '6',
    name: 'Spinach',
    price: '฿25/bundle',
    farmName: 'Emerald Fields',
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=500',
    category: 'Leafy Greens'
  },
  {
    id: '7',
    name: 'Cabbage',
    price: '฿20/kg',
    farmName: 'Cool Breeze Farm',
    image: 'https://images.unsplash.com/photo-1550147760-44c9966d6bc7?q=80&w=500',
    category: 'Vegetables'
  },
  {
    id: '8',
    name: 'Tomatoes',
    price: '฿40/kg',
    farmName: 'Green Valley Farm',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?q=80&w=500',
    category: 'Vegetables'
  }
];


export const COMMUNITY_POSTS = [
  {
    id: 'p1',
    userName: 'Somchai Farm',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Somchai',
    timeAgo: '2 hours ago',
    content: 'วันนี้เก็บมะเขือเทศสดๆ จากไร่เลยครับ ใครสนใจสั่งจองได้เลย! ปลอดสารพิษ 100% แน่นอน 🍅✨',
    postImage: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea',
    likes: 124,
    commentsCount: 2,
    isVerified: true,
    comments: [
      {
        id: 'c1',
        author: 'Sarah Miller',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
        time: '45m ago',
        text: 'มะเขือเทศสีสวยมากครับ ไว้จะสั่งมาลองนะครับ!'
      },
      {
        id: 'c2',
        author: 'Tom Reynolds',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tom',
        time: '12m ago',
        text: 'ฟาร์มอยู่ที่ไหนครับ เผื่อจะแวะไปดูหน้างาน'
      }
    ]
  },
  {
    id: 'p2',
    userName: 'Healthy Eating BK',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Healthy',
    timeAgo: '5 hours ago',
    content: 'เพิ่งได้รับผักสลัดจาก Organic Roots มาครับ สดมาก กรอบอร่อยสุดๆ แนะนำร้านนี้เลยครับทุกคน 🥗🥬',
    postImage: null,
    likes: 56,
    commentsCount: 2,
    isVerified: true,
    comments: [
      {
        id: 'c1_p2',
        author: 'Suda Rakdee',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Suda',
        time: '1h ago',
        text: 'ผักสลัดเจ้านี้สดจริงค่ะ สั่งประจำเลย'
      },
      {
        id: 'c2_p2',
        author: 'Anan Tech',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anan',
        time: '30m ago',
        text: 'มีเดลิเวอรี่ส่งถึงบ้านไหมครับ อยากลองสั่งบ้าง'
      }
    ]
  },
  {
    id: 'p3',
    userName: 'Uncle Roger Garden',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Roger',
    timeAgo: '1 day ago',
    content: 'เคล็ดลับการปลูกกะหล่ำปลีให้หัวใหญ่และแน่น คือการเตรียมดินให้ดีและรดน้ำสม่ำเสมอครับ เดี๋ยวจะมาลงรายละเอียดให้อ่านกันนะครับ 👨‍🌾📖',
    postImage: 'https://images.unsplash.com/photo-1550147760-44c9966d6bc7',
    likes: 890,
    commentsCount: 1,
    isVerified: false,
    comments: [
      {
        id: 'c1_p3',
        author: 'Farmer Joe',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Joe',
        time: '2h ago',
        text: 'ขอบคุณสำหรับเทคนิคดีๆ ครับ จะรออ่านรายละเอียดเรื่องการเตรียมดินนะครับ'
      }
    ]
  },
  {
    id: 'p4',
    userName: 'Mali Kitchen',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mali',
    timeAgo: '3 hours ago',
    content: 'วันนี้ทำซุปฟักทองจากผลผลิตของ Highland Farms ค่ะ หวานมันโดยไม่ต้องเติมน้ำตาลเลย ของเค้าดีจริงๆ! 🎃โชว์ฝีมือหน่อย',
    postImage: 'https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a',
    likes: 42,
    commentsCount: 3,
    isVerified: true,
    comments: [
      {
        id: 'c1_p4',
        author: 'Kitti Power',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kitti',
        time: '12h ago',
        text: 'ซุปดูน่าทานมากครับ ฟักทองเจ้านี้หวานจริง ยืนยันอีกเสียง'
      },
      {
        id: 'c2_p4',
        author: 'Mana Market',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mana',
        time: '10h ago',
        text: 'ขอสูตรซุปฟักทองหน่อยได้ไหมคะ จะลองทำตามบ้าง'
      },
      {
        id: 'c3_p4',
        author: 'Ploy S.',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ploy',
        time: '5h ago',
        text: 'สีสวยน่ากินมากค่ะ สมกับที่เป็นผลผลิตจาก Highland Farms'
      }
    ]
  },
  {
    id: 'p5',
    userName: 'Green Lover',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Green',
    timeAgo: '6 hours ago',
    content: 'ตามหาแหล่งซื้อไข่เป็ดไล่ทุ่งครับ มีฟาร์มไหนในพื้นที่นครปฐมแนะนำบ้างไหมครับ? อยากได้แบบสดๆ ส่งถึงบ้าน',
    postImage: null,
    likes: 12,
    isVerified: false,
    comments: [
      { id: 'c1_p5', author: 'Jay P.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jay', time: '5h ago', text: 'แถวพุทธมณฑลสาย 4 มีฟาร์มป้าแมวครับ สดมาก' },
      { id: 'c2_p5', author: 'Farm Finder', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Finder', time: '4h ago', text: 'ลองดูที่ตลาดนัดเกษตรกรวันอาทิตย์ดูครับ' },
      { id: 'c3_p5', author: 'Somsak', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Somsak', time: '3h ago', text: 'ราคาแผงละเท่าไหร่ครับตอนนี้?' },
      { id: 'c4_p5', author: 'Egg Lover', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Egg', time: '2h ago', text: 'ฟาร์มลุงปั่นนครปฐมมีบริการส่ง Grab ครับ' },
      { id: 'c5_p5', author: 'Mommy Kitchen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mommy', time: '1h ago', text: 'ไข่เป็ดไล่ทุ่งทำไข่ดาวกรอบอร่อยมากค่ะ' }
    ]
  },
  {
    id: 'p6',
    userName: 'Sunny Acres',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sunny',
    timeAgo: '8 hours ago',
    content: 'สุดสัปดาห์นี้มีกิจกรรม Workshop พาชมสวนแตงกวาและสอนทำน้ำพริก สนใจลงชื่อใต้โพสต์ได้เลยครับ รับจำนวนจำกัด 🥒🙌',
    postImage: 'https://images.unsplash.com/photo-1596272800581-37a28f3a5379',
    likes: 210,
    isVerified: true,
    comments: [
      { id: 'c1_p6', author: 'Wanna B.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Wanna', time: '7h ago', text: 'ขอลงชื่อ 2 ที่ครับผม!' },
      { id: 'c2_p6', author: 'Kids Family', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kids', time: '6h ago', text: 'เด็กอายุ 5 ขวบร่วมกิจกรรมได้ไหมคะ?' },
      { id: 'c3_p6', author: 'Cook Master', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Cook', time: '5h ago', text: 'อยากเรียนสูตรน้ำพริกมากครับ' },
      { id: 'c4_p6', author: 'Traveler', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Travel', time: '4h ago', text: 'มีที่พักใกล้ฟาร์มแนะนำไหมคะ' },
      { id: 'c5_p6', author: 'Note N.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Note', time: '3h ago', text: 'กิจกรรมเริ่มกี่โมงครับ' }
    ]
  },
  {
    id: 'p7',
    userName: 'Paan Chef',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Paan',
    timeAgo: '12 hours ago',
    content: 'เทคนิคการเก็บผักใบเขียวให้สดนานขึ้น: ให้ห่อด้วยกระดาษทิชชู่อเนกประสงค์แล้วใส่ถุงซิปล็อคแช่เย็นครับ ลองทำดูนะ! 💡🌿',
    postImage: null,
    likes: 345,
    isVerified: false,
    comments: [
      { id: 'c1_p7', author: 'Housewife', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=House', time: '11h ago', text: 'ขอบคุณมากค่ะ เป็นประโยชน์มากเลย' },
      { id: 'c2_p7', author: 'Big Boss', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Boss', time: '10h ago', text: 'ลองทำตามแล้ว ผักอยู่ได้เป็นอาทิตย์เลยครับ' },
      { id: 'c3_p7', author: 'Vegetarian', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Veg', time: '8h ago', text: 'ถ้าเป็นพวกผักสลัดใช้วิธีนี้ได้เหมือนกันไหมคะ' },
      { id: 'c4_p7', author: 'Chef Jr.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jr', time: '6h ago', text: 'แชร์เก็บไว้เลยครับ เทคนิคนี้เด็ดจริง' },
      { id: 'c5_p7', author: 'Mana', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mana', time: '4h ago', text: 'สุดยอดเลยครับเชฟปาน' }
    ]
  },
  {
    id: 'p8',
    userName: 'Farm To Table Fan',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fan',
    timeAgo: '1 day ago',
    content: 'ไปเที่ยว Citrus Grove มาเมื่อวาน ส้มสายน้ำผึ้งกำลังออกผลเต็มต้นเลย ถ่ายรูปสวยมากและอร่อยด้วยครับ 🍊📸',
    postImage: 'https://images.unsplash.com/photo-1582979512210-99b6a53386f9',
    likes: 156,
    isVerified: false,
    comments: [
      { id: 'c1_p8', author: 'Orange Lover', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Orange', time: '20h ago', text: 'ส้มรสชาติเป็นยังไงบ้างครับ หวานไหม?' },
      { id: 'c2_p8', author: 'Photo Guru', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Photo', time: '18h ago', text: 'ถ่ายรูปสวยมากครับ แสงกำลังดีเลย' },
      { id: 'c3_p8', author: 'Trip Addict', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Trip', time: '15h ago', text: 'ค่านำเที่ยวและเก็บส้มกี่บาทคะ' },
      { id: 'c4_p8', author: 'Som Chai', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Som', time: '10h ago', text: 'อยากพาที่บ้านไปจังเลยครับ' },
      { id: 'c5_p8', author: 'Ploy', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ploy', time: '5h ago', text: 'ผลผลิตปีนี้ดูดีมากค่ะ' }
    ]
  },
  {
    id: 'p9',
    userName: 'Nana Organic',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nana',
    timeAgo: '2 days ago',
    content: 'ประกาศ: รอบส่งผักวันพุธนี้เต็มแล้วนะคะ ขอบพระคุณลูกค้าทุกท่านที่อุดหนุนผักออร์แกนิคของเราค่ะ เจอกันรอบวันศุกร์นะคะ 🙏🥕',
    postImage: null,
    likes: 88,
    isVerified: true,
    comments: [
      { id: 'c1_p9', author: 'Regular Customer', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Regular', time: '1 day ago', text: 'โอนจองรอบวันศุกร์เรียบร้อยแล้วนะคะ' },
      { id: 'c2_p9', author: 'Salad Fan', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Salad', time: '20h ago', text: 'รอบนี้มีผักคอสไหมคะ' },
      { id: 'c3_p9', author: 'Ken', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ken', time: '15h ago', text: 'รอผักสดๆ นะครับ' },
      { id: 'c4_p9', author: 'Healthy Life', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Life', time: '10h ago', text: 'ผักร้านนี้สดจริง ยืนยันค่ะ' },
      { id: 'c5_p9', author: 'Yui', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Yui', time: '5h ago', text: 'อยากได้แครอทเพิ่มค่ะ สั่งทันไหม' }
    ]
  },
  {
    id: 'p10',
    userName: 'Vegetable Hunter',
    userImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hunter',
    timeAgo: '3 days ago',
    content: 'มีใครเคยลองกินมะเขือเทศสีม่วงบ้างครับ? รสชาติต่างจากสีแดงเยอะไหม เห็นที่ Emerald Fields มีขาย กะว่าจะลองสั่งดู 🍅💜',
    postImage: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2',
    likes: 34,
    isVerified: false,
    comments: [
      { id: 'c1_p10', author: 'Emerald Fields', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emerald', time: '2 days ago', text: 'รสชาติจะหวานอมเปรี้ยวและมีสารต้านอนุมูลอิสระสูงกว่าค่ะ สนใจสั่งได้เลยนะคะ' },
      { id: 'c2_p10', author: 'New Taste', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Taste', time: '1 day ago', text: 'พึ่งเคยเห็นเลยครับ น่าลองมาก' },
      { id: 'c3_p10', author: 'Chef A', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Chef', time: '18h ago', text: 'เอามาตกแต่งจานสวยมากครับ' },
      { id: 'c4_p10', author: 'Boonta', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Boonta', time: '10h ago', text: 'ราคาต่างจากสีแดงเยอะไหมครับ' },
      { id: 'c5_p10', author: 'Ladda', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ladda', time: '2h ago', text: 'จัดมาลองแล้วค่ะ อร่อยดีค่ะ' }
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
    startTime: 'Now'
  },
  {
    id: 'l2',
    title: 'Hydroponics Lab Tour',
    farmName: 'Smart Blue Farm',
    image: 'https://images.unsplash.com/photo-1558449028-b53a39d100fc',
    viewers: '856',
    isLive: true,
    startTime: 'Now'
  },
  {
    id: 'l3',
    title: 'Morning Egg Collection',
    farmName: 'Oak Valley Poultry',
    image: 'https://images.unsplash.com/photo-1530513475970-f2cff161d5a3',
    viewers: '430',
    isLive: true,
    startTime: 'Now'
  },
  {
    id: 'l4',
    title: 'Strawberry Picking 101',
    farmName: 'Berry Paradise',
    image: 'https://images.unsplash.com/photo-1582231246203-d29630e6631b',
    viewers: '0',
    isLive: false,
    startTime: '14:00'
  },
  {
    id: 'l5',
    title: 'Bee Keeping & Honey',
    farmName: 'Honey Bee Garden',
    image: 'https://images.unsplash.com/photo-1587334274328-64186a80aeee',
    viewers: '2.1k',
    isLive: true,
    startTime: 'Now'
  },
  {
    id: 'l6',
    title: 'Mushroom Greenhouse',
    farmName: 'Shroom Station',
    image: 'https://images.unsplash.com/photo-1528511413814-162758f70043',
    viewers: '150',
    isLive: true,
    startTime: 'Now'
  },
  {
    id: 'l7',
    title: 'Vertical Farming Tech',
    farmName: 'Future Greens',
    image: 'https://images.unsplash.com/photo-1592330173432-edc51ad2f14d',
    viewers: '980',
    isLive: true,
    startTime: 'Now'
  },
  {
    id: 'l8',
    title: 'Dairy Milk Process',
    farmName: 'Happy Cow Dairy',
    image: 'https://images.unsplash.com/photo-1527153857715-3908f2bac55b',
    viewers: '0',
    isLive: false,
    startTime: '16:30'
  },
  {
    id: 'l9',
    title: 'Fish Pond Ecosystem',
    farmName: 'Aquatic Life Farm',
    image: 'https://images.unsplash.com/photo-1516233758813-a38d024919c5',
    viewers: '340',
    isLive: true,
    startTime: 'Now'
  },
  {
    id: 'l10',
    title: 'Composting Masterclass',
    farmName: 'Earth First Farm',
    image: 'https://images.unsplash.com/photo-1591193680689-d58623199836',
    viewers: '520',
    isLive: true,
    startTime: 'Now'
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
    lastLoginCode: '555456', // รหัสสำหรับ Test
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