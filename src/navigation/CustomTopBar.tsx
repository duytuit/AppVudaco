import { MaterialTopTabBarProps } from '@react-navigation/material-top-tabs';
import React, { Component } from 'react';
import { TextProps } from 'react-native';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
type State = {
}
type Props = {
    titleStyle?: TextProps['style']
    countStyle?: TextProps['style']
}
export default class CustomTopBar extends Component<MaterialTopTabBarProps & Props, State> {
    render() {
        const { state, descriptors, navigation } = this.props
        return (
            <View style={styles.viewTabBar}>
                {state.routes.map((route, index) => {
                    const { options } = descriptors[route.key];
                    const label =
                        options.tabBarLabel !== undefined
                            ? options.tabBarLabel
                            : options.title !== undefined
                                ? options.title
                                : route.name;

                    const isFocused = state.index === index;

                    const onPress = () => {
                        const event = navigation.emit({
                            type: 'tabPress',
                            target: route.key,
                        } as any);
                        //@ts-ignore
                        if (!isFocused && !event.defaultPrevented) {
                            navigation.navigate(route.name);
                        }
                    };
                    const onLongPress = () => {
                        navigation.emit({
                            type: 'tabLongPress',
                            target: route.key,
                        });
                    };

                    return (
                        <ItemTab
                            key={index}
                            active={isFocused}
                            onPress={onPress}
                            onLongPress={onLongPress}
                            title={label}
                            titleStyle={this.props.titleStyle}
                            countStyle={this.props.countStyle}
                        />
                    );
                })}
            </View>

        )
    }
}
const Badge = () => null

const ItemTab = ({ title, active, onPress, titleStyle }: any) => {
    const color = active ? "#4481EB" : '#4C5264'
    const bottomWidth = active ? 3 : 0
    return (
        <TouchableOpacity style={[styles.barActive, { borderBottomWidth: bottomWidth, borderColor: color }]} onPress={onPress}>
            <Text style={[styles.textBarActive, { color: color }, titleStyle]}>{`${title}`}</Text>
            <Badge />
        </TouchableOpacity >
    )
}
const styles = StyleSheet.create({
    viewTabBar: {
        flexDirection: 'row',
        // borderBottomColor: '#4C5264',
        height: 45,
        backgroundColor: 'white',
        borderBottomWidth: 0.5,
        borderColor: '#ddd'
    },
    barActive: {
        height: 45,
        flex: 1,
        borderBottomWidth: 3,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    textBarActive: {
        fontSize: 14,
        fontWeight: '500',
        marginRight: 5,
        textAlign: 'center'
    },
    icBar: {
        height: 20,
        width: 20,
        marginRight: 5,
    },
    box: {
        position: 'absolute',
        right: -8,

    },
}) 