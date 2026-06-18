import { Tutorials } from "./rootNavigation";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { IDieuXe, IFile } from "@api/ApiType";
export type ScreenParams<K extends keyof RootStackParamList> = NativeStackScreenProps<RootStackParamList, K>
type RootN = { screen?: any, params?: any }
type WithRootN<T> = {
    [K in keyof T]: T[K] & RootN
}
export type RootStackParamList = WithRootN<Record<Tutorials, {}> & {
    ScreenForgotOtp: { hash: string },
    ScreenCallDial: { phone: string },
    PageComment: { id: string },
    ScreenTransferDetail: { item: IDieuXe, fromTrip?: boolean },
    ScreenTransferNew: { id?: number, file?: IFile },
    ScreenTripChat: { trip: IDieuXe },
}>