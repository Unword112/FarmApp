import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { UserProvider } from './context/UserContext';
import { supabase } from './lib/supabase';

// ทดสอบการเชื่อมต่อ Supabase
supabase.from('users').select('count').then(({ error }) => {
  if (error) console.log('❌ Supabase เชื่อมไม่ได้:', error.message);
  else console.log('✅ Supabase เชื่อมต่อสำเร็จ!');
});
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Buyer Screens
import LoginScreen from './components/buyer/LoginScreen';
import SignUpScreen from './components/buyer/SignUpScreen';
import BuyerHomeScreen from './components/buyer/HomeScreen';
import SocialScreen from './components/buyer/SocialScreen';
import LiveViewScreen from './components/buyer/LiveViewScreen';
import CreatePostScreen from './components/buyer/CreatePostScreen';
import MarketplaceScreen from './components/buyer/MarketplaceScreen';
import CheckoutScreen from './components/buyer/CheckoutScreen';
import GroupCheckoutScreen from './components/buyer/GroupCheckoutScreen';
import MyOrdersScreen from './components/buyer/MyOrdersScreen';
import DiscussionScreen from './components/buyer/DiscussionScreen';
import BuyerChatScreen from './components/buyer/ChatScreen';
import ReviewOrderScreen from './components/buyer/ReviewOrderScreen';
import GroupOrderStatusScreen from './components/buyer/GroupOrderStatusScreen';
import OrderDetailsScreen from './components/buyer/OrderDetailsScreen';
import BuyerProfileScreen from './components/buyer/ProfileScreen';
import BuyerSettingsScreen from './components/buyer/SettingsScreen';
import OrderStatusScreen from './components/buyer/OrderStatusScreen';

// Shared Screens
import NotificationScreen from './components/shared/NotificationScreen';
import ConversationsScreen from './components/shared/ConversationsScreen';

// Seller Screens
import SellerHomeScreen from './components/seller/HomeScreen';
import LiveSetupScreen from './components/seller/LiveSetupScreen';
import LiveStreamingScreen from './components/seller/LiveStreamingScreen';
import SellProduceScreen from './components/seller/SellProduceScreen';
import ManageProductsScreen from './components/seller/ManageProductsScreen';
import DealManagementScreen from './components/seller/DealManagementScreen';
import SaleConfirmedScreen from './components/seller/SaleConfirmedScreen';
import SellerChatScreen from './components/seller/ChatScreen';
import SellerProfileScreen from './components/seller/ProfileScreen';
import SellerSettingsScreen from './components/seller/SettingsScreen';

// สร้างตัวแปร Stack สำหรับจัดการหน้าจอ
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
    <UserProvider>
    <NavigationContainer>
      <StatusBar style="dark" />
      
      <Stack.Navigator 
        initialRouteName="Login" // กำหนดหน้าแรกที่เปิดแอปมาเจอ
        screenOptions={{ headerShown: false }} // ซ่อน Header ของระบบเพื่อให้ UI คุณเหมือนเดิม
      >
        {/* Auth */}
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />

        {/* Buyer Screens */}
        <Stack.Screen name="BuyerHome" component={BuyerHomeScreen} />
        <Stack.Screen name="Social" component={SocialScreen} />
        <Stack.Screen name="LiveView" component={LiveViewScreen} />
        <Stack.Screen name="CreatePost" component={CreatePostScreen} />
        <Stack.Screen name="Marketplace" component={MarketplaceScreen} />
        <Stack.Screen name="Checkout" component={CheckoutScreen} />
        <Stack.Screen name="GroupCheckout" component={GroupCheckoutScreen} />
        <Stack.Screen name="MyOrders" component={MyOrdersScreen} />
        <Stack.Screen name="Discussion" component={DiscussionScreen} />
        <Stack.Screen name="BuyerChat" component={BuyerChatScreen} />
        <Stack.Screen name="ReviewOrder" component={ReviewOrderScreen} />
        <Stack.Screen name="GroupOrderStatus" component={GroupOrderStatusScreen} />
        <Stack.Screen name="OrderDetails" component={OrderDetailsScreen} />
        <Stack.Screen name="BuyerProfile" component={BuyerProfileScreen} />
        <Stack.Screen name="BuyerSettings" component={BuyerSettingsScreen} />
        <Stack.Screen name="OrderStatus" component={OrderStatusScreen} />
        <Stack.Screen name="Notifications" component={NotificationScreen} />
        <Stack.Screen name="Conversations" component={ConversationsScreen} />

        {/* Seller Screens */}
        <Stack.Screen name="SellerHome" component={SellerHomeScreen} />
        <Stack.Screen name="LiveSetup" component={LiveSetupScreen} />
        <Stack.Screen name="LiveStreaming" component={LiveStreamingScreen} />
        <Stack.Screen name="SellProduce" component={SellProduceScreen} />
        <Stack.Screen name="ManageProducts" component={ManageProductsScreen} />
        <Stack.Screen name="DealManagement" component={DealManagementScreen} />
        <Stack.Screen name="SaleConfirmed" component={SaleConfirmedScreen} />
        <Stack.Screen name="SellerChat" component={SellerChatScreen} />
        <Stack.Screen name="SellerProfile" component={SellerProfileScreen} />
        <Stack.Screen name="SellerSettings" component={SellerSettingsScreen} />
      </Stack.Navigator>

    </NavigationContainer>
    </UserProvider>
    </SafeAreaProvider>
  );
}