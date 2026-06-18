import { create } from 'zustand';
import { __APP__ } from '@api/constants';

type IState = {
    state: __APP__
    keyboard: boolean
    screenName:string
    switchApp: () => void
    setSplash: () => void
    switchAuth: () => void
    setKeyboard: (keyboard: boolean) => void
    setScreenName: (screen:string) => void
    clear: () => void

};
export const useApp = create<IState>((set, get) => ({
    state: __APP__.SPLASH,
    keyboard: false,
    screenName: '',
    setScreenName(screen:string) {
        set({ screenName: screen })
    },
    setKeyboard(keyboard: boolean) {
        set({ keyboard })
    },
    switchApp() {
        set({state: __APP__.APP })
    },
    setSplash() {
        set({state: __APP__.SPLASH })
    },
    switchAuth() {
        set({state: __APP__.AUTH })
    },
    clear() {
        set({
            state: __APP__.SPLASH
        });
    },
})); 