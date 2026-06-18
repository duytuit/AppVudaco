import { create } from 'zustand';
import {
    Storage,
    IXeTrong,
    IKhachHang,
    INhaCungCap,
    ILaiXe,
    IFile,
    IEmployee,
} from '@api/ApiType';
import MMKVStorage from '@lib/MMKVStorage';
import { api } from '@api/index';

type IState = {
    storage: Storage | null
    storages: Storage[]
    listXeTrong: IXeTrong[]
    listKhachHang: IKhachHang[]
    listNhaCungCap: INhaCungCap[]
    listLaiXe: ILaiXe[]
    listFile: IFile[]
    listNhanVien: IEmployee[]
    clear: () => void
    setStorage: (storage: Storage) => void
    setStorages: (storages: Storage[]) => void
    setListXeTrong: (listXeTrong: IXeTrong[]) => void
    setListKhachHang: (listKhachHang: IKhachHang[]) => void
    setListNhaCungCap: (listNhaCungCap: INhaCungCap[]) => void
    setListLaiXe: (listLaiXe: ILaiXe[]) => void
    setListFile: (listFile: IFile[]) => void
    setListNhanVien: (listNhanVien: IEmployee[]) => void
    getEmployeeId: (id: number) => IEmployee | null
    getDriverId: (id: number) => ILaiXe | null
    getKHId: (id: number) => IKhachHang | null
    getFileId: (id: number) => IFile | null
    getNhaCCId: (id: number) => INhaCungCap | null
    getXeTrongId: (id: number) => IXeTrong | null
};
const initialState = {
    storage: null,
    storages: [],
    listXeTrong: [],
    listKhachHang: [],
    listNhaCungCap: [],
    listLaiXe: [],
    listFile: [],
    listNhanVien: [],
}
export const useServer = create<IState>((set, get) => ({
    ...initialState,
    setStorage(storage: Storage) {
        MMKVStorage.setKey('@STORAGE_ID', storage.id);
        MMKVStorage.setMap('@STORAGE', storage);
        api.setParams({ StorageId: storage.id })
        set({ storage })
    },
    setStorages(storages: Storage[]) {
        set({ storages })
    },
    setListXeTrong(listXeTrong: IXeTrong[]) {
        set({ listXeTrong })
    },
    setListKhachHang(listKhachHang: IKhachHang[]) {
        set({ listKhachHang })
    },
    setListNhaCungCap(listNhaCungCap: INhaCungCap[]) {
        set({ listNhaCungCap })
    },
    setListLaiXe(listLaiXe: ILaiXe[]) {
        set({ listLaiXe })
    },
    setListFile(listFile: IFile[]) {
        set({ listFile })
    },
    setListNhanVien(listNhanVien: IEmployee[]) {
        set({ listNhanVien })
    },
    getEmployeeId(id: number) {
        return get().listNhanVien.find(user => user.id === id) || null
    },
    getDriverId(id: number) {
        return get().listLaiXe.find(user => user.id === id) || null
    },
    getKHId(id: number) {
        return get().listKhachHang.find(user => user.id === id) || null
    },
    getFileId(id: number) {
        return get().listFile.find(user => user.id === id) || null
    },
    getNhaCCId(id: number) {
        return get().listNhaCungCap.find(user => user.id === id) || null
    },
    getXeTrongId(id: number) {
        return get().listXeTrong.find(user => user.id === id) || null
    },
    clear() {
        set(initialState);
    },
})); 