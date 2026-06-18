import *as  SrcSvg from './src/files'
export type ISvg = keyof typeof SrcSvg

/**
 *
 */
import React from 'react'
import { ViewStyle } from 'react-native'
import { TextStyle, } from 'react-native'
interface IconProps extends ViewStyle {
    name: ISvg
    size?: number | string
    color?: string
    onPress?: Function | undefined
    style?: ViewStyle | TextStyle | undefined
    height?: number
    width?: number
}

/************************** */
export class IconSvg extends React.PureComponent<IconProps> {
    render() {
        if (!SrcSvg[this.props.name]) return <></>
        const IconView = SrcSvg[this.props.name || 'angry']
        // return <></>
        return (
            <IconView
                //@ts-ignore
                width={this.props.size ? this.props.size : 23}
                height={this.props.size ? this.props.size : 23}
                fill={this.props.color ? this.props.color : '#fff'}
                onPress={this.props.onPress}
                style={[this.props.style]}
            />
        )
    }
}
