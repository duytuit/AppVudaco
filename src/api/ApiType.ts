import { GetDetailTrip } from "./types/getDetailTrip";

export interface Page {
    pageSize?: number;
    page?: number;
}
export type IOption = {
    id: any
    value?: any
    label: string
    color?: string
}
export namespace notifications {
    export interface req { }
    export interface res { }
}

export namespace login {
    export interface req {
        Username: string;
        Password: string;
        Type: string;
        deviceId: string;
    }
    export interface res {
        accessToken: string;
        refreshToken: string;
        employee: Employee;
    }
}

export namespace changePassword {
    export interface req {
        id: any;
        newPassword: string;
        confirmPassword: string;
    }
    export interface res { }
}
export namespace userInfo {
    export interface req { }
    export interface res extends IUser { }
}
export namespace getVung {
    export interface req {
    }
    export interface res {
        pageNum: number;
        pageSize: number;
        first: number;
        total: number;
        data: Storage[];
    }
}
export namespace listXeTrong {
    export interface req {
        StorageId?: number;
    }
    export interface res {
        pageNum: number;
        pageSize: number;
        first: number;
        total: number;
        data: IXeTrong[];
    }
}
export namespace listKhachHang {
    export interface req {
        StorageId?: number;
    }
    export interface res {
        pageNum: number;
        pageSize: number;
        first: number;
        total: number;
        data: IKhachHang[];
    }
}
export namespace listNhaCungCap {
    export interface req {
        StorageId?: number;
    }
    export interface res {
        pageNum: number;
        pageSize: number;
        first: number;
        total: number;
        data: INhaCungCap[];
    }
}
export namespace listLaiXe {
    export interface req {
        StorageId?: number;
    }
    export type res = ILaiXe[]
}
export namespace listFile {
    export interface req {
        StorageId?: number;
        page: number
        pageSize: number
    }
    export interface res {
        pageNum: number;
        pageSize: number;
        first: number;
        total: number;
        data: IFile[];
    }
}
export namespace listNhanVien {
    export interface req {
    }
    export interface res {
        pageNum: number;
        pageSize: number;
        first: number;
        total: number;
        data: IEmployee[];
    }
}
export interface IEmployee {
    id: number
    code: string
    first_name: string
    last_name: string
    identity_card: any
    native_land: any
    addresss: any
    birthday: any
    status: any
    marital: any
    worker: any
    positions: any
    begin_date_company: string
    end_date_company: any
    storage_id: number
    created_by: number
    updated_by: number
    deleted_by: any
    created_at: string
    updated_at: string
    deleted_at: any
    avatar: any
    phone: string
    email: string
    bank_number: any
    bank_name: any
    user_id: number
    employee_departments: EmployeeDepartment[]
}

export interface EmployeeDepartment {
    id: number
    employee_id: number
    department_id: number
    positions: number
    storage_id: number
    created_by: any
    updated_by: any
    deleted_by: any
    deleted_at: any
    created_at: any
    updated_at: any
    unit_id: any
    dept_id: any
    team_id: any
    process_id: any
    permissions: any
}

export namespace listDieuXe {
    export interface req {
        StorageId?: number;
    }
    export interface res {
        pageNum: number;
        pageSize: number;
        first: number;
        total: number;
        data: IDieuXe[];
    }
}

export namespace danhDachDieuXe {
    export interface req {
        StorageId?: number;
        fromDate: string;
        toDate: string;
    }
    export interface res {
        pageNum: number;
        pageSize: number;
        first: number;
        total: number;
        data: IDieuXe[];
    }
}
export namespace taoDieuXe {
    export type req = FormDieuXe

