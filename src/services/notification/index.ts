import { useEffect } from "react"
import messaging from '@react-native-firebase/messaging';
import { senTokenFcm } from '@api/init';
import { Notify } from "@components/Notify";
import { navigate } from "@navigation/rootNavigation";

export const useMessageFirebase = () => {
    useEffect(() => {
        const subscription_message = messaging().onMessage(
            message => {
                console.info('onMessage', message)
                const data = message?.data as any as NotifyTranster
                const notification = message?.notification
                console.info('notification', notification)
                if (notification) {
                    Notify.success(notification?.body, notification?.title)
                }
                console.info('onMessage-data', data)
            })

        const subscription_open = messaging().onNotificationOpenedApp(
            remoteMessage => {
                const data = remoteMessage?.data as any as NotifyTranster
                console.info('onNotificationOpenedApp', data)
            },
        )
        messaging().setBackgroundMessageHandler(async remoteMessage => {
            console.info('Background message:', remoteMessage);
        });
        initData()
        return () => {
            subscription_message()
            subscription_open()
        }
    }, [])
    const initData = async () => {
        await messaging().requestPermission();
        await messaging().registerDeviceForRemoteMessages();
        await messaging().getToken().then(value => {
            console.info('[tokenFCM]', value)
            senTokenFcm(value)
        })
        messaging().getInitialNotification().then((remoteMessage) => {
            const data = remoteMessage?.data as any as NotifyTranster
            console.info('getInitialNotification-data', data)
            handleNotification(data)
        })
    }
}
const handleNotification = (data: NotifyTranster) => {
    console.info('handleClickNotification', data)
    if(!data) return
    // setTimeout(() => {
        navigate('ScreenNotification')
    // }, 2000)
}



export interface NotifyTranster {
    type: string
    data: string
    screen: string
}

export interface Notification {
    body: string
    title: string
    ios: Ios
    sound: string
}

export interface Ios {
    badge: number
}