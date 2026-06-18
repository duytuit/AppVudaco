import React from 'react'
import { Image, StyleSheet, TouchableOpacity, ViewStyle, TouchableWithoutFeedbackProps, ImageProps as RNImageProps } from 'react-native'
import ImageFille from './src/files'



export type ImageName = keyof typeof ImageFille
export type IImage = keyof typeof ImageFille
export const Images = (name: ImageName) => ImageFille[name]
export const ImageFilles = ImageFille


interface ImageProps extends TouchableWithoutFeedbackProps {
  name: ImageName
  size?: number | string
  color?: string
  style?: RNImageProps['style']
  containerStyle?: ViewStyle
  height?: number
  width?: number
  margin?: number
  margin5?: boolean
}
/************************** */
export default class IconImg extends React.PureComponent<ImageProps> {
  render() {

    if (!ImageFille[this.props.name]) return <></>
    const source = ImageFille[this.props.name]
    if (!source) return null
    if (typeof this.props.onPress == 'function') {
      return (
        <TouchableOpacity
          onPress={this.props.onPress}
          style={
            [
              { margin: this.props.margin5 ? 5 : undefined },
              { ...this.props.margin && { margin: this.props.margin } },

              styles.shadow,
              this.props.containerStyle,
            ]} >
          <Image
            source={source}
            style={
              [{
                width: Number(this.props.size),
                height: Number(this.props.size),
                resizeMode: 'contain'
              },
              this.props.style
              ]}
          />
        </TouchableOpacity >
      )
    }
    return (
      <Image
        source={source}
        style={
          [{
            width: Number(this.props.size),
            height: Number(this.props.size),
            resizeMode: 'contain'
          },
          this.props.style
          ]}
      />
    )
  }
}
const styles = StyleSheet.create({
  shadow: {
    elevation: 5,
    shadowOffset: {
      width: 3,
      height: 5,
    },
    shadowOpacity: 0.5,
  },
})