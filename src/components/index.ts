
import { Dimensions } from 'react-native'
export const screen_width = Dimensions.get('screen').width
export const screen_height = Dimensions.get('screen').height

export { Notify } from './Notify'
export { Loading } from './Loading'
export { default as LoadingProvider } from './Loading'
export { default as IconApp } from './Icon'
export { default as InputApp } from './InputApp'
export * from './layout'
export * from './MyRowItem'
export * from './MyModalSheet'
export * from './MyEmpty'