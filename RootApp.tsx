/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import { StatusBar, useColorScheme } from 'react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import SliverChartScreen from './src/screens/SliverChartScreen';
import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {
  createBottomTabNavigator,
  createBottomTabScreen,
} from '@react-navigation/bottom-tabs';
/**
 * Sử dụng bộ icon Ionicons làm ví dụ
 * https://oblador.github.io/react-native-vector-icons/
 */
// @ts-ignore
import Ionicons from 'react-native-vector-icons/Ionicons';
import SettingScreen from './src/screens/SettingScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import ActivityDetailScreen from './src/screens/ActivityDetailScreen';
import StockScreen from './src/screens/StockScreen';
import HomeScreen from './src/screens/HomeScreen';
import BankConfigScreen from './src/screens/BankConfigScreen';
import LodeScreen from './src/screens/LodeScreen';
import BankQrScreen from './src/screens/BankQrScreen';
import FlashMessage from "react-native-flash-message";
import EcomScreen from './src/screens/EcomScreen';
import OrderActionScreen from './src/screens/OrderActionScreen';
import OrderDetailScreen from './src/screens/OrderDetailScreen';
import InvoidForm from './src/screens/InvoidForm';
import StockManageScreen from './src/screens/StockManageScreen';
import { navigationRef } from './src/hooks/useAppNavigate';

const queryClient = new QueryClient();

const SettingStack = createNativeStackNavigator({
  initialRouteName: 'SettingPage',
  screens: {
    SettingPage: {
      screen: SettingScreen,
      options: {
        title: 'Cài đặt'
      }
    },
    DashboardPage: {
      screen: DashboardScreen,
      options: {
        title: 'Hoạt động'
      }
    },
    ActivityDetailPage: {
      screen: ActivityDetailScreen,
      options: {
        title: 'Chi tiết hoạt động'
      }
    },
    StockPage: {
      screen: StockScreen,
      options: {
        title: 'Kho',
        headerShown: false,
        // tabBarStyle: { display: 'none' }, // chua chajy
      },
    },
    LodePage: {
      screen: LodeScreen,
      options: {
        title: 'Xổ số miền bắc',
      }
    },
    EcomPage: {
      screen: EcomScreen,
      options: {
        title: 'E-commerce',
        // headerShown: false,
      }
    },
    OrderActionPage: {
      screen: OrderActionScreen,
      options: {
        title: 'Thêm hoạt động',
        // headerShown: false, // ẩn header của màn hình hiện tại👈
      }
    },
    OrderDetailPage: {
      screen: OrderDetailScreen,
      options: {
        title: 'Chi tiết đơn hàng',
        // headerShown: false, // ẩn header của màn hình hiện tại👈
      }
    },
    InvoidPage: {
      screen: InvoidForm,
      options: {
        title: 'Nội dung hoạt động',
      }
    },
    StockManagePage: {
      screen: StockManageScreen,
      options: {
        title: 'Quản lý hàng',
      }
    },
  },
});

const HomeStack = createNativeStackNavigator({
  initialRouteName: 'HomePage',
  screens: {
    HomePage: {
      screen: HomeScreen,
      options: {
        title: 'Trang chủ'
      }
    },
    BankConfigPage: {
      screen: BankConfigScreen,
      options: {
        title: 'Cấu hình ngân hàng'
      }
    },
    BankQrPage: {
      screen: BankQrScreen,
      options: {
        title: 'Chi tiết QR'
      }
    }
  },
  screenOptions: {
    // headerShown: false, // 👈 Thêm dòng này để ẩn header của TẤT CẢ các màn hình trong Stack này
  },
});

const MyTabs = createBottomTabNavigator({
  initialRouteName: 'Home',
  screens: {
    Home: createBottomTabScreen({
      screen: HomeStack,
      options: {
        // title: 'Trang chủ',
        headerTransparent: true,
        headerShown: false,
        headerShadowVisible: false,
        headerStyle: {
          backgroundColor: 'transparent',
        },
      }
    }),
    App: createBottomTabScreen({
      screen: SliverChartScreen,
      options: {
        // headerTransparent: true,
        headerStyle: {
          backgroundColor: 'transparent', // Làm trong suốt nền header
        },
        headerShown: false,
        headerShadowVisible: false, // Xóa bỏ đường viền/đổ bóng phía dưới header (v6/v7)
        // headerTintColor: '#fff',     // Đổi màu chữ và nút Back sang màu trắng để nổi bật trên nền tối
      }
    }),
    Setting: createBottomTabScreen({
      screen: SettingStack,
      options: {
        // title: 'Cài đặt',
        headerStyle: {
          backgroundColor: 'transparent',
        },
        headerShown: false,
        headerShadowVisible: false, // Xóa bỏ đường viền/đổ bóng phía dưới header (v6/v7)
        // headerTransparent: true  // Làm trong suốt nền header, cũng như chuyển về là absolute
      }
    }),
  },
  screenOptions: ({ route }) => {
    return {
      tabBarStyle: {
        position: 'absolute',     // Bắt buộc: Đẩy nội dung màn hình tràn xuống dưới tab bar
        backgroundColor: 'transparent', // Làm trong suốt nền tab bar
        borderTopWidth: 0,        // Xóa đường viền phía trên (iOS)
        elevation: 0,             // Xóa bóng đổ/độ nổi (Android)
      },

      tabBarIcon: ({ focused, color, size }) => {
        let iconName;

        if (route.name === 'Home') {
          iconName = focused ? 'home' : 'home-outline';
        } else if (route.name === 'App') {
          iconName = focused ? 'star' : 'star';
        } else {
          iconName = focused ? 'settings' : 'settings-outline';
        }

        // Trả về component icon tương ứng
        return <Ionicons name={iconName} size={size} color={color} />;
      },
      tabBarActiveTintColor: '#1E90FF',   // Màu icon khi đang chọn
      tabBarInactiveTintColor: 'black',    // Màu icon khi không chọn
      tabBarShowLabel: false,
      headerShown: false,
    }
  }
});

const Navigation = createStaticNavigation(MyTabs);

function RootApp() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <QueryClientProvider client={queryClient}>
      <StatusBar translucent={true} backgroundColor="transparent" barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <GestureHandlerRootView>
        <Navigation ref={navigationRef} />
      </GestureHandlerRootView>
      <FlashMessage position="top" />
    </QueryClientProvider>
  );
}

// Sửa lỗi khoảng trắng xuất hiện trùng lặp trên tiêu đề (nó là của stack header) chỉ bị với tab đầu tiên khi mở app
// dùng: <StatusBar translucent={true} backgroundColor="transparent" barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

export default RootApp;