    export interface res { }
}
export interface FormDieuXe {
    // ID kho / bãi lưu trữ
    StorageId: number | string
    // ngày điều xe
    serviceDate: string
    // 0: tài xế nội bộ, 1: tài xế bên ngoài
    isExternalDriver: number
    // ID chi tiết khách hàng
    customerDetailId: number
    // Ghi chú
    note: any
    // Tuyến đường vận chuyển
    route: string
    // Loại xe phía khách hàng
    customerVehicleType: string
    // Giá bán cho khách hàng
    price: number
    // Giá bán cho khách hàng
    /** @deprecated */
    // sellingPrice: number
    // Giá mua từ nhà cung cấp
    purchasePrice: number
    // Loại xe phía nhà cung cấp
    supplierVehicleType: string
    // Phí tài xế
    driverFee: number
    // ID chi tiết nhà cung cấp
    supplierDetailId: number
    // Biển số xe
    vehicleNumber: string
    // ID tài xế nội bộ (nhân viên)
    employeeDriverId: number
    // Phí ăn uống
    mealFee: number
    // Trạng thái thông quan (0: chưa, 1: rồi)
    /** @deprecated */
    // customsStatus: number

    // Phí vé / cầu đường / bến bãi
    ticketFee: number
    // Phí lưu đêm
    overnightFee: number
    // Phí phạt/phiLuat
    penaltyFee: number


    //lượng hàng về
    goodsFee: number
    //deliveryPoint
    deliveryPoint: string
    // ID thông tin file đính kèm
    fileInfoId: number
    // ID phương tiện
    vehicleId: any

}
export namespace updateDebit {
    export interface req {
        StorageId: number;
        id: number;
        billId: any;
        supplierBillId: any;
        vehicleId: any;
        customerDetailId: number;
        supplierDetailId: number;
        employeeStaffId: any;
        employeeDriverId: number;
        storageId: number;
        dispatchCode: string;
        name: string;
        serviceDate: string;
        purchaseAccountingDate: any;
        purchasePrice: number;
        price: number;
        vat: number;
        purchaseVat: number;
        purchaseCom: number;
        priceCom: number;
        driverFee: number;
        mealFee: number;
        ticketFee: number;
        overnightFee: number;
        penaltyFee: number;
        goodsFee: number;
        note: any;
        customerVehicleType: string;
        supplierVehicleType: string;
        vehicleNumber: string;
        fileInfo: any;
        partnerName: string;
        route: string;
        isExternalDriver: number;
        customsStatus: number;
    }
    export interface res { }
}

export namespace chiTietDieuXe {
    export interface req {
        // StorageId: number;
        id: number;
    }
    export type res = GetDetailTrip
}

export namespace chiTietFile {
    export interface req {
        StorageId: number;
        id: number;
        type: number;
    }
    export interface res { }
}

export namespace xoaDieuXe {
    export interface req {
        id: number;
    }
    export interface res { }
}

export namespace updateDriverStatus {
    export interface req {
        id: number;
        driverStatus: number;
    }
    export interface res { }
}

export namespace listComment {
    export interface req extends Page {
        StorageId: number;
        postId?: number;
    }
    export interface res {
        pageNum: number;
        pageSize: number;
        first: number;
        total: number;
        data: IComment[];
    }
}

export namespace createComment {
    export interface req {
        id: number;
        storageId: number;
        postId: number;
        message: string;
        attachmentInfo: {
            files: string[];
            images: string[];
        };
        parentId: any;
        employeeId: number;
    }
    export interface res { }
}

export namespace deleteComment {
    export interface req {
        id: number;
        storageId: number;
    }
    export interface res { }
}

export namespace dispatchByDriver {
    export interface req extends Page {
        StorageId: number;
        EmployeeDriverId?: number;
    }
    export interface res {
        pageNum: number;
        pageSize: number;
        first: number;
        total: number;
        data: IDieuXe[];
    }
}

export namespace createLeaveRequest {
    export interface req {
        id?: number;
        storageId: number;
        employeeId: number | string;
        leaveRequestDto: {
            Date: string;
            DurationLeave: number;
            IsPaidLeave: number;
        }[];
        note: string;
    }
    export interface res {
        id: number
    }
}

