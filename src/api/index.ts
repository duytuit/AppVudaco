import type *as ApiType from './ApiType';
import { Services } from './AxiosCreate';
import { BASE_URL } from '@api/env';
export class Api extends Services {
    login = (e: ApiType.login.req) => this.post<ApiType.login.res>('auth/login', e);

    userInfo = (e: ApiType.userInfo.req) => this.get<ApiType.userInfo.res>('employee/InfoEmployee?');
    getVung = (e: ApiType.getVung.req) => this.get<ApiType.getVung.res>('Storages/withUser')
    doiMatKhau = (e: ApiType.changePassword.req) => this.post<ApiType.changePassword.res>('Employee/ChangePassword', e);

    listXeTrong = (e: ApiType.listXeTrong.req) => this.get<ApiType.listXeTrong.res>('Vehicle', { params: e })
    listKhachHang = (e: ApiType.listKhachHang.req) => this.get<ApiType.listKhachHang.res>('Partner/PartnerDetail', { params: { ...e, status: 1 } })
    listNhaCungCap = (e: ApiType.listNhaCungCap.req) => this.get<ApiType.listNhaCungCap.res>('Partner/PartnerDetail', { params: { ...e, status: 2 } })
    listLaiXe = (e: ApiType.listLaiXe.req) => this.get<ApiType.listLaiXe.res>('employee/drivers', { params: e })
    listFile = (e: ApiType.listFile.req) => this.get<ApiType.listFile.res>('ContractFile/getFileNotDispatch', { params: e })
    listFile2 = async (e: ApiType.listFile.req) => {
        const res = await this.get<ApiType.listFile.res>('ContractFile/getFileNotDispatch', { params: e })
        if (res.success) {
            return {
                success: true,
                data: res.data?.data ?? [],
                count: res.data?.total ?? 0,
            }
        }
        return res
    }
    listNhanVien = (e: ApiType.listNhanVien.req) => this.get<ApiType.listNhanVien.res>('employee', { params: e })

    danhDachDieuXe = (params: ApiType.danhDachDieuXe.req) => this.get<ApiType.danhDachDieuXe.res>('Debit/dispatch', { params })
    danhDachDieuXe2 = (params: ApiType.danhDachDieuXe.req) => this.get<ApiType.danhDachDieuXe.res>('Debit/dispatch', { params })
        .then(e => e.mapper(values => values.data ?? []))
    taoDieuXe = (e: ApiType.taoDieuXe.req) => this.post<ApiType.taoDieuXe.res>('Debit/create', e)
    suaDieuXe = (e: ApiType.updateDebit.req) => this.post<ApiType.updateDebit.res>('Debit/updateDebit', e)
    chiTietDieuXe = (e: ApiType.chiTietDieuXe.req) => this.get<ApiType.chiTietDieuXe.res>('Debit/ShowWithFileInfoAsync', { params: e })
    chiTietFile = (e: ApiType.chiTietFile.req) => this.get<ApiType.chiTietFile.res>('ContractFile/show', { params: e })
    xoaDieuXe = (e: ApiType.xoaDieuXe.req) => this.post<ApiType.xoaDieuXe.res>('Debit/delete', e)

    capNhatTrangThaiLaiXe = (e: ApiType.updateDriverStatus.req) => this.post<ApiType.updateDriverStatus.res>('Debit/UpdateDriverStatus', e)

    danhSachTinNhan = (e: ApiType.listComment.req) => this.get<ApiType.listComment.res>('Comment', { params: e })
    danhSachTinNhan2 = (e: ApiType.listComment.req) => this.get<ApiType.listComment.res>('Comment', { params: e })
        .then(e => e.mapper(values => values.data ?? []))
    themTinNhan = (e: ApiType.createComment.req) => this.post<ApiType.createComment.res>('Comment/create', e)
    xoaTinNhan = (e: ApiType.deleteComment.req) => this.post<ApiType.deleteComment.res>('Comment/delete', e)

    danhSachChuyenDi = (e: ApiType.dispatchByDriver.req) => this.get<ApiType.dispatchByDriver.res>('Debit/DispatchByDriver', { params: e })
    danhSachChuyenDi2 = (e: ApiType.dispatchByDriver.req) => this.get<ApiType.dispatchByDriver.res>('Debit/DispatchByDriver', { params: e })
        .then(e => e.mapper(values => values.data ?? []))
    taoPhieuNghiPhep = (e: ApiType.createLeaveRequest.req) => this.post<ApiType.createLeaveRequest.res>('FormRequest/CreateLeaveRequest', e)
    suaPhieuNghiPhep = (e: ApiType.updateLeaveRequest.req) => this.post<ApiType.updateLeaveRequest.res>('FormRequest/UpdateLeaveRequest', e)
    xoaPhieuNghiPhep = (e: ApiType.deleteLeaveRequest.req) => this.post<ApiType.deleteLeaveRequest.res>('FormRequest/delete', e)
    danhSachNghiPhep = (e: ApiType.listLeaveRequest.req) => this.get<ApiType.listLeaveRequest.res>('FormRequest', { params: e })
    danhSachNghiPhep2 = (e: ApiType.listLeaveRequest.req) => this.get<ApiType.listLeaveRequest.res>('FormRequest', { params: e })
        .then(e => e.mapper(values => values.data ?? []))
    duyetNghiPhep = (e: ApiType.changeLeaveRequestStatus.req) => this.post<ApiType.changeLeaveRequestStatus.res>('FormRequest/ChangeStatus', e)

    danhSachThongBao = (e: ApiType.listNotify.req) => this.get<ApiType.listNotify.res>('Notify', { params: e })
        .then(e => e.mapper(values => values.data ?? []))
    uploadFile = (e: ApiType.uploadSingle.req) => this.postFile<ApiType.uploadSingle.res>('Upload/single', {}, { file: e.file })
    uploadFiles = (e: ApiType.uploadMultiple.req) => this.postFile<ApiType.uploadMultiple.res>('Upload/multiple', {}, { files: e.files }, 'files')
    pushFcm = (e: ApiType.pushFcm.req) => this.post<ApiType.pushFcm.res>('Device/register-token', e)
    salaryByCycleName = (e: ApiType.salaryByCycleName.req) => this.post<ApiType.salaryByCycleName.res>('PayrollPeriod/SalaryByCycleName', e);
    salaryCalculation = (e: ApiType.salaryCalculation.req) => this.post<ApiType.salaryCalculation.res>('PayrollPeriod/salary', e);
}

export const api = new Api(BASE_URL);