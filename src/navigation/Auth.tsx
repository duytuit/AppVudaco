import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as  AuthScreen from '../screens/Auth/index'
const { Screen, Navigator } = createNativeStackNavigator();
export type AuthScreenName = keyof typeof AuthScreen;
export default function Auth() {
    return (
        <Navigator screenOptions={{ headerShown: false }} initialRouteName='ScreenLogin'>
            {Object.entries(AuthScreen).map(([name, component]) => (
                <Screen key={name} component={component as never} name={name} />
            ))}
        </Navigator>
    );
}