export namespace updateLeaveRequest {
    export interface req extends createLeaveRequest.req { }
    export interface res { }
}

export namespace deleteLeaveRequest {
    export interface req {
        id: number;
        storageId?: number;
    }
    export interface res { }
}

export namespace listLeaveRequest {
    export interface req extends Page {
        StorageId: number;
    }
    export type res = {
        pageNum: number
        pageSize: number
        first: number
        total: number
        data: Array<INghiPhep>
    }

}

export type INghiPhep = {
    id: any
    storage_id: any
    employee_id: any
    description: any
    confirm_by: any
    confirm_at: any
    status: any
    type: any
    note: any
    total_day_has_paid_leave: any
    total_day_no_paid_leave: any
    created_by: any
    created_at: any
    updated_by: any
    updated_at: any
    deleted_by: any
    deleted_at: any
}
export namespace changeLeaveRequestStatus {
    export interface req {
        Id: number;
        Status: number;
    }
    export interface res { }
}

export namespace listNotify {
    export interface req extends Page {
        StorageId: number;
    }
    export type res = {
        pageNum: number
        pageSize: number
        first: number
        total: number
        data: Array<INotify>
    }

}
export type INotify = {
    id: number
    storage_id: number
    employee_id: number
    title: string
    description: string
    status: number
    type: number
    image: string
    created_by: number
    created_at: string
    updated_by: any
    updated_at: any
    deleted_by: any
    deleted_at: any

}
export namespace uploadSingle {
    export interface req {
        file: any;
    }
    export interface res {
        path: string;
    }
}

export namespace uploadMultiple {
    export interface req {
        files: any[];
    }
    export interface res { }
}
export namespace pushFcm {
    export interface req {
        userId: string | number
        deviceToken: string | number
        platform: string | number
        deviceId: string | number
        env: 'dev' | 'prod'
    }
    export interface res { }
}

export interface IComment {
    id: number;
    storage_id: number;
    post_id: number;
    type: number;
    message: string;
    attach: string;
    parent_id: any;
    employee_id: number;
    created_by: number;
    created_at: string;
    updated_by: any;
    updated_at: string;
    employee?: IEmployee;
}

export interface ILeaveRequest {
    id: number;
    employeeId: number;
    status: number;
    note: string;
    createdAt: string;
}



export interface Employee {
    id: number;
    code: string;
    firstName: string;
    lastName: string;
    identityCard: any;
    nativeLand: any;
    addresss: any;
    birthday: any;
    status: any;
    marital: any;
    worker: any;
    positions: any;
    beginDateCompany: string;
    endDateCompany: any;
    storageId: number;
    createdBy: number;
    updatedBy: number;
    deletedBy: any;
    createdAt: string;
    updatedAt: string;
    deletedAt: any;
    avatar: any;
    phone: string;
    email: string;
    bankNumber: any;
    bankName: any;
    userId: number;
    employeeDepartment: any;
    departments: Department[];
}

export interface Department {
    id: number;
    code: string;
    name: string;
    parentId: number;
    status: number;
    storageId: number;
    createdBy: number;
    updatedBy: any;
    deletedBy: any;
    deletedAt: any;
    createdAt: string;
    updatedAt: string;
    permissions: IPermisison[];
}

export interface IUser {
    id: number;
    code: string;
    firstName: string;
    lastName: string;
    identityCard: any;
    nativeLand: any;
    addresss: any;
    birthday: any;
    status: any;
    marital: any;
    worker: any;
    positions: any;
    beginDateCompany: string;
    endDateCompany: any;
    storageId: number;
    createdBy: number;
    updatedBy: number;
    deletedBy: any;
    createdAt: string;
    updatedAt: string;
    deletedAt: any;
    avatar: any;
    phone: string;
    email: string;
    bankNumber: any;
    bankName: any;
    userId: number;
    employeeDepartment: any;
    departments: Department[];
    permissions: IPermisison[];
}

