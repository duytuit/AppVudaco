import { IconApp } from '@components';
import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity, Text, Platform, UIManager, LayoutAnimation, StatusBar } from 'react-native';
import { BottomHomeProp } from './BottomTab';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
if (Platform.OS === 'android') {
    if (UIManager.setLayoutAnimationEnabledExperimental) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
    }
}
import SafeAreaView from 'react-native-safe-area-view'
import { Keyboard } from 'react-native';



const HEIGHT = 50
const CustomTabBar = ({ state, descriptors, navigation, data }: BottomTabBarProps & { data: BottomHomeProp[] }) => {
    const [height, setHeight] = useState(HEIGHT)
    const [visible, setVisible] = useState(true)
    useEffect(() => {
        let keyboardEventListeners: any[]
        if (Platform.OS === 'android') {
            keyboardEventListeners = [
                Keyboard.addListener('keyboardDidShow', () => setVisible(false)),
                Keyboard.addListener('keyboardDidHide', () => setVisible(true))
            ];
        }
        return () => {
            keyboardEventListeners && keyboardEventListeners.forEach((eventListener) => eventListener.remove());
        }
    }, [])
    if (!visible) return null
    return (
        <SafeAreaView forceInset={{ bottom: "always" }} style={{ backgroundColor: 'white' }} >
            <View style={{ flexDirection: 'row', height: height, backgroundColor: 'white' }}>
                {state.routes.map((route, index) => {
                    const { options } = descriptors[route.key];
                    const item = data[index]
                    // console.debug('route', data[index])
                    const label =
                        options.tabBarLabel !== undefined
                            ? options.tabBarLabel
                            : options.title !== undefined
                                ? options.title
                                : route.name;

                    const isFocused = state.index === index;
                    const color = isFocused ? options.tabBarActiveTintColor : options.tabBarInactiveTintColor
                    const icon = isFocused ? item.icon : item.iconInactive
                    const onPress = () => {
                        // const event = navigation.emit({
                        //     type: 'tabPress',
                        //     target: route.key,
                        // });

                        if (!isFocused) {
                            // if (index == 1) {
                            //     navigation.navigate('ScreenNote')
                            //     return
                            // }
                            navigation.navigate(route.name);
                        }
                    };

                    return (
                        <TouchableOpacity
                            key={index}
                            accessibilityRole="button"
                            // accessibilityStates={isFocused ? ['selected'] : []}
                            accessibilityLabel={options.tabBarAccessibilityLabel}
                            // testID={options.tabBarTestID}
                            onPress={onPress}
                            style={{ flex: 1, alignItems: 'center', justifyContent: 'center', borderTopWidth: 0.2, borderColor: '#ddd' }}
                        >
                            <IconApp type={item.type} name={icon} size={23} color={color} />
                            <Text style={{ fontSize: 14, color }} >{item.title}</Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </SafeAreaView>
    );
};

export default CustomTabBar;