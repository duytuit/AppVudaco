import { isString } from 'underscore'

/**
 *
 * @param {String} value
 * @returns
 */
export const isPhone = (value: string) => {
  const checkPhoneCountry = /((09|03|07|08|05)+([0-9]{8})\b)/g
  // const checkPhoneCountry = /(([0-9]{9,})\b)/g
  if (!checkPhoneCountry.test(value)) return false
  return true
}
/**
 *
 * @param {String} value
 * @returns
 */
/**
 * Regex này sẽ thực thi các quy tắc sau:

Ít nhất một chữ cái viết hoa bằng tiếng Anh ,(?=.*?[A-Z])
Ít nhất một chữ cái tiếng Anh viết thường,(?=.*?[a-z])
Ít nhất một chữ số,(?=.*?[0-9])
Ít nhất một ký tự đặc biệt,(?=.*?[#?!@$%^&*-])
Chiều dài tối thiểu tám .{8,}(có neo)
 */
export const isPassword = (value: string) => {
  //app Home::khong dc it hon 8 ky tu
  // const checkPass = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}/

  // const checkPass = /^.{6,}$/
  const checkPass = /^\d{6}$/ ///dung là 6so
  if (!checkPass.test(value)) return false
  // if(isString(value)){
  //   if(value.trim())
  // }
  return true
}
/**
 *
 * @param {String} value
 * @returns
 */
export const isEmail = (email: string) => {
  const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
  return re.test(email.toLowerCase())
}
export const isChars = (str: string) => {
  if (!isString(str)) return false
  if (str.trim() === '') return false
  return true
}

function validatePhoneNumber(phoneNumber: any) {
  const numericRegex = /^[0-9]+$/;
  const prefixRegex = /^(09|06|07|05|08)/;

  if (
    numericRegex.test(phoneNumber) &&
    phoneNumber.length >= 9 &&
    phoneNumber.length <= 11 &&
    prefixRegex.test(phoneNumber.substring(0, 2))
  ) {
    return true;
  } else {
    return false;
  }
}
export function isUsername(username: string) {
  if (username.length >= 4) return true
  // Kiểm tra tên người dùng có độ dài từ 3 đến 16 ký tự, không chứa khoảng trắng, chỉ chứa ký tự chữ và số
  const usernameRegex = /^[a-zA-Z0-9]{3,16}$/;

  if (!usernameRegex.test(username)) {
    return false; // Không hợp lệ
  }

  return true; // Hợp lệ
}
export const isFullname = (fullname: string): boolean => {
  if (fullname.length >= 4) return true
  // Kiểm tra tên không chỉ chứa số và phải có ít nhất một ký tự chữ
  const fullnameRegex = /^[a-zA-Z\s]+$/;

  // Nếu chuỗi chỉ chứa số hoặc không khớp với biểu thức chính quy
  if (!fullnameRegex.test(fullname) || /^\d+$/.test(fullname)) {
    return false;
  }

  return true;
};