export interface Department {
    id: number;
    code: string;
    name: string;
    parentId: number;
    status: number;
    storageId: number;
    createdBy: number;
    updatedBy: any;
    deletedBy: any;
    deletedAt: any;
    createdAt: string;
    updatedAt: string;
    permissions: IPermisison[];
}
export interface Storage {
    id: number;
    code: string;
    name: string;
    note: any;
    address: any;
    created_by: number;
    updated_by: any;
    deleted_by: any;
    deleted_at: any;
    created_at: string;
    updated_at: string;
}
export interface IXeTrong {
    id: number;
    number_code: string;
    is_external_driver: number;
    storage_id: number;
    note: any;
    created_by: number;
    updated_by: any;
    deleted_by: any;
    deleted_at: any;
    created_at: string;
    updated_at: string;
}
export interface IKhachHang {
    id: number;
    code: string;
    partner_id: number;
    note: any;
    storage_id: number;
    status: number;
    created_by: number;
    updated_by: number;
    deleted_by: any;
    deleted_at: any;
    created_at: string;
    updated_at: string;
    partners: Partners;
}
export interface Partners {
    id: number;
    code: any;
    name: string;
    address: string;
    tax_code: string;
    phone: string;
    email: any;
    bank_account: any;
    allowed_debt_days: any;
    max_debt: any;
    note: any;
    storage_id: number;
    abbreviation: string;
    created_by: number;
    updated_by: number;
    deleted_by: any;
    deleted_at: any;
    created_at: string;
    updated_at: string;
}
export interface INhaCungCap {
    id: number;
    code: string;
    partner_id: number;
    note: any;
    storage_id: number;
    status: number;
    created_by: number;
    updated_by: any;
    deleted_by: any;
    deleted_at: any;
    created_at: string;
    updated_at: string;
    partners: Partners;
}
export interface ILaiXe {
    id: number;
    code: string;
    firstName: string;
    lastName: string;
    identityCard: any;
    nativeLand: any;
    addresss: any;
    birthday: any;
    status: any;
    marital: any;
    worker: any;
    positions: any;
    beginDateCompany: string;
    endDateCompany: any;
    storageId: number;
    createdBy: number;
    updatedBy: number;
    deletedBy: any;
    createdAt: string;
    updatedAt: string;
    deletedAt: any;
    avatar: any;
    phone: string;
    email: string;
    bankNumber: any;
    bankName: any;
    userId: number;
    employeeDepartment: any;
    departments: any;
    permissions: any;
}
export interface IFile {
    id: number
    customer_detail_id: number
    accounting_date: string
    storage_id: number
    file_number: string
    declaration: string
    bill: string
    quantity: string
    container_code: any
    sales: string
    type: number
    feature: number
    declaration_quantity: number
    declaration_type: number
    business: number
    occurrence: number
    note: any
    created_by: number
    updated_by: number
    deleted_by: any
    deleted_at: any
    created_at: string
    updated_at: string
    abbreviation: string
}

export type IPermisison =
    | 'laixe'
    | 'vanphong'
    | 'giaonhan'
    | 'quanly'
    | 'dieuxe';
