import { init } from '@api/init'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
const { Screen, Navigator } = createNativeStackNavigator()
import React, { useEffect } from 'react'
import { requestPermission } from '@api/requestPermission'
import { ActivityIndicator } from 'react-native';
import { Block } from 'ui-rn';
export default function Splash() {

    return (
        <Navigator screenOptions={{ headerShown: false }}>
            <Screen name={'SplashScreen'} component={SplashScreen} />
        </Navigator>
    )
}

export function SplashScreen() {
    useEffect(() => {
        init()
        // RNSplashScreen.hide()
        requestPermission()
    }, [])
    return (
        <Block flex1 mid>
            {/* <LoadingType.BallIndicator color='#4481EB' size={50} /> */}
            <ActivityIndicator size="large" color="#4481EB" />
        </Block>
    )
}
