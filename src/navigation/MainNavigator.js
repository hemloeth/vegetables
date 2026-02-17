import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, LayoutGrid, ShoppingBag, User } from 'lucide-react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/home/HomeScreen';
import CategoryScreen from '../screens/home/CategoryScreen';
import AllCategoriesScreen from '../screens/categories/AllCategoriesScreen';
import CartScreen from '../screens/cart/CartScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import MyOrdersScreen from '../screens/profile/MyOrdersScreen';
import SavedAddressesScreen from '../screens/profile/SavedAddressesScreen';
import NotificationsScreen from '../screens/profile/NotificationsScreen';
import SettingsScreen from '../screens/profile/SettingsScreen';
import OrderDetailScreen from '../screens/profile/OrderDetailScreen';
import AddEditAddressScreen from '../screens/profile/AddEditAddressScreen';
import AddressScreen from '../screens/checkout/AddressScreen';
import OrderStatusScreen from '../screens/orders/OrderStatusScreen';

import { useCart } from '../context/CartContext';
import colors from '../theme/colors';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// 1. Home Stack
const HomeStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="HomeMain" component={HomeScreen} />
        <Stack.Screen name="Category" component={CategoryScreen} />
    </Stack.Navigator>
);

// 2. Categories Stack
const CategoriesStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="AllCategories" component={AllCategoriesScreen} />
        <Stack.Screen name="Category" component={CategoryScreen} />
    </Stack.Navigator>
);

// 3. Cart Stack
const CartStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="CartMain" component={CartScreen} />
        <Stack.Screen name="Address" component={AddressScreen} />
        <Stack.Screen name="OrderStatus" component={OrderStatusScreen} />
    </Stack.Navigator>
);

// 4. Profile Stack
const ProfileStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="ProfileMain" component={ProfileScreen} />
        <Stack.Screen name="MyOrders" component={MyOrdersScreen} />
        <Stack.Screen name="SavedAddresses" component={SavedAddressesScreen} />
        <Stack.Screen name="Notifications" component={NotificationsScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="OrderDetail" component={OrderDetailScreen} />
        <Stack.Screen name="AddEditAddress" component={AddEditAddressScreen} />
    </Stack.Navigator>
);

const MainNavigator = () => {
    const { totalItems } = useCart();

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textSecondary,
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '600',
                    marginBottom: 10,
                },
                tabBarStyle: {
                    height: 70,
                    backgroundColor: colors.surface,
                    borderTopWidth: 0,
                    elevation: 15,
                    paddingTop: 8,
                    paddingBottom: 10,
                    shadowColor: colors.primary, // Green-tinted shadow
                    shadowOffset: { width: 0, height: -4 },
                    shadowOpacity: 0.15,
                    shadowRadius: 10,
                },
                tabBarShowLabel: true,
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '600',
                    marginBottom: 5,
                },
                tabBarIcon: ({ color, focused }) => {
                    const size = focused ? 24 : 22;
                    if (route.name === 'Home') return <Home size={size} color={color} />;
                    if (route.name === 'Categories') return <LayoutGrid size={size} color={color} />;
                    if (route.name === 'Cart') return <ShoppingBag size={size} color={color} />;
                    if (route.name === 'Profile') return <User size={size} color={color} />;
                },
            })
            }
        >
            <Tab.Screen name="Home" component={HomeStack} />
            <Tab.Screen name="Categories" component={CategoriesStack} />
            <Tab.Screen
                name="Cart"
                component={CartStack}
                options={{
                    tabBarBadge: totalItems > 0 ? totalItems : null,
                    tabBarBadgeStyle: {
                        backgroundColor: colors.primary,
                        color: colors.surface,
                        fontSize: 10,
                        fontWeight: '700',
                    }
                }}
            />
            <Tab.Screen name="Profile" component={ProfileStack} />
        </Tab.Navigator >
    );
};

export default MainNavigator;
