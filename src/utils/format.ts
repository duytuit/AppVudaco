export function formatSizeUnits(bytes: any) {
  if (bytes >= 1073741824) {
    bytes = (bytes / 1073741824).toFixed(2) + ' GB'
  } else if (bytes >= 1048576) {
    bytes = (bytes / 1048576).toFixed(2) + ' MB'
  } else if (bytes >= 1024) {
    bytes = (bytes / 1024).toFixed(2) + ' KB'
  } else if (bytes > 1) {
    bytes = bytes + ' bytes'
  } else if (bytes == 1) {
    bytes = bytes + ' byte'
  } else {
    bytes = '0 bytes'
  }
  return bytes
}
import { isArray, isEmpty, isNumber, isObject, isString } from 'underscore'

export const get_day_of_time = (d1: any, d2: any) => {
  let ms1 = d1.getTime()
  let ms2 = d2.getTime()
  let cc = (ms2 - ms1) / (24 * 60 * 60 * 1000)
  // console.log(cc)
  return Math.ceil(cc)
}
export const get_hours_of_time = (d1: any, d2: any) => {
  let ms1 = d1.getTime()
  let ms2 = d2.getTime()
  let cc = (ms2 - ms1) / (60 * 60 * 1000)
  // console.log(cc)
  return Math.ceil(cc)
}
export const get_second_of_time = (d1: any, d2: any) => {
  let ms1 = d1.getTime()
  let ms2 = d2.getTime()
  let cc = (ms2 - ms1) / 1000
  // console.log(cc)
  return Math.ceil(cc)
}
export const get_time_of = (
  d1: any,
  d2: any,
  type: 'day' | 'hours' | 'minute' | 'second',
) => {
  let ms1 = d1.getTime()
  let ms2 = d2.getTime()
  let cc = 0
  switch (type) {
    case 'day':
      cc = (ms2 - ms1) / (24 * 60 * 60 * 1000)
      break
    case 'hours':
      cc = (ms2 - ms1) / (60 * 60 * 1000)
      break
    case 'minute':
      cc = (ms2 - ms1) / (60 * 1000)
      break
    case 'second':
      cc = (ms2 - ms1) / 1000
      break
    default:
      break
  }

  // console.log(cc)
  return Math.ceil(cc)
}
export function formatLike(num: number) {
  if (!isNumber(num)) return ''
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  } else {
    return num.toString();
  }
}
export function moneyFormat(price: any, vnd = ' VND') {
  if (price === 0) return '0' + vnd
  if (!price) return '0'
  const pieces = parseFloat(price)
    .toFixed(0)
    .split('') //phantach chuoi thaeo ki tu
  let ii = pieces.length - 3 //toFixed:chuyen thanh chuoi giu lai thap phan()
  while (ii > 0) {
    pieces.splice(ii, 0, '.') //xoa 0 pt vt ii them vao .
    ii -= 3 //1,234,567
  }
  return pieces.join('') + vnd
}
export const arrayData = (data: any) => {
  if (isEmpty(data)) return []
  if (data) {
    if (Array.isArray(data)) return data
    return []
  }
  return []
}
export function clearVietNamese(str: string) {
  var AccentsMap = [
    'aàảãáạăằẳẵắặâầẩẫấậ',
    'AÀẢÃÁẠĂẰẲẴẮẶÂẦẨẪẤẬ',
    'dđ',
    'DĐ',
    'eèẻẽéẹêềểễếệ',
    'EÈẺẼÉẸÊỀỂỄẾỆ',
    'iìỉĩíị',
    'IÌỈĨÍỊ',
    'oòỏõóọôồổỗốộơờởỡớợ',
    'OÒỎÕÓỌÔỒỔỖỐỘƠỜỞỠỚỢ',
    'uùủũúụưừửữứự',
    'UÙỦŨÚỤƯỪỬỮỨỰ',
    'yỳỷỹýỵ',
    'YỲỶỸÝỴ',
  ]
  for (var i = 0; i < AccentsMap.length; i++) {
    var re = new RegExp('[' + AccentsMap[i].substr(1) + ']', 'g')
    var char = AccentsMap[i][0]
    str = str.replace(re, char)
  }
  return str
}

