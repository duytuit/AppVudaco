import { api } from "./index"
import { useUser } from "@stores/user"

import MMKVStorage from "@lib/MMKVStorage";
import messaging from '@react-native-firebase/messaging'
import { useApp } from "@stores/app";
import { useServer } from "@stores/server";
import { isArray } from "underscore";
import { Storage, IUser, pushFcm } from "./ApiType";
import DeviceInfo from "react-native-device-info";
import { Platform } from "react-native";
import Logger from "@utils/Logger";



export const init = async () => {
    try {
        
        if (!MMKVStorage.getKey('@ACCESS_TOKEN')) {
            throw new Error('no token')
        }
        const res = await api.userInfo({})
        if (res.isSuccess && res.data?.userId) {
            Logger.event('join-app', res.data)
            api.setParams({ UserId: res.data?.userId })
            useUser.getState().setUser(res.data)
            MMKVStorage.setKey('@USER_ID', res.data.userId)
            getServer()
            setTimeout(() => {
                useApp.getState().switchApp()
            }, 300);
            return true
        }
        else throw new Error('get userInfo error')
    } catch (error) {
        //@ts-ignore
        console.info('init error', error?.message)
        useApp.getState().switchAuth()
        useUser.getState().clear()
        MMKVStorage.removeItem('@ACCESS_TOKEN')
        return false
    }
}


export const handleLogout = async () => {
    try {
        console.info('handleLogout')
        Logger.event('logout-app', new Date().toISOString())
        clearStateGlobal()
        await messaging().unregisterDeviceForRemoteMessages()
        await messaging().deleteToken()
        MMKVStorage.removeMultipeItems([
            "@TOKEN_FCM",
            "@ACCESS_TOKEN",
            "@DEVICE_ID",
            "@USER",
            "@USERNAME",
            "@STORAGE_ID",
            "@USER_ID",
            "@STORAGE",
        ])
    } catch (error) {
        useApp.getState().switchAuth()
        useUser.getState().clear()
    }
}

const clearStateGlobal = () => {
    useApp.getState().switchAuth()
    useUser.getState().clear()
    useServer.getState().clear()
}
const getServer = async () => {
    try {
        const [
            vungRes,
            xeTrongRes,
            khachHangRes,
            nhaCungCapRes,
            laiXeRes,
            fileRes,
            nhanVienRes
        ] = await Promise.all([
            api.getVung({}),
            api.listXeTrong({}),
            api.listKhachHang({}),
            api.listNhaCungCap({}),
            api.listLaiXe({}),
            api.listFile({ page: 1, pageSize: 10000 }),
            api.listNhanVien({ page: 1, pageSize: 10000 }),

        ]);

        // ===== VÙNG / STORAGE =====
        if (
            vungRes?.success &&
            Array.isArray(vungRes.data?.data) &&
            vungRes.data.data.length > 0
        ) {
            const storages = vungRes.data.data;
            useServer.getState().setStorages(storages);
            if (MMKVStorage.getKey('@STORAGE_ID')) {

                const saveStorage = MMKVStorage.getKey('@STORAGE') as Storage;
                useServer.getState().setStorage(saveStorage);

                //có thể save ngay lúc đầu
            } else {
                useServer.getState().setStorage(storages[0]);
            }
        }

        // ===== XE TRỐNG =====
        if (xeTrongRes?.success) {
            useServer.getState().setListXeTrong(xeTrongRes.data?.data ?? []);
        }

        // ===== KHÁCH HÀNG =====
        if (khachHangRes?.success) {
            useServer.getState().setListKhachHang(khachHangRes.data?.data ?? []);
        }

        // ===== NHÀ CUNG CẤP =====
        if (nhaCungCapRes?.success) {
            useServer.getState().setListNhaCungCap(nhaCungCapRes.data?.data ?? []);
        }

        // ===== LÁI XE =====
        if (laiXeRes?.success) {
            useServer.getState().setListLaiXe(laiXeRes.data ?? []);
        }

        // ===== FILE =====
        if (fileRes?.success) {
            const files = fileRes.data?.data ?? [];
            if (isArray(files)) {
                useServer.getState().setListFile(files);
            }
        }

        // ===== NHÂN VIÊN =====
        if (nhanVienRes?.success) {
            const nhanViens = nhanVienRes.data?.data ?? [];
            if (isArray(nhanViens)) {
                useServer.getState().setListNhanVien(nhanViens);
            }
        }

    } catch (error) {
        console.error('getServer error:', error);
    }
};
export const senTokenFcm = async (token: string) => {
    const payload = {
        deviceId: DeviceInfo.getDeviceId(),
        deviceToken: token,
        platform: Platform.OS,
        userId: MMKVStorage.getKey('@USER_ID'),
        env: __DEV__ ? "dev" : "prod"
    } as pushFcm.req
    const res = await api.pushFcm(payload)
    if (res.isSuccess) {
        Logger.event('pushFcm', payload)
    }
}