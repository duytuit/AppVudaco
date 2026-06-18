import { IPermisison, IUser } from "@api/ApiType";
import { useUser } from "@stores/user";

export class Permission {

    static getBottomTab() { }
    static isService(permissions: IPermisison[]) {
        if (permissions.length == 0) return true;
        try {
            const user = useUser.getState().user
            if (!user?.permissions?.length) return false;

            return user.permissions.some(p =>
                permissions.includes(p)
            );
        } catch (error) {
            return true
        }

    }
    static get isQuanLy() {
        return this.isPerson('quanly')
    }
    static get isDieuxe() {
        return this.isPerson('dieuxe')
    }
    static get isLaixe() {
        return this.isPerson('laixe')
    }
    static get isVanPhong() {
        return this.isPerson('vanphong')
    }
    static isPerson(permissions: IPermisison) {
        const user = useUser.getState().user
        if (!user?.permissions?.length) return false;
        return user.permissions.some(p => p == permissions)
    }
}