export interface IDieuXe {
    id: number
    bill_id: any
    supplier_bill_id: any
    vehicle_id: number
    customer_detail_id: number
    supplier_detail_id: any
    file_info_id: number
    employee_staff_id: any
    employee_driver_id: number
    storage_id: number
    service_id: any
    service_detail: any
    type: number
    dispatch_code: string
    name: string
    accounting_date: string
    service_date: string
    service_status: number
    purchase_accounting_date: any
    purchase_price: number
    purchase_vat: number
    price: number
    vat: number
    purchase_com: number
    price_com: number
    driver_fee: number
    meal_fee: number
    ticket_fee: number
    overnight_fee: number
    penalty_fee: number
    goods_fee: number
    purchase_status: number
    status: number
    driver_status: number
    data: string
    purchase_bill: any
    bill: any
    link_bill: any
    code_bill: any
    note: any
    purchase_note: any
    customer_vehicle_type: string
    supplier_vehicle_type: any
    vehicle_number: string
    approved_by_user: any
    approval_time: any
    cus_bill: string
    cus_bill_date: string
    sup_bill: any
    sup_bill_date: any
    created_by: number
    updated_by: number
    deleted_by: any
    deleted_at: any
    created_at: string
    updated_at: string
    cf_note: any
    cf_status: number
    cf_status_confirm: number
    cf_updated_at: string
    cf_updated_by: number
}
export interface IFileDetail {
    id: number;
    customerDetailId: number;
    storageId: number;
    accountingDate: string;
    fileNumber: string;
    declaration: string;
    bill: string;
    quantity: string;
    containerCode: string;
    sales: string;
    type: number;
    feature: number;
    declarationQuantity: number;
    declarationType: number;
    business: number;
    occurrence: number;
    note: any;
    receiptId: any;
    createdBy: number;
    updatedBy: number;
    deletedBy: any;
    deletedAt: any;
    createdAt: string;
    updatedAt: string;
    fileInfoDetails: any;
    debits: any;
}

export interface IDieuXeDetail {
    id: number
    billId: any
    supplierBillId: any
    vehicleId: any
    customerDetailId: number
    supplierDetailId: number
    employeeStaffId: any
    employeeDriverId: number
    fileInfoId: any
    storageId: number
    type: number
    serviceId: any
    serviceDetail: any
    dispatchCode: string
    name: string
    serviceDate: string
    accountingDate: string
    purchaseAccountingDate: any
    purchasePrice: number
    price: number
    vat: number
    purchaseVat: number
    purchaseCom: number
    priceCom: number
    driverFee: number
    mealFee: number
    ticketFee: number
    overnightFee: number
    penaltyFee: number
    goodsFee: number
    deliveryPoint: any
    status: number
    purchaseStatus: number
    serviceStatus: number
    driverStatus: number
    data: string
    note: string
    purchaseNote: any
    bill: any
    purchaseBill: any
    linkBill: any
    codeBill: any
    customerVehicleType: string
    supplierVehicleType: string
    approvedByUser: any
    approvalTime: any
    vehicleNumber: string
    cusBill: any
    cusBillDate: any
    supBill: any
    supBillDate: any
    createdBy: number
    updatedBy: number
    deletedBy: any
    deletedAt: any
    createdAt: string
    updatedAt: string
    fileInfo: any
    receipt: any
    customerDetail: CustomerDetail
    supplierDetail: SupplierDetail
}

export interface CustomerDetail {
    id: number
    code: any
    name: string
    address: string
    taxCode: string
    phone: string
    email: any
    bankAccount: any
    allowedDebtDays: any
    maxDebt: any
    note: any
    storageId: number
    userId: number
    abbreviation: string
    createdBy: number
    updatedBy: number
    deletedBy: any
    deletedAt: any
    createdAt: string
    updatedAt: string
    partnerDetails: any
}

export interface SupplierDetail {
    id: number
    code: any
    name: string
    address: string
    taxCode: string
    phone: string
    email: any
    bankAccount: any
    allowedDebtDays: any
    maxDebt: any
    note: any
    storageId: number
    userId: number
    abbreviation: string
    createdBy: number
    updatedBy: number
    deletedBy: any
    deletedAt: any
    createdAt: string
    updatedAt: string
    partnerDetails: any
}

export namespace salaryByCycleName {
    export interface req {
        storageId: number;
        employeeId: number;
        baseSalary: number;
        fromDate: string;
        toDate: string;
        cycleName: string;
    }
    export interface res {
        fileUrl: string;
    }
}

export namespace salaryCalculation {
    export interface req {
        storageId: number;
        employeeId: number;
        baseSalary: number;
        fromDate: string;
        toDate: string;
        cycleName: string;
    }
    export interface res {
        fileUrl: string;
    }
}


