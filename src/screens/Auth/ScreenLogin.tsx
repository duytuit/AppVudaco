import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, View, Platform, Text, StyleSheet, TouchableOpacity, ActivityIndicator, } from 'react-native';
import { api } from '@api/index';
import { IconApp, InputApp } from '@components';
import { init } from '@api/init';
import MMKVStorage from "@lib/MMKVStorage";
import { useUser } from '@stores/user';
import { Notify } from '@components';
import { isChars, } from '@utils/checkValidate';
import LinearGradient from 'react-native-linear-gradient';
import { IUser } from '@api/ApiType';
import { COLORS } from '@assets/colors';
import Logger from '@utils/Logger';
import { Loading } from '@components/Loading';
export default function ScreenLogin() {
    async function onLogin() {
        try {
            if (!isChars(password) || !isChars(username)) {
                setError('Vui lòng nhập đầy đủ thông tin')
                return
            }
            Loading.show()
            Notify.clear()
            api.current.setExpired(false)
            const res = await api.login({
                Username: username.trim(),
                Password: password.trim(),
                Type: 'app',
                deviceId: Date.now().toString()
            })

            if (res.success && res.data?.accessToken) {
                Logger.event('login menual', { username, password })
                useUser.getState().setToken(res.data.accessToken)
                useUser.getState().setUser(res.data.employee as any)
                MMKVStorage.setKey('@USER', res.data.employee)
                MMKVStorage.setKey('@ACCESS_TOKEN', res.data.accessToken)
                MMKVStorage.setKey('@USERNAME', username.trim())
                MMKVStorage.setKey('@PASSWORD', password.trim())
                init()
            } else {
                Notify.error('Đăng nhập không thành công');
            }
        } catch (error) {
            console.info('error lgoin', error);
        }
        finally {
            Loading.hide()
        }
    }


    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [saveAccount, setSaveAccount] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [secureTextEntry, setSecureTextEntry] = useState(__DEV__ ? false : true)
    useEffect(() => {
        if (MMKVStorage.getBool('@SAVE_ACCOUNT')) {
            try {
                const _user_name = MMKVStorage.getKey('@USERNAME')
                const _pass_word = MMKVStorage.getKey('@PASSWORD')
                setUsername(_user_name)
                setPassword(_pass_word)
            } catch (error) {
                console.info("async4", error)
            }

            setSaveAccount(true)
        }
    }, [])
    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <LinearGradient
                colors={['#5b7cfa', '#8f5cf7']}
                style={styles.header}
            >
                <View style={styles.logoCircle}>
                    <Text style={styles.logoText}>V</Text>
                </View>
                <Text style={styles.logoTitle}>VUDACO</Text>
            </LinearGradient>

            <View style={styles.card}>
                <Text style={styles.title}>Chào mừng bạn !</Text>
                <View style={styles.input}>
                    <InputApp
                        placeholder="Tên đăng nhập"
                        placeholderTextColor="#aaa"
                        value={username}
                        onChangeText={setUsername}
                        style={styles.inputText}
                    />
                </View>
                <View style={styles.input}>
                    <InputApp
                        placeholder="Mật khẩu"
                        placeholderTextColor="#aaa"
                        secureTextEntry={secureTextEntry}
                        value={password}
                        onChangeText={setPassword}
                        style={styles.inputText}
                    />
                    <IconApp
                        alignSelf='auto'
                        onPress={() => setSecureTextEntry(!secureTextEntry)}
                        name="lock-closed-outline"
                        size={18}
                        color="#aaa"
                    />
                </View>
                <View style={styles.options}>
                    <TouchableOpacity
                        onPress={() => {
                            if (saveAccount) {
                                MMKVStorage.setBool('@SAVE_ACCOUNT', false)
                                setSaveAccount(false)
                            } else {
                                MMKVStorage.setBool('@SAVE_ACCOUNT', true)
                                setSaveAccount(true)
                            }
                        }}
                        style={{ flexDirection: 'row', alignItems: 'center' }}
                    >
                        {saveAccount && <IconApp name="checkbox" size={18} color={COLORS.primary} />}
                        {!saveAccount && <IconApp name="square-outline" size={18} color="#555" />}
                        <Text style={styles.optionText}>Ghi nhớ mật khẩu</Text>
                    </TouchableOpacity>
                </View>
                {error && <Text style={styles.error}>{error}</Text>}
                <TouchableOpacity style={styles.loginBtn} onPress={onLogin}>
                    {loading ? (
                        <ActivityIndicator />
                    ) : (
                        <Text style={styles.loginText}>Đăng nhập</Text>
                    )}
                </TouchableOpacity>
            </View>
            <LoginSimple />
        </KeyboardAvoidingView>
    );
}
const LoginSimple = () => {
    async function onLoginSimple(username: string, password: string) {
        try {
            Logger.event('login default', { username, password })
            Loading.show()
            Notify.clear()
            api.current.setExpired(false)
            const res = await api.login({
                Username: username.trim(),
                Password: password.trim(),
                Type: 'app',
                deviceId: Date.now().toString()
            })
            if (res.success && res.data?.accessToken) {
                useUser.getState().setToken(res.data.accessToken)
                useUser.getState().setUser(res.data.employee as IUser)
                MMKVStorage.setKey('@USER', res.data.employee)
                MMKVStorage.setKey('@ACCESS_TOKEN', res.data.accessToken)
                MMKVStorage.setKey('@USERNAME', username.trim())
                MMKVStorage.setKey('@PASSWORD', password.trim())
                init()
            } else {
                Notify.error('Đăng nhập không thành công');
            }
        } catch (error) {
            console.info('error lgoin', error);
        }
        finally {
            Loading.hide()
        }
    }
    return (
        <View style={styles.container}>
            <Text style={styles.label}>LỰA CHỌN ĐĂNG NHẬP</Text>
            <View style={styles.listContainer}>

                <TouchableOpacity onPress={() => onLoginSimple("0964769001", "123456")} style={styles.row}>
                    <View style={[styles.dot, { backgroundColor: '#007AFF' }]} />
                    <Text style={[styles.loginText, { color: '#007AFF' }]}>{'Login với Điều xe'}</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => onLoginSimple("0964769002", "123456")} style={styles.row}>
                    <View style={[styles.dot, { backgroundColor: '#34C759' }]} />
                    <Text style={[styles.loginText, { color: '#34C759' }]}>{'Login với Lái xe'}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => onLoginSimple("0964769003", "123456")} style={styles.row}>
                    <View style={[styles.dot, { backgroundColor: '#5856D6' }]} />
                    <Text style={[styles.loginText, { color: '#5856D6' }]}>{'Login với Quản lý'}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => onLoginSimple("0964769004", "123456")} style={styles.row}>
                    <View style={[styles.dot, { backgroundColor: '#FF0000' }]} />
                    <Text style={[styles.loginText, { color: '#FF0000' }]}>{'Login với Văn phòng'}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => onLoginSimple("0911112901", "0911112901")} style={styles.row}>
                    <View style={[styles.dot, { backgroundColor: '#CC00FF' }]} />
                    <Text style={[styles.loginText, { color: '#CC00FF' }]}>{'Login với Khách hàng'}</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#FFFFFF',
        margin: 20,
        borderRadius: 10,
    },
    label: {
        fontSize: 12,
        fontWeight: '700',
        color: '#8E8E93',
        marginBottom: 15,
        letterSpacing: 1,
    },
    listContainer: {
        borderTopWidth: 1,
        borderTopColor: '#F2F2F7',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#F2F2F7',
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 12,
    },
    header: {
        height: 260,
        justifyContent: 'center',
        alignItems: 'center',
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
    },

    logoCircle: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },

    logoText: {
        fontSize: 28,
        fontWeight: '800',
        color: '#6a5af9',
    },

    logoTitle: {
        color: '#fff',
        fontWeight: '700',
        letterSpacing: 2,
    },

    card: {
        backgroundColor: '#fff',
        marginHorizontal: 20,
        marginTop: -80,
        borderRadius: 20,
        padding: 24,
        elevation: 6,
    },

    title: {
        fontSize: 22,
        fontWeight: '700',
        marginBottom: 20,
    },

    input: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f2f2f2',
        borderRadius: 30,
        paddingHorizontal: 16,
        height: 46,
        marginBottom: 12,
    },

    inputText: {
        flex: 1,
        fontSize: 14,
    },

    options: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginVertical: 10,
    },

    checkbox: {
        width: 14,
        height: 14,
        borderRadius: 4,
        borderWidth: 1,
        marginRight: 6,
    },

    optionText: {
        fontSize: 12,
        color: '#555',
        marginLeft: 5
    },

    forgot: {
        fontSize: 12,
        color: '#6a5af9',
    },

    loginBtn: {
        borderWidth: 1.5,
        borderColor: '#6a5af9',
        borderRadius: 30,
        height: 46,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
    },

    loginText: {
        color: '#6a5af9',
        fontWeight: '600',
    },

    signup: {
        textAlign: 'center',
        fontSize: 12,
        marginTop: 14,
        color: '#777',
    },

    signupLink: {
        color: '#6a5af9',
        fontWeight: '600',
    },

    social: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 20,
        marginTop: 14,
    },

    error: {
        color: 'red',
        fontSize: 12,
        marginBottom: 6,
    },
})