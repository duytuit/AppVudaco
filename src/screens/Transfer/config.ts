import { DispatchFormData, IModalKey } from "./type";

export const FORM_CONFIG: Record<keyof DispatchFormData, { label: string, sugesst: string }> = {
    vungDuLieu: {
        label: 'Vùng dữ liệu',
        sugesst: "Chọn"
    },
    khachHang: {
        label: 'Khách hàng',
        sugesst: "Chọn"
    },
    file: {
        label: 'Số file',
        sugesst: "Chọn"
    },
    ngayDieuXe: {
        label: 'Ngày điều xe',
        sugesst: "Chọn"
    },
    ghiChu: {
        label: 'Ghi chú',
        sugesst: "Chọn"
    },
    tuyenDuong: {
        label: 'Tuyến vận chuyển',
        sugesst: "Chọn"
    },
    giaMua: {
        label: 'Cước mua',
        sugesst: "Chọn"
    },
    giaBan: {
        label: 'Cước bán',
        sugesst: "Chọn"
    },
    phiTaiXe: {
        label: 'Lái xe thu cước',
        sugesst: "Chọn"
    },
    phiAnUong: {
        label: 'Tiền ăn',
        sugesst: "Nhập"
    },
    bienSoXeId: {
        label: 'Biển số xe',
        sugesst: "Chọn"
    },
    bienSoXe: {
        label: 'Biển số xe',
        sugesst: "Nhập"
    },
    phiLuuDem: {
        label: 'Qua đêm',
        sugesst: "Nhập"
    },
    phiLuat: {
        label: 'Tiền luật/phí khác',
        sugesst: "Nhập"
    },
    phiVanChuyen: {
        label: 'Phí vận chuyển',
        sugesst: "Nhập"
    },
    phiVe: {
        label: 'Tiền vé',
        sugesst: "Nhập"
    },

    loaiNguonXe: {
        label: 'Nguồn xe',
        sugesst: "Chọn"
    },
    loaiXeKhachHang: {
        label: 'Loại xe KH',
        sugesst: "Nhập"
    },
    loaiXeNhaCungCap: {
        label: 'Loại xe NCC',
        sugesst: "Nhập"
    },
    taiXe: {
        label: 'Lái xe',
        sugesst: "Nhập"
    },
    nhaCungCap: {
        label: 'Nhà cung cấp',
        sugesst: "Chọn"
    },
    // trangThaiHQ: {
    //     label: 'TTHQ',
    //     sugesst: "Nhập"
    // },
    diemTraHang: {
        label: 'Điểm trả hàng',
        sugesst: "Nhập"
    },
    luongHangVe: {
        label: 'Lượng hàng về',
        sugesst: "Nhập"
    },
}

export const getLabelForm = (key: keyof DispatchFormData): string => FORM_CONFIG[key]?.label
export const getWarningForm = (key: keyof DispatchFormData): string =>
    "Vui lòng " + String(FORM_CONFIG[key]?.sugesst + ' ' + FORM_CONFIG[key]?.label).toLocaleLowerCase()
export const getPlaceHolderForm = (key: keyof DispatchFormData): string => 
    FORM_CONFIG[key]?.sugesst + ' ' + String(FORM_CONFIG[key]?.label).toLocaleLowerCase()


export const getFormKeyList = (key: IModalKey): keyof DispatchFormData => {
    switch (key) {
        case "listKhachHang":
            return "khachHang"
        case "listNhaCungCap":
            return "nhaCungCap"
        case "listLaiXe":
            return "taiXe"
        case "listXeTrong":
            return "bienSoXeId"
        case "listFile":
            return "file"
        case 'listNguonXe':
            return "loaiNguonXe"
    }
}
export const getTitleModal = (key: IModalKey): string => {
    switch (key) {
        case "listKhachHang":
            return "Chọn khách hàng"
        case "listNhaCungCap":
            return "Chọn nhà cung cấp"
        case "listLaiXe":
            return "Chọn tài xế"
        case "listXeTrong":
            return "Chọn xe"
        case "listFile":
            return "Chọn file"
        case 'listNguonXe':
            return "Chọn nguồn xe"
    }
}
