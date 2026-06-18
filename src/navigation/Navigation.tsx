import React, { useEffect, useRef } from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { navigationRef } from './rootNavigation'
import App from './App'
import Auth from './Auth'
import Splash from './Splash'
import { __APP__ } from '@api/constants'
import { useApp } from '@stores/app'
export default function Navigation() {
  const { state } = useApp()
  const routeNameRef = useRef<any>(null);
  return (
    <NavigationContainer
      ref={navigationRef}
      onStateChange={() => {
        const previousRouteName = routeNameRef.current;
        const currentRouteName = navigationRef.current?.getCurrentRoute()?.name;
        if (previousRouteName !== currentRouteName) {
          useApp.getState().setScreenName(currentRouteName || '')
        }
        routeNameRef.current = currentRouteName;
      }}
    >
      {state == __APP__.SPLASH && <Splash />}
      {state == __APP__.APP && <App />}
      {state == __APP__.AUTH && <Auth />}
    </NavigationContainer>
  )
}
