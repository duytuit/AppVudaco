import React, { useMemo } from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import * as  AppScreen from '../screens/index'
import { Colors } from '@assets/colors'
import CustomTabBar from './CustomTabBar'
import { useUser } from '@stores/user'
import { Permission } from '@services/Permission'
import { IPermisison } from '@api/ApiType'
const { Screen, Navigator } = createBottomTabNavigator();

export type BottomHomeProp = Partial<{
    component: any
    name: string
    title: string
    icon: string
    iconInactive: string
    type: any
    status: boolean
}>
const Bottoms = {
    // Trang chủ / Tổng quan
    ScreenHome: {
        component: AppScreen.ScreenHome,
        name: 'ScreenHome',
        title: 'Trang chủ',
        type: 'Ionicons',
        icon: 'home',
        iconInactive: 'home-outline',
        permission: []
    },
    // Chuyến đi (Danh sách đơn hàng/chuyến xe)
    ScreenTrip: {
        component: AppScreen.ScreenTrip,
        name: 'ScreenTrip',
        title: 'Chuyến đi',
        type: 'Ionicons',
        icon: 'subway', // hoặc 'car-sport' / 'map'
        iconInactive: 'subway-outline',
        permission: ['dieuxe', 'quanly', 'laixe', 'vanphong']
    },
    // Nghỉ ngơi (Dành cho tài xế báo nghỉ)
    ScreenRest: {
        component: AppScreen.ScreenRest,
        name: 'ScreenRest',
        title: 'Nghỉ phép',
        type: 'Ionicons',
        icon: 'bed',
        iconInactive: 'bed-outline',
        permission: []
    },
    // Điều chuyển (Chuyển xe/Chuyển hàng như trong ảnh của bạn)
    ScreenTransfer: {
        component: AppScreen.ScreenTransfer,
        name: 'ScreenTransfer',
        title: 'Điều Xe',
        type: 'Ionicons',
        icon: 'swap-horizontal',
        iconInactive: 'swap-horizontal-outline',
        permission: ['dieuxe', 'quanly']
    },
    // Lương / Thu nhập
    ScreenWage: {
        component: AppScreen.ScreenWage,
        name: 'ScreenWage',
        title: 'Lương',
        type: 'Ionicons',
        icon: 'wallet',
        iconInactive: 'wallet-outline',
        permission: []
    },
    // Hồ sơ cá nhân
    ScreenProfile: {
        component: AppScreen.ScreenProfile,
        name: 'ScreenProfile',
        title: 'Tài khoản',
        type: 'Ionicons',
        icon: 'person',
        iconInactive: 'person-outline',
        permission: []
    },
}
export default function BottomTab() {
    const { token, user } = useUser()
    const DATA_BOTTOM = useMemo(() => {
        return [
            Bottoms.ScreenHome,
            Bottoms.ScreenTrip,
            Bottoms.ScreenWage,
            Bottoms.ScreenProfile
        ]
        // .filter(e => Permission.isService(e.permission as IPermisison[]))
    }, [token, user])

    return (
        <Navigator
            initialRouteName={Bottoms.ScreenHome.name}
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: Colors('primary'),
                tabBarInactiveTintColor: Colors('tabar_inactive'),
                tabBarShowLabel: false,
                // keyboardHidesTabBar: true,
                tabBarHideOnKeyboard: true,

            }}

            tabBar={(props) => <CustomTabBar   {...props} data={DATA_BOTTOM} />}
        >
            {DATA_BOTTOM.map(({ component, icon, name, type, title }, key) => (
                <Screen
                    key={key}
                    component={component}
                    name={name as string}
                />
            ))}
        </Navigator>
    )
}
