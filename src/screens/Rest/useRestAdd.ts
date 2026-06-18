import { IOption } from "@api/ApiType";
import { api } from "@api/index";
import { Notify } from "@components/index";
import eventEmitter from "@lib/EventEmitter";
import MMKVStorage from "@lib/MMKVStorage";
import { goBack } from "@navigation/rootNavigation";
import { useUser } from "@stores/user";
import moment from "moment";
import { useState } from "react";
import { Alert } from "react-native";

export type INgayNghi = {
    id: number
    date: IOption | null
    loaiNgayNghi: IOption | null
    loaiNghiPhep: IOption | null
}
export enum LoaiNgayNghi {
    caNgay = 1,
    nuaNgay = 0.5
}
export enum LoaiNghiPhep {
    coLuong = 1,
    khongLuong = 0
}

export const TuyChonNghiPhep = {
    loaiNgayNghi: [
        { id: '1', label: 'Cả ngày', value: LoaiNgayNghi.caNgay },
        { id: '2', label: 'Nửa ngày', value: LoaiNgayNghi.nuaNgay },
    ],
    loaiNghiPhep: [
        { id: '1', label: 'Nghỉ phép năm', value: LoaiNghiPhep.coLuong },
        { id: '2', label: 'Nghỉ không lương', value: LoaiNghiPhep.khongLuong },
    ],
};
const validateForm = (restDay: INgayNghi[], reason: string) => {
    if (reason.trim().length == 0) return {
        status: false,
        message: 'Vui lý nhập lý do'
    }
    if (restDay.length == 0) {
        return {
            status: false,
            message: 'Vui lý nhập ngày nghi'
        }
    } else {
        for (let i = 0; i < restDay.length; i++) {
            const restDayItem = restDay[i];
            if (restDayItem.date == null) {
                return {
                    status: false,
                    message: 'Vui lý nhập ngày nghỉ'
                }
            }
            if (restDayItem.loaiNgayNghi == null) {
                return {
                    status: false,
                    message: 'Vui lý nhập loại ngày nghỉ ' + restDayItem.date
                }
            }
            if (restDayItem.loaiNghiPhep == null) {
                return {
                    status: false,
                    message: 'Vui lý nhập loại ngày nghỉ ' + restDayItem.date
                }
            }
        }
    }
    return {
        status: true,
        message: ''
    }
}
const validateDateAdd = (restDay: INgayNghi[]) => {
    if (restDay.length == 0) {
        return {
            status: true,
            message: ''
        }
    } else {
        for (let i = 0; i < restDay.length; i++) {
            const restDayItem = restDay[i];
            if (restDayItem.date == null) {
                return {
                    status: false,
                    message: 'Vui lý nhập ngày nghỉ'
                }
            }
            if (restDayItem.loaiNgayNghi == null) {
                return {
                    status: false,
                    message: 'Vui lý nhập loại ngày nghỉ ' + restDayItem.date
                }
            }
            if (restDayItem.loaiNghiPhep == null) {
                return {
                    status: false,
                    message: 'Vui lý nhập loại ngày nghỉ ' + restDayItem.date
                }
            }
        }
    }
    return {
        status: true,
        message: ''
    }

}
export const useRestAdd = () => {
    const [reason, setReason] = useState<string>('');
    const [restDay, setRestDay] = useState<INgayNghi[]>([])


    const removeRest = (item: INgayNghi) => {
        const newRestDay = restDay.filter(rest => rest.id !== item.id);
        setRestDay(newRestDay);
    }
    const addRestDay = () => {
        const newRestDay = [...restDay];
        newRestDay.push({
            id: Date.now(),
            date: {
                id: moment().format('YYYY-MM-DD'),
                value: moment().format('YYYY-MM-DD'),
                label: moment().format('DD/MM/YYYY')
            },
            loaiNgayNghi: null,
            loaiNghiPhep: null,
        })

        setRestDay(newRestDay);
    }
    const updateItem = (id: number, key: string, value: any) => {
        const newRestDay = restDay.map((rest) => {
            if (rest.id === id) {
                return {
                    ...rest,
                    [key]: value,
                };
            }
            return rest;
        });
        setRestDay(newRestDay);
    }
    const onSubmit = async () => {
        if (validateForm(restDay, reason).status == false) {
            Alert.alert(validateForm(restDay, reason).message)
            return
        }
        const user = useUser.getState().user
        if (user && user.id) {
            const res = await api.taoPhieuNghiPhep({
                employeeId: user.id,
                storageId: MMKVStorage.getKey('@STORAGE_ID'),
                leaveRequestDto: restDay.map(item => ({
                    Date: item.date?.value,
                    DurationLeave: item.loaiNgayNghi?.value,
                    IsPaidLeave: item.loaiNghiPhep?.value
                })) as any,
                note: reason,
            })
            if (res.isSuccess) {
                if (res.data?.id) {
                    // eventEmitter.emit('ds_nghi_phep/push', res.data)
                    eventEmitter.emit('ds_nghi_phep/refresh')
                }
                Notify.success('Tạo phiếu nghỉ phép thành công')
                goBack()
            }
        }
    }
    return {
        TuyChonNghiPhep,
        reason,
        setReason,
        restDay,
        setRestDay,
        removeRest,
        addRestDay,
        updateItem,
        validateForm,
        validateDateAdd,
        onSubmit
    }
}
