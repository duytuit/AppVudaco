import AsyncStorage from '@react-native-async-storage/async-storage'
import { decodeJson } from '@utils/array'
import { isString } from 'underscore';
type keyStore = string
export const setStorage = (key: keyStore, value: any) => {
  // Log.g(`[${key}]`, 'setStorage')
  return AsyncStorage.setItem(key, JSON.stringify(value))
}
export const getStorage = async (key: keyStore) => {
  let data = await AsyncStorage.getItem(key)
  if (isString(data)) {
    return JSON.parse(data)
  }
  return null
}
export const multiRemove = async (list: keyStore[]) => {
  return AsyncStorage.multiRemove(list)
}
export const multiGet = async (list: keyStore[]) => {
  const data = await AsyncStorage.multiGet(list)
  if (data) {
    const newData = Object.assign({}, ...data.map(([key, value]) => ({ [key]: decodeJson(value) })));
    return newData
  }
  return {}
}
export const multiSet = async (list: any) => {
  const data = Object.entries(list).map(([key, value]) => ([key, JSON.stringify(value)]))
  //@ts-ignore
  return AsyncStorage.multiSet(data)
}


export const getDataFormStore = async (key: any, callBack: any) => {
  const data = await getStorage(key)
  callBack(data)
}
export const removeStorage = (key: any) => {
  return AsyncStorage.removeItem(key)
}
export const getAllKeys = async () => {
  return AsyncStorage.getAllKeys()
}
export const clearStorage = () => AsyncStorage.clear()