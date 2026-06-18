import * as React from 'react'
import { NavigationContainerRef, StackActions } from '@react-navigation/native'
import { AppScreenName } from './App'
import { AuthScreenName } from './Auth'
import { RootStackParamList } from './RootStackParamList';
export type Tutorials = AppScreenName | AuthScreenName


export const isReadyRef = React.createRef()
export const navigationRef = React.createRef<NavigationContainerRef<any>>()

export function goBack() {
  navigationRef.current?.goBack()
}
export function replace<K extends keyof RootStackParamList>(name: K, params: RootStackParamList[K] = {} as RootStackParamList[K]) {
  navigationRef.current?.dispatch(StackActions.replace(name, params))
}
export function popToTop() {
  navigationRef.current?.dispatch(StackActions.popToTop())
}
export function getCurrentRoute() {
  return navigationRef.current?.getCurrentRoute()
}
export const drawerRef = React.createRef<any>()
export function openDrawer() { drawerRef.current?.openDrawer() }
export function closeDrawer() { drawerRef.current?.closeDrawer() }

export const navigation = navigationRef.current
export function navigate<K extends keyof RootStackParamList>(
  name: K,
  params: RootStackParamList[K] = {} as RootStackParamList[K]
) {
  navigationRef.current?.navigate<any>(name, params);
}
