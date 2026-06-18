import React from 'react';
import SafeAreaView, { ForceInsetProp } from 'react-native-safe-area-view';
import { Platform, StyleProp, ViewStyle } from 'react-native';
import { COLORS } from '@assets/colors';
export interface ILayout {
  children?: any;
  forceInset?: ForceInsetProp;
  forceInsetBot?: ForceInsetProp;
  styleBot?: StyleProp<ViewStyle> | undefined;
  style?: StyleProp<ViewStyle> | undefined;
  isBack?: boolean;
  disable?: boolean;
  primary?: boolean;
  bottomInset?: boolean;

}
export default function Layout({
  children,
  forceInset = { top: 'always', horizontal: 'never', bottom: 'never' },
  forceInsetBot = { vertical: 'never' },
  styleBot,
  style,
  disable,
  primary,
  bottomInset
}: ILayout) {
  if (disable) return <>{children}</>;
  return (
    <SafeAreaView
      style={[
        {
          flex: 1,
        },
        style,
        primary && {
          backgroundColor: COLORS.primary
        }
      ]}
      forceInset={forceInset}
    >
      <SafeAreaView
        style={[
          {
            flex: 1,
            backgroundColor: 'white'
          },
          styleBot,
        ]}
        forceInset={{ ...bottomInset && { vertical: 'never', bottom: 'always' }, ...forceInsetBot }}
      >
        {children}
      </SafeAreaView>
    </SafeAreaView >
  );
}
