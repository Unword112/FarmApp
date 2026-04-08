import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { View } from 'react-native';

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

// Seller Screens
import SellerHomeScreen from './components/seller/HomeScreen';
import LiveSetupScreen from './components/seller/LiveSetupScreen';
import SellProduceScreen from './components/seller/SellProduceScreen';
import DealManagementScreen from './components/seller/DealManagementScreen';
import SaleConfirmedScreen from './components/seller/SaleConfirmedScreen';
import SellerChatScreen from './components/seller/ChatScreen';
import SellerProfileScreen from './components/seller/ProfileScreen';
import SellerSettingsScreen from './components/seller/SettingsScreen';

export default function App() {
  const [screen, setScreen] = useState('Login');

  const navigate = (screenName) => setScreen(screenName);

  const renderScreen = () => {
    switch (screen) {
      // Buyer
      case 'Login':            return <LoginScreen navigate={navigate} />;
      case 'SignUp':           return <SignUpScreen navigate={navigate} />;
      case 'BuyerHome':        return <BuyerHomeScreen navigate={navigate} />;
      case 'Social':           return <SocialScreen navigate={navigate} />;
      case 'LiveView':         return <LiveViewScreen navigate={navigate} />;
      case 'CreatePost':       return <CreatePostScreen navigate={navigate} />;
      case 'Marketplace':      return <MarketplaceScreen navigate={navigate} />;
      case 'Checkout':         return <CheckoutScreen navigate={navigate} />;
      case 'GroupCheckout':    return <GroupCheckoutScreen navigate={navigate} />;
      case 'MyOrders':         return <MyOrdersScreen navigate={navigate} />;
      case 'Discussion':       return <DiscussionScreen navigate={navigate} />;
      case 'BuyerChat':        return <BuyerChatScreen navigate={navigate} />;
      case 'ReviewOrder':      return <ReviewOrderScreen navigate={navigate} />;
      case 'GroupOrderStatus': return <GroupOrderStatusScreen navigate={navigate} />;
      case 'OrderDetails':     return <OrderDetailsScreen navigate={navigate} />;
      case 'BuyerProfile':     return <BuyerProfileScreen navigate={navigate} />;
      case 'BuyerSettings':    return <BuyerSettingsScreen navigate={navigate} />;
      case 'OrderStatus':      return <OrderStatusScreen navigate={navigate} />;

      // Seller
      case 'SellerHome':       return <SellerHomeScreen navigate={navigate} />;
      case 'LiveSetup':        return <LiveSetupScreen navigate={navigate} />;
      case 'SellProduce':      return <SellProduceScreen navigate={navigate} />;
      case 'DealManagement':   return <DealManagementScreen navigate={navigate} />;
      case 'SaleConfirmed':    return <SaleConfirmedScreen navigate={navigate} />;
      case 'SellerChat':       return <SellerChatScreen navigate={navigate} />;
      case 'SellerProfile':    return <SellerProfileScreen navigate={navigate} />;
      case 'SellerSettings':   return <SellerSettingsScreen navigate={navigate} />;

      default: return <LoginScreen navigate={navigate} />;
    }
  };

  return (
    <View style={{ flex: 1, paddingTop: 44 }}>
      <StatusBar style="dark" />
      {renderScreen()}
    </View>
  );
}
