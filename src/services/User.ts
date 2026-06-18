import { IEmployee, ILaiXe } from "@api/ApiType";

export const getEmployeeName = (employee: IEmployee | null, d = '') => {
    return employee ? `${employee.first_name || ''} ${employee.last_name || ''}`.trim() : d
}
export const getDriverName = (employee: ILaiXe | null, d = '') => {
    return employee ? `${employee.firstName || ''} ${employee.lastName || ''}`.trim() : d
}