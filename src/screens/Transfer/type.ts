import { IFile, IOption } from "@api/ApiType"
import { GetDetailTrip } from "@api/types/getDetailTrip"
import { useServer } from "@stores/server"

export type IModalKey =
    | "listKhachHang"
    | "listNhaCungCap"
    | "listLaiXe"
    | "listXeTrong"
    | "listFile"
    | 'listNguonXe'
export type DispatchFormData = {
    vungDuLieu: IOption | null
    khachHang: IOption | null
    file: IFile & IOption | null
    ngayDieuXe: IOption | null
    ghiChu: IOption | null
    tuyenDuong: IOption | null

    giaMua: IOption | null
    giaBan: IOption | null

    phiTaiXe: IOption | null
    phiAnUong: IOption | null
    bienSoXeId: IOption | null
    phiLuuDem: IOption | null
    phiLuat: IOption | null
    phiVanChuyen: IOption | null
    phiVe: IOption | null

    bienSoXe: IOption | null
    loaiNguonXe: IOption | null
    loaiXeKhachHang: IOption | null
    loaiXeNhaCungCap: IOption | null
    taiXe: IOption | null
    nhaCungCap: IOption | null
    diemTraHang: IOption | null
    luongHangVe: IOption | null


}
export enum ENguonXe {
    XeNgoai = 1,
    XeTrong = 0
}

export const getNguonXe = (vehicleId: number) => {
    if (vehicleId) {
        return 'Xe trong'
    }
    return 'Xe ngoài'
}
export const getBienSo = (data: GetDetailTrip) => {
    if (data?.vehicleId) {
        return useServer.getState().listXeTrong.find(item => item.id === data.vehicleId)?.number_code || '-'
    }
    return data?.vehicleNumber
}
export const loaiToKhai = [
    {
        DeclarationType: 0,
        name: "Luồng xanh"
    },
    {
        DeclarationType: 1,
        name: "Luồng vàng"
    },
    {
        DeclarationType: 2,
        name: "Luồng đỏ"
    }
];
export const getLoaiToKhai = (type: number) => {
    return loaiToKhai.find(item => item.DeclarationType === type)?.name || '-'
}