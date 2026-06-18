import React, { use, useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as  AppScreen from '../screens/index'
import BottomTab from './BottomTab';
import { Keyboard, Platform } from 'react-native';
const { Screen, Navigator } = createNativeStackNavigator();
export type AppScreenName = keyof typeof AppScreen | "BottomTab";

import { useApp } from '@stores/app';
import { useMessageFirebase } from '@services/notification';



export default function App() {
    useMessageFirebase()
    useEffect(() => {
        console.info('[App]', 'useEffect')
        
        const keyboardDidShow = Keyboard.addListener('keyboardDidShow', (e) => {
            if (e.startCoordinates && e.startCoordinates?.height > 0 && e.endCoordinates?.height > 0) {
                if (e.startCoordinates.height > e.endCoordinates.height) {
                    useApp.getState().setKeyboard(false)
                }
                else {
                    useApp.getState().setKeyboard(true)
                }
            }

        });
        const keyboardDidHide = Keyboard.addListener('keyboardDidHide', () => {
            useApp.getState().setKeyboard(false)
        });

        return () => {
            keyboardDidShow.remove();
            keyboardDidHide.remove();
        };
    }, []);
    return (
        <Navigator screenOptions={{ headerShown: false }} initialRouteName='BottomTab' >
            <Screen component={BottomTab} name={'BottomTab'} />
            {(Object.entries(AppScreen)).map(([name, component]) => (
                <Screen key={name} component={component as never} name={name} />
            ))}
        </Navigator>
    );
} 