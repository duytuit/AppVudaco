export enum __APP__ {
    SPLASH = 'splash',
    APP = 'app',
    AUTH = 'auth',
    MAINTAIN = 'maintain'

}
export type AppName = 'splash' | 'app' | 'auth' | 'maintain'



export const DieuXeStatus: Record<string, { id: number, label: string, value: number, color: string }> = {
    0: { id: 0, value: 0, label: "Chưa nhận chuyến", color: "#ffb700ff" },
    1: { id: 1, value: 1, label: "Đã nhận chuyến", color: "#00A6FF" },
    2: { id: 2, value: 2, label: "Đã hoàn thành", color: "#00bf2dff" },
    3: { id: 3, value: 3, label: "Đổi ca", color: "#FF0000" },
}
export const NghiPhepStatus: Record<string, { id: number, label: string, value: number, color: string }> = {
    0: { id: 0, value: 0, label: "Chưa duyệt", color: "#ffb700ff" },
    1: { id: 1, value: 1, label: "Đã duyệt", color: "#00bf2dff" },
    2: { id: 2, value: 2, label: "Từ chối", color: "#FF0000" },
}