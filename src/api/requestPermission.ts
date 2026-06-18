import messaging, { getMessaging, getToken } from '@react-native-firebase/messaging';
import { PermissionsAndroid, Platform } from 'react-native';
import { PERMISSIONS, requestMultiple } from 'react-native-permissions';
import Device from 'react-native-device-info';
import MMKVStorage from "@lib/MMKVStorage";

export const requestPermission = async () => {
    // requestMultiple([
    //     PERMISSIONS.IOS.CAMERA,
    //     PERMISSIONS.IOS.MICROPHONE,
    //     PERMISSIONS.ANDROID.CAMERA,
    //     PERMISSIONS.ANDROID.RECORD_AUDIO,
    //     PERMISSIONS.ANDROID.BLUETOOTH_CONNECT,
    //     PERMISSIONS.ANDROID.POST_NOTIFICATIONS
    // ]).then(status => { });
    // checkCamera()
    // checkRecordVideo()
    // checkUseLibrary()
    if (Platform.OS == "android") {
        const status = await requestNotificationPermission()
    }
    else {
        const status = await messaging().requestPermission()
    }
    const DEVICE_ID = await Device.getUniqueId()
    if (DEVICE_ID) {
        MMKVStorage.setKey('@DEVICE_ID', DEVICE_ID)
    }
    const authorizationStatus = await messaging().hasPermission();
    if (authorizationStatus === messaging.AuthorizationStatus.AUTHORIZED || authorizationStatus === messaging.AuthorizationStatus.PROVISIONAL) {
        const messagingInstance = getMessaging();
        const tokenFcm = await getToken(messagingInstance);
        logGreen(`@TOKEN_FCM: ${tokenFcm}`);
        if (tokenFcm) {
            MMKVStorage.setKey('@TOKEN_FCM', tokenFcm)
        }
    }
}
const requestNotificationPermission = async () => {
    try {
        const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
            {
                title: 'POST_NOTIFICATIONS',
                message: 'POST_NOTIFICATIONSs??',
                buttonNeutral: 'Ask Me Later',
                buttonNegative: 'Cancel',
                buttonPositive: 'OK',
            },
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            console.log('You can use the camera');
            return true
        } else {
            console.log('Camera permission denied');
        }
        return false
    } catch (err) {
        console.warn(err);
    }
};
