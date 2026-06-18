import { IPermisison } from "@api/ApiType";
import { navigate } from "@navigation/rootNavigation";
export type IServiceHome = Array<{
    id: string,
    label: string,
    iconProps: {
        name: string,
        size: number,
        color: string,
        type: string,
    },
    bgColor: string,
    permission: IPermisison[]
    onPress: () => void
}>
export const services: IServiceHome = [
    {
        id: "dieu-xe",
        label: 'Điều xe',
        iconProps: {
            name: 'truck-check-outline',
            size: 26,
            color: '#7c3aed',
            type: 'MaterialCommunityIcons',
        },
        bgColor: '#f5f3ff',
        permission: ['dieuxe', 'quanly'],
        onPress: () => navigate('ScreenTransfer')
    },
    {
        id: "chuyen-xe",
        label: 'Chuyển đi',
        iconProps: {
            name: 'truck-delivery-outline',
            size: 26,
            color: '#2563eb',
            type: 'MaterialCommunityIcons',
        },
        bgColor: '#eff6ff',
        permission: ['dieuxe', 'quanly', 'laixe', 'vanphong'],
        onPress: () => navigate('ScreenTrip')
    },
    {
        id: "tinh-luong",
        label: 'Tính lương',
        iconProps: {
            name: 'calculator-outline',
            size: 24,
            color: '#059669',
            type: 'Ionicons',
        },
        bgColor: '#ecfdf5',
        permission: [],
        onPress: () => navigate('ScreenSalaryCalculation')
    },
    {
        id: "bang-luong",
        label: 'Bảng lương',
        iconProps: {
            name: 'wallet-outline',
            size: 24,
            color: '#d97706',
            type: 'Ionicons',
        },
        bgColor: '#fffbeb',
        permission: [],
        onPress: () => navigate('ScreenWage')
    },
    {
        id: "nghi-phep",
        label: 'Nghỉ phép',
        iconProps: {
            name: 'calendar-outline',
            size: 24,
            color: '#dc2626',
            type: 'Ionicons',
        },
        bgColor: '#fef2f2',
        permission: [],
        onPress: () => navigate('ScreenRest')
    },
    {
        id: "duyet-nghi-phep",
        label: 'Duyệt nghỉ phép',
        iconProps: {
            name: 'calendar-outline',
            size: 24,
            color: '#dc2626',
            type: 'Ionicons',
        },
        bgColor: '#fef2f2',
        permission: ['quanly'],
        onPress: () => navigate('ScreenRestManager')
    },
];