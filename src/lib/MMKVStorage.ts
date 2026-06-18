import { isArray, isString } from 'underscore';
import { createMMKV, useMMKVListener, useMMKVString, useMMKVKeys } from 'react-native-mmkv';

export default class MMKVStorage {
	static mmkv =  createMMKV();

	static getString(key: Keys): string | null {
		try {
			return this.mmkv.getString(key) || null;
		} catch {
			return null;
		}
	}

	static setString(key: Keys, value: string) {
		this.mmkv.set(key, value)
	}

	static getBool(key: Keys): boolean | null {
		try {
			return this.mmkv.getBoolean(key) || null;
		} catch {
			return null;
		}
	}

	static setBool(key: Keys, value: boolean) {
		this.mmkv.set(key, value)
	}

	static getMap(key: Keys): object | null {
		try {
			const jsonString = this.mmkv.getString(key);
			return jsonString ? JSON.parse(jsonString) : null;
		} catch {
			return null;
		}
	}

	static setMap(key: Keys, value: object) {
		this.mmkv.set(key, JSON.stringify(value));
	}

	static removeItem(key: Keys) {
		this.mmkv.remove(key);
	}
	static removeMultipeItems(keys: Keys[]) {
		for (const key of keys) {
			this.removeItem(key);
		}
	}
	static setKey(key: Keys, value: any) { return this.mmkv.set(key, JSON.stringify(value)) }
	static getKey(key: Keys) {
		try {
			let data = this.mmkv.getString(key)
			if (isString(data)) { return JSON.parse(data) }
			return null
		}
		catch (error) { return null }
	}
	static getMultipleItems(keys: Keys[]) {
		try {
			const result: Partial<Record<Keys, any>> = {};

			keys.forEach(key => {
				const data = this.mmkv.getString(key);
				if (isString(data)) {
					result[key] = JSON.parse(data);
				} else {
					result[key] = null;
				}
			});

			return result;
		} catch {
			return null;
		}
	}
	static getAllKeys() {
		try {
			let data = this.mmkv.getAllKeys()
			return data
		}
		catch (error) { return null }
	}

}
type Keys =
	| "@TOKEN_FCM"
	| "@ACCESS_TOKEN"
	| "@DEVICE_ID"
	| "@USER"
	| "@PASSWORD"
	| "@USERNAME"
	| "@STORAGE_ID"
	| "@USER_ID"
	| "@STORAGE"
	| "@SAVE_ACCOUNT"
