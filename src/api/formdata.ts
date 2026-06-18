import moment from "moment";
import { Platform } from "react-native";
import { isArray, isObject, } from "underscore";
function getUrlExtension(url: any) {
  if (url) {
    return url.split(/[#?]/)[0].split('.').pop().trim()
  }
}
export const encodeFormData = (body: any = {}, files = {}, alt: string) => {
  const filesKeys = Object.keys(files)
  const bodyKeys = Object.keys(body)
  try {
    const form = new FormData()
    if (isObject(files)) {
      filesKeys.forEach(field => {
        const fileItem = files[field]
        if (isArray(fileItem)) {
          fileItem.forEach(item => {
            form.append(field, encodeFile(item, alt) as any)
          })
        } else if (isObject(fileItem)) {
          form.append(field, encodeFile(fileItem, alt) as any)
        }
      })
    }
    bodyKeys
      .filter(i => !filesKeys.includes(i))
      .forEach(key => {
        if (body[key] && typeof body[key] === 'object') {
          form.append(key, JSON.stringify(body[key]))
        } else if (body[key] || body[key] === 0) {
          form.append(key, body[key])
        }
      })
    return form
  } catch (error) {
    console.error('encodeFormData-error', error)
  }
}
const encodeFile = (item: any, fileName = "file") => {
  const type = getUrlExtension(item?.name ?? item?.fileName)
  const name = fileName.toLowerCase() + "_" + moment().format('YYYYMMDDHHmmssSSS') + "_" + Math.floor(100 + Math.random() * 100) + "." + type
  return {
    name: name,
    type: item?.type ?? "image/jpg",
    size: item?.fileSize,
    uri: Platform.OS === 'ios' ? item?.uri.replace('file://', '') : item?.uri
  }
}

export const extraParams = (params: any) => {
  if (Object.keys(params).length == 0) return '';

  let query = '?';
  const body = Object.fromEntries(Object.entries(params).filter(([keys, value]) => value !== undefined && value !== null && value !== ""))
  let count = Object.keys(body).length;
  Object.keys(body).map((key: string, index) => {
    let and = (index + 1 != count ? '&' : '')
    if (isArray(body[key]))
      query += `${key}=${encodeURIComponent(JSON.stringify(body[key]))}` + and
    if (isObject(body[key]))
      query += `${key}=${encodeURIComponent(JSON.stringify(body[key]))}` + and

    else
      query += `${key}=${encodeURIComponent(`${body[key]}`)}` + and
  });
  return query;
};