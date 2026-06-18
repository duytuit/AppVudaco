import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TextProps,
  ViewProps,
  View,
} from 'react-native'
import React from 'react'
import { Colors } from '@assets/colors'
import { goBack } from '@navigation/rootNavigation'
import { IconApp } from '@components'
const PADDING_HORIZONTAL = 10
const PADDING_LEFT = 8
const PADDING_RIGHT = 8
const SIZE_ICON = 26
export type IHeader = {
  title?: string,
  style?: ViewProps,
  leftIcon?: string,
  leftColor?: string,
  rightColor?: string
  rightIcon?: string,
  leftPress?: () => void,
  rightPress?: () => void,
  leftComponent?: () => React.ReactNode
  rightComponent?: () => React.ReactNode
  titleComponent?: () => React.ReactNode
  leftBack?: boolean
  rightPosition?: ViewProps['style']
  visible?: boolean
}
const defaultProps: IHeader = {
  title: '',
  style: {},
  leftIcon: '',
  leftColor: '#fff',
  rightColor: '#fff',
  rightIcon: '',
  leftPress: () => { },
  rightPress: () => { },
}

const Header = (props: IHeader) => {
  const {
    title = '',
    style,
    leftIcon,
    leftColor = defaultProps.leftColor,
    rightColor = defaultProps.rightColor,
    rightIcon,
    leftPress,
    rightPress,
    leftComponent,
    rightComponent,
    titleComponent,
    rightPosition,
    leftBack,
    visible
  } = props
  const renderTitle = () => {
    if (titleComponent) return titleComponent()
    return (
      <Text numberOfLines={1} style={[styles.text]} >
        {title}
      </Text>
    )
  }
  const renderRight = () => {
    if (rightComponent)
      return (
        <View style={[styles.boxRight, rightPosition]} >
          {rightComponent()}
        </View>
      )
    if (rightIcon && rightPress) return (
      <TouchableOpacity
        style={styles.boxRight}
        onPress={rightPress}>
        <IconApp
          name={rightIcon}
          size={SIZE_ICON}
          color={leftColor}
        />
      </TouchableOpacity>
    )
    return null
  }
  const renderLeft = () => {
    if (leftComponent) return leftComponent()
    if (leftBack) return (
      <TouchableOpacity
        style={styles.boxLeft}
        onPress={goBack}>
        <IconApp
          name={'chevron-back-outline'}
          size={SIZE_ICON}
          color={rightColor}
          alignSelf='auto'
        />
      </TouchableOpacity>
    )
    if (leftIcon && leftPress) return (
      <TouchableOpacity
        style={styles.boxLeft}
        onPress={leftPress}>
        <IconApp
          name={leftIcon}
          size={SIZE_ICON}
          color={rightColor}
        />
      </TouchableOpacity>
    )
    return null
  }
  if (visible === false) return null
  return (
    <View style={[styles.container, style]}>
      {renderLeft()}
      {renderTitle()}
      {renderRight()}
    </View>
  )
}
export default Header

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors('primary'),
  },
  boxLeft: {
    padding: 8,
    position: 'absolute',
    left: PADDING_HORIZONTAL ? PADDING_HORIZONTAL : PADDING_LEFT,
  },
  boxRight: {
    padding: 8,
    position: 'absolute',
    right: PADDING_HORIZONTAL ? PADDING_HORIZONTAL : PADDING_RIGHT,
  },
  text: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    width: '70%',
    textAlign: 'center',
  },
})