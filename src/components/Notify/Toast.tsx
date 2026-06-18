import React, { Component, ReactNode } from 'react';
import {
    StyleSheet,
    View,
    Animated,
    Dimensions,
    Text,
    Platform,
    TouchableOpacity,
    Image,
    PanResponder,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
const { height, width } = Dimensions.get('window');
import Queue from './Queue';
import { isNumber } from 'lodash';
import { IconSvg, ISvg } from '@assets/svg';
const Container = View
export namespace ToastInterface {
    export interface IProps {
        style?: {};
        textStyle?: {};
        positionValue?: number;
        fadeInDuration?: number;
        fadeOutDuration?: number;
        opacity?: number;

    }

    export interface IState {
        isShow: boolean
        title: string
        body: string
        icon: ISvg
        image: string | null
        color?: string;
    }

    export interface IItem {
        title: string
        body: string
        /**
         * noti_taxi
         * noti_coin
         * noti_app
         * noti_tripsharing
         * 
         */
        icon: ISvg
        image: string | null
        /**  2000ms */
        timeCurrent: number
        onPress: () => void
        color?: string;
    }
}
const TOAST_CONFIG = {
    opacity: 1,
    timeStart: 500,
    timeCurrent: 2000,
    timeEnd: 500,
    useNativeAnimation: false,
    useNativeDriver: false,
    translateY: -140
}

export default class Toast extends Component<ToastInterface.IProps, ToastInterface.IState> {
    queue
    onPressNotify: any
    animation: any
    opacity: Animated.Value
    translateY!: Animated.Value
    timer: any
    isShow: boolean
    panResponder: any;
    constructor(props: ToastInterface.IProps) {
        super(props);
        this.state = {
            isShow: false,
            title: 'Thông báo',
            body: 'Nội dung',
            icon: 'zenify',
            image: null,
            color: '#fff'

        }
        this.isShow = false
        this.queue = new Queue();
        this.opacity = new Animated.Value(0)
        this.translateY = new Animated.Value(0);
        this.onPressNotify = null

        this.panResponder = PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onMoveShouldSetPanResponder: (_, gestureState) => {
                // chỉ khi người dùng kéo lên trên
                return Math.abs(gestureState.dy) > 5;
            },
            onPanResponderMove: (_, gestureState) => {
                if (gestureState.dy < 0) {
                    // vuốt lên thì translateY âm
                    this.translateY.setValue(gestureState.dy);
                }
            },
            onPanResponderRelease: (_, gestureState) => {
                if (gestureState.dy < -20) {
                    // vuốt đủ mạnh -> ẩn
                    this.hideWithSwipe();
                } else {

                }
            },
        });

    }
    hideWithSwipe() {
        Animated.parallel([
            Animated.timing(this.opacity, {
                toValue: 0,
                duration: 200,
                useNativeDriver: TOAST_CONFIG.useNativeDriver,
            }),
        ]).start(() => {
            this.setState({ isShow: false });
            this.isShow = false;
            this.queue.dequeue();
            this._processQueue();
        });
    }
    push(item: Partial<ToastInterface.IItem>) {
        console.debug('push', item)
        this.queue.enqueue(item);
        if (this.getQueueSize() === 1) {
            this._processQueue();
        }
    }
    clear() {
        this.queue.clear();
        this.isShow = false
        this.setState({ isShow: false });
    }
    getQueueSize = () => {
        return this.queue.size;
    };
    _processQueue = () => {
        const item = this.queue.firstItem;
        if (item) {
            this.show(item);
        }
    };
    show(item: ToastInterface.IItem) {
        try {
            const { title, body, onPress, image, icon, timeCurrent } = item
            this.onPressNotify = typeof onPress === 'function' ? onPress : null
            this.setState({
                isShow: true,
                title: title ?? 'Thông báo',
                body: body ?? "",
                icon: icon ?? 'logo',
                image: image ?? null,
                color: item?.color || 'white'
            });

            this.animation = Animated.timing(
                this.opacity,
                {
                    toValue: TOAST_CONFIG.opacity,
                    duration: TOAST_CONFIG.timeStart,
                    useNativeDriver: TOAST_CONFIG.useNativeAnimation
                }
            )
            this.animation.start(() => {
                this.isShow = true;
                this.close(isNumber(timeCurrent) ? timeCurrent : TOAST_CONFIG.timeCurrent);
            });
        } catch (error) {
        }
    }

    close(timeCurrent: number, timeEnd?: number) {
        if (!this.isShow && !this.state.isShow) return;
        this.timer && clearTimeout(this.timer);
        this.timer = setTimeout(() => {
            this.animation = Animated.timing(
                this.opacity,
                {
                    toValue: 0,
                    duration: isNumber(timeEnd) ? timeEnd : TOAST_CONFIG.timeEnd,
                    useNativeDriver: TOAST_CONFIG.useNativeAnimation
                }
            )
            this.animation.start(() => {
                this.setState({ isShow: false });
                this.isShow = false;
                this.queue.dequeue();
                this._processQueue();
            });
        }, timeCurrent);
    }

    componentWillUnmount() {
        this.animation && this.animation.stop()
        this.timer && clearTimeout(this.timer);
    }

    render() {
        if (!this.state.isShow) return null
        const translateY = this.opacity.interpolate({
            inputRange: [0, 1],
            outputRange: [-140, 0]
        })
        const isImage = this.state.image ? true : false
        const disabled = typeof this.onPressNotify !== 'function'
        return (
            <SafeAreaView edges={['top']} style={[{ position: 'absolute', top: 0, left: 0, right: 0 }, { zIndex: 9999 }]}  >
                <Animated.View
                    {...this.panResponder.panHandlers}
                    style={[
                        {
                            opacity: this.opacity,
                            transform: [{ translateY }],
                        },
                    ]}>
                    <TouchableOpacity
                        disabled={disabled}
                        activeOpacity={0.8}
                        onPress={() => {
                            this.onPressNotify(); this.close(0, 0)
                        }}
                        style={[styles.container, styles.shadown, { backgroundColor: this.state.color }, isImage && { borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }]}>
                        <View style={styles.logo}>
                            <IconSvg name={this.state.icon} size={30} />
                        </View>
                        <View style={{ paddingHorizontal: 4, flex: 1, }}>
                            <Text style={[styles.defaultText, styles.title]} numberOfLines={1}>
                                {this.state.title}
                            </Text>
                            <Text style={[styles.defaultText, styles.body]} numberOfLines={4}>
                                {this.state.body}
                            </Text>
                        </View>
                    </TouchableOpacity>
                    {this.state.image && (
                        <View style={styles.image}>
                            <Image style={{
                                width: '100%',
                                height: 200,
                                resizeMode: 'stretch',
                                borderBottomLeftRadius: 5,
                                borderBottomRightRadius: 5,
                            }}
                                source={{ uri: this.state.image }}
                            />
                        </View>
                    )}
                </Animated.View>
            </SafeAreaView>
        );

    }
}
const tools = (a: any, b?: any) => __DEV__ ? a : b
const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 8,
        marginHorizontal: Platform.OS === 'ios' ? 8 : 16,
        marginTop: Platform.OS === 'ios' ? 8 : 16,
        flexDirection: 'row',
        borderRadius: 8,
        backgroundColor: 'white',
        minHeight: 55
    },
    shadown: {
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    logo: {
        // backgroundColor: 'red',
        borderRadius: 8,
        padding: 5,
        alignItems: 'center',
        justifyContent: 'center',

    },
    defaultText: {
        fontSize: 14,
        lineHeight: 20,
        color: '#333333',
    },
    title: {
        fontWeight: 'bold',
    },
    body: {
        marginTop: 2,
    },
    image: {
        marginHorizontal: Platform.OS === 'ios' ? 8 : 16,
        overflow: 'hidden',

    }
});

