import React, { createRef } from 'react';
import Toast, { ToastInterface } from './Toast';
import ToastMesage from 'react-native-toast-message'


export class Notify extends React.Component {

	static toastRef = createRef<Toast>()
	static show(item: Partial<ToastInterface.IItem>) {
		if (this.toastRef.current?.push) {
			if (!item.title && !item.body) return
			this.toastRef.current.push(item);
		}
	}

	static clear() {
		if (this.toastRef.current?.clear) {
			this.toastRef.current.clear();
		}
	}
	static setRef(value: any) {
		if (value) {
			this.toastRef = value
		}
	}
	render() {
		return (
			<Toast ref={Notify.toastRef} />
		);
	}
	static success(body: string = '', title = "Thành công") {
		// Notify.show({ title, body, color: '#70FF6E' })
		ToastMesage.show({
			type: 'success',
			text1: title,
			text2: body
		})
	}
	static error(body: string = '', title = "Thất bại") {
		// Notify.show({ title, body, color: '#FFE091' })
		ToastMesage.show({
			type: 'error',
			text1: title,
			text2: body
		})

	}
};

