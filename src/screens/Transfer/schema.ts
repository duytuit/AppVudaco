import { z } from 'zod'
import { getWarningForm } from './config'

// Option schema dùng chung
const optionSchema = z
    .object({
        id: z.any(),
        label: z.string(),
    })
    .nullable()
    .optional()
// .refine(v => v !== null, {
//     message: 'Vui lòng chọn',
// });


export const dispatchSchema = z
    .object({
        // vungDuLieu: optionSchema.optional(),
        file: optionSchema.optional(),
        khachHang: optionSchema.refine(Boolean, { message: getWarningForm('khachHang') }),
        ngayDieuXe: optionSchema.refine(Boolean, { message: getWarningForm('ngayDieuXe') }),
        tuyenDuong: optionSchema.refine(Boolean, { message: getWarningForm('tuyenDuong') }),
        
        phiTaiXe: optionSchema.optional().nullable(),
        phiAnUong: optionSchema.optional().nullable(),
        giaMua: optionSchema.optional().nullable(),
        giaBan: optionSchema.optional().nullable(),
        loaiNguonXe: optionSchema.optional().nullable(),
        bienSoXeId: optionSchema.optional().nullable(),
        bienSoXe: optionSchema.optional().nullable(),
        phiVe: optionSchema.optional().nullable(),
        phiLuuDem: optionSchema.optional().nullable(),
        phiLuat: optionSchema.optional().nullable(),
        loaiXeKhachHang: optionSchema.optional().nullable(),
        loaiXeNhaCungCap: optionSchema.optional().nullable(),
        taiXe: optionSchema.optional().nullable(),
        nhaCungCap: optionSchema.optional().nullable(),
        diemTraHang: optionSchema.optional().nullable(),
        luongHangVe: optionSchema.optional().nullable(),
        ghiChu: optionSchema.optional().nullable(),
        // phiTaiXe: optionSchema.refine(Boolean, { message: getWarningForm('phiTaiXe') }),
        // phiAnUong: optionSchema.refine(Boolean, { message: getWarningForm('phiAnUong') }),
        // giaMua: optionSchema.refine(Boolean, { message: getWarningForm('giaMua') }),
        // giaBan: optionSchema.refine(Boolean, { message: getWarningForm('giaBan') }),
        // loaiNguonXe: optionSchema.refine(Boolean, { message: getWarningForm('loaiNguonXe') }),
        // bienSoXeId: optionSchema.optional().nullable(),
        // bienSoXe: optionSchema.optional().nullable(),
        // phiVe: optionSchema.refine(Boolean, { message: getWarningForm('phiVe') }),
        // phiLuuDem: optionSchema.refine(Boolean, { message: getWarningForm('phiLuuDem') }),
        // phiLuat: optionSchema.refine(Boolean, { message: getWarningForm('phiLuat') }),
        // loaiXeKhachHang: optionSchema.refine(Boolean, { message: getWarningForm('loaiXeKhachHang') }),
        // loaiXeNhaCungCap: optionSchema.refine(Boolean, { message: getWarningForm('loaiXeNhaCungCap') }),
        // taiXe: optionSchema.refine(Boolean, { message: getWarningForm('taiXe') }),
        // nhaCungCap: optionSchema.refine(Boolean, { message: getWarningForm('nhaCungCap') }),
        // diemTraHang: optionSchema.refine(Boolean, { message: getWarningForm('diemTraHang') }),
        // luongHangVe: optionSchema.refine(Boolean, { message: getWarningForm('luongHangVe') }),
        // ghiChu: optionSchema.refine(Boolean, { message: getWarningForm('ghiChu') }),




    })
    // ===== VALIDATE NGHIỆP VỤ =====
    .superRefine((data, ctx) => {
        // const hasBienSoXeId = !!data.bienSoXeId
        // const hasBienSoXe = !!data.bienSoXe

        // // ❌ cả 2 đều không có
        // if (!hasBienSoXeId && !hasBienSoXe) {
        //     ctx.addIssue({
        //         path: ['bienSoXeId'],
        //         code: z.ZodIssueCode.custom,
        //         message: getWarningForm('bienSoXeId')
        //     })

        //     ctx.addIssue({
        //         path: ['bienSoXe'],
        //         code: z.ZodIssueCode.custom,
        //         message: getWarningForm('bienSoXe')
        //     })
        // }
    })
