import { useServer } from "@stores/server"
import { useForm } from "react-hook-form";
import { FormDieuXe, IFile, IOption } from '@api/ApiType'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from "react";
import { dispatchSchema } from "./schema";
import { DispatchFormData, ENguonXe, IModalKey } from "./type";
import { api } from "@api/index";
import { Notify } from "@components/index";
import eventEmitter from "@lib/EventEmitter";
import { goBack } from "@navigation/rootNavigation";
import moment from "moment";
import { useQuery, useQueryClient } from "@tanstack/react-query";

const listNguonXe = [{ id: ENguonXe.XeNgoai, label: 'Xe ngoại' }, { id: ENguonXe.XeTrong, label: 'Xe trong' }]
export const useTransfer = (id: number) => {
    const queryClient = useQueryClient();
    const isEdit = !!id
    const { listKhachHang, listNhaCungCap, listLaiXe, listXeTrong, listFile, storage, } = useServer()
    const {
        control,
        handleSubmit,
        setValue,
        getValues,
        watch,
        reset,
        formState: { errors },
    } = useForm<DispatchFormData>({
        //@ts-ignore
        resolver: zodResolver(dispatchSchema),
        mode: 'onSubmit',
        defaultValues: {
            khachHang: null,
            ghiChu: null,
            tuyenDuong: null,
            giaMua: null,
            giaBan: null,
            phiTaiXe: null,
            phiAnUong: null,
            bienSoXe: null,
            bienSoXeId: null,
            phiVe: null,
            phiLuuDem: null,
            phiLuat: null,
            loaiNguonXe: null,
            loaiXeKhachHang: null,
            loaiXeNhaCungCap: null,
            taiXe: null,
            nhaCungCap: null,
            file: null,
            diemTraHang: null,
            luongHangVe: null,
            ngayDieuXe: null
        },
    });
    // --- Fetch Detail for Edit ---
    const { data: detailData, isLoading: isDetailLoading } = useQuery({
        queryKey: ['dispatch_detail', id],
        queryFn: async () => {
            const res = await api.chiTietDieuXe({
                id: Number(id),
            });
            return res.data;
        },
        enabled: !!id,
    });

    const optionsData: Record<IModalKey, IOption[]> = {
        listKhachHang: listKhachHang.map(item => ({ id: item.id, label: item.partners?.name })) as IOption[],
        listNhaCungCap: listNhaCungCap.map(item => ({ id: item.id, label: item.partners?.name })) as IOption[],
        listLaiXe: listLaiXe.map(item => ({ id: item.id, label: item.firstName + ' ' + item.lastName })) as IOption[],
        listXeTrong: listXeTrong.map(item => ({ id: item.id, label: item.number_code })) as IOption[],
        listFile: listFile.map(item => ({ ...item, id: item.id, label: item.file_number })) as (IOption & IFile)[],
        listNguonXe: listNguonXe,
    };

    useEffect(() => {
        setValue('ngayDieuXe', getOb(moment().format('YYYY-MM-DD'), moment().format('DD/MM/YYYY')), { shouldValidate: true })
        /**
         * 
         * 
         * 
         * 
         * FAKE DATA
         * 
         * 
         * 
         * 
         */
        if (!__DEV__ || !!id) return
        const fakeData: Partial<DispatchFormData> = {
            khachHang: optionsData.listKhachHang[0],
            tuyenDuong: getOb("tuyenDuong-" + moment().format("HH:mm:ss")),
            ghiChu: getOb("ghiChu-" + moment().format("HH:mm:ss")),
            giaMua: getOb(213),
            giaBan: getOb(213),
            phiTaiXe: getOb(213),
            phiAnUong: getOb(213),
            bienSoXe: getOb("bienSoXe-" + moment().format("HH:mm:ss")),
            bienSoXeId: null,
            phiVe: getOb(213),
            phiLuuDem: getOb(213),
            phiLuat: getOb(213),
            loaiNguonXe: optionsData.listNguonXe[0],
            loaiXeKhachHang: getOb("loaiXeKhachHang"),
            loaiXeNhaCungCap: getOb("loaiXeNhaCungCap"),
            taiXe: optionsData.listLaiXe[0],
            nhaCungCap: optionsData.listNhaCungCap[0],
            file: null,
            diemTraHang: getOb("111"),
            luongHangVe: getOb(213),
            ngayDieuXe: getOb(moment().format('YYYY-MM-DD'), moment().format('DD/MM/YYYY')),
        }

        // 👉 reset là cách ĐÚNG để init
        reset(fakeData)
    }, [])
    const getOb = (id: any, label?: string) => ({ id, label: `${label ? label : id}` })
    const getObNull = (value: any) => {
        if (value) {
            return value
        }
        return null
    }
    useEffect(() => {
        if (!detailData) return
        const nguonXe = detailData?.vehicleId ? listNguonXe[1] : listNguonXe[0]
        const xeTrong = useServer.getState().getXeTrongId(detailData.vehicleId)
        const nhaCungCap = useServer.getState().getNhaCCId(detailData.supplierDetailId)
        const khachHang = useServer.getState().getKHId(detailData.customerDetailId)
        const taiXe = useServer.getState().getDriverId(detailData.employeeDriverId)
        const file = useServer.getState().getFileId(detailData.fileInfoId)

        const editData: Partial<DispatchFormData> = {
            khachHang: khachHang ? getOb(khachHang?.id, khachHang?.partners?.name) : null,
            nhaCungCap: nhaCungCap ? getOb(nhaCungCap?.id, nhaCungCap?.partners?.name) : null,
            ghiChu: detailData?.note ? getOb(detailData?.note || '') : null,
            tuyenDuong: detailData?.name ? getOb(detailData?.name) : null,
            giaMua: detailData?.purchasePrice ? getOb(detailData?.purchasePrice) : null,
            giaBan: detailData?.price ? getOb(detailData?.price) : null,
            phiTaiXe: detailData?.driverFee ? getOb(detailData?.driverFee) : null,
            phiAnUong: detailData?.mealFee ? getOb(detailData?.mealFee) : null,
            bienSoXe: detailData?.vehicleNumber ? getOb(detailData?.vehicleNumber) : null,
            bienSoXeId: xeTrong ? getOb(xeTrong?.id, xeTrong?.number_code) : null,
            phiVe: detailData?.ticketFee ? getOb(detailData?.ticketFee) : null,
            phiLuuDem: detailData?.overnightFee ? getOb(detailData?.overnightFee) : null,
            phiLuat: detailData?.penaltyFee ? getOb(detailData?.penaltyFee) : null,
            loaiNguonXe: nguonXe ? getOb(nguonXe?.id, nguonXe?.label) : null,
            loaiXeKhachHang: detailData?.customerVehicleType ? getOb(detailData?.customerVehicleType) : null,
            loaiXeNhaCungCap: detailData?.supplierVehicleType ? getOb(detailData?.supplierVehicleType) : null,

            taiXe: taiXe ? getOb(taiXe?.id, taiXe?.firstName + ' ' + taiXe?.lastName) : null,

            file: file ? { ...file, id: file?.id, label: file?.file_number } : null,
            diemTraHang: detailData?.deliveryPoint ? getOb(detailData?.deliveryPoint) : null,
            luongHangVe: detailData?.goodsFee ? getOb(detailData?.goodsFee) : null,
            ngayDieuXe: detailData?.serviceDate ? getOb(detailData?.serviceDate, moment(detailData?.serviceDate).format('DD/MM/YYYY')) : null,
        }

        reset(editData)
    }, [detailData, reset])
    const onSubmit = async (data: DispatchFormData) => {
        console.info('Dữ liệu gửi đi:', data);
        if (!storage?.id) return
        const payload: FormDieuXe = {
            StorageId: storage.id,
            serviceDate: data.ngayDieuXe?.id,
            isExternalDriver: data.loaiNguonXe?.id,
            customerDetailId: data.khachHang?.id,
            fileInfoId: data.file?.id,

            route: data.tuyenDuong?.id,
            customerVehicleType: data.loaiXeKhachHang?.id,
            supplierVehicleType: data.loaiXeNhaCungCap?.id,

            purchasePrice: data.giaMua?.id,
            price: data.giaBan?.id,
            driverFee: data.phiTaiXe?.id,

            supplierDetailId: data.nhaCungCap?.id,
            vehicleNumber: data.bienSoXe?.id,
            vehicleId: data.bienSoXeId?.id,

            employeeDriverId: data.taiXe?.id,

            mealFee: data.phiAnUong?.id,
            ticketFee: data.phiVe?.id,
            overnightFee: data.phiLuuDem?.id,
            penaltyFee: data.phiLuat?.id,

            note: data.ghiChu?.id,

            goodsFee: data.luongHangVe?.id,
            deliveryPoint: data.diemTraHang?.id,

        };
        let res;
        if (id) {
            //@ts-ignore
            res = await api.suaDieuXe({ ...payload, id });
        } else {
            res = await api.taoDieuXe(payload);
        }

        if (res.isSuccess) {
            Notify.success(isEdit ? 'Cập nhật thành công!' : 'Tạo điều xe thành công!');
            eventEmitter.emit('dieu_xe/refresh')
            if (isEdit) {
                queryClient.invalidateQueries({ queryKey: ['dispatch_detail', id] });
            }
            goBack();
        }
    }
    return {
        control,
        handleSubmit,
        setValue,
        getValues,
        watch,
        reset,
        errors,
        optionsData,
        storage,
        onSubmit
    }
}
