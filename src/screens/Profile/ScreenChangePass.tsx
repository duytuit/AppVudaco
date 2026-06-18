import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    KeyboardAvoidingView,
    Platform,
    Alert,
} from 'react-native';
import { Colors } from '@assets/colors';
import { IconApp, InputApp } from '@components';
import { api } from '@api/index';
import { useUser } from '@stores/user';
import { goBack } from '@navigation/rootNavigation';
import { Container, Notify } from '@components';

export default function ResetPasswordScreen() {

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const onReset = async () => {
        if (!password || !confirmPassword) {
            Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ thông tin');
            return;
        }
        if (password !== confirmPassword) {
            Alert.alert('Lỗi', 'Mật khẩu nhập lại không khớp');
            return;
        }
        if (password.length < 3) {
            Alert.alert('Lỗi', 'Mật khẩu phải ít nhất 3 ký tự');
            return;
        }
        const user = useUser.getState().user;
        if (!user) return;

        const res = await api.doiMatKhau({
            confirmPassword: password,
            newPassword: password,
            id: user.id
        });

        if (res.isSuccess) {
            Notify.success('Đặt lại mật khẩu thành công');
            goBack();
        }
    };

    return (
        <Container title={'Đặt lại mật khẩu'} leftBack>
            <KeyboardAvoidingView
                style={styles.container}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                <StatusBar barStyle="dark-content" />
                <View style={styles.content}>
                    <Text style={styles.label}>Mật khẩu mới</Text>
                    <View style={styles.inputContainer}>
                        <InputApp
                            style={styles.inputInner}
                            placeholder="Nhập mật khẩu mới"
                            placeholderTextColor="#BDBDBD"
                            secureTextEntry={!showPassword}
                            value={password}
                            onChangeText={setPassword}
                        />
                        <TouchableOpacity
                            style={styles.eyeIcon}
                            onPress={() => setShowPassword(!showPassword)}
                        >
                            <IconApp
                                name={showPassword ? "eye-outline" : "eye-off-outline"}
                                size={20}
                                color="#828282"
                                type="Ionicons"
                            />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.label}>Nhập lại mật khẩu</Text>
                    <View style={styles.inputContainer}>
                        <InputApp
                            style={styles.inputInner}
                            placeholder="Nhập lại mật khẩu"
                            placeholderTextColor="#BDBDBD"
                            secureTextEntry={!showConfirmPassword}
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
                        />
                        <TouchableOpacity
                            style={styles.eyeIcon}
                            onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                            <IconApp
                                name={showConfirmPassword ? "eye-outline" : "eye-off-outline"}
                                size={20}
                                color="#828282"
                                type="Ionicons"
                            />
                        </TouchableOpacity>
                    </View>

                    {/* Button */}
                    <TouchableOpacity style={styles.button} onPress={onReset}>
                        <Text style={styles.buttonText}>Xác nhận</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </Container>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    backButton: {
        position: 'absolute',
        top: Platform.OS === 'ios' ? 54 : 24,
        left: 20,
        zIndex: 10,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#F2F2F2',
        alignItems: 'center',
        justifyContent: 'center',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 28,
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: Colors('primary'),
        textAlign: 'center',
        marginBottom: 32,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        marginBottom: 6,
        marginTop: 14,
    },
    // Style mới cho container bọc TextInput và Eye Icon
    inputContainer: {
        height: 48,
        borderRadius: 10,
        backgroundColor: '#F2F2F2',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 14,
    },
    inputInner: {
        flex: 1,
        height: '100%',
        fontSize: 15,
        color: '#000',
    },
    eyeIcon: {
        padding: 4,
    },
    button: {
        marginTop: 32,
        height: 48,
        borderRadius: 24,
        backgroundColor: Colors('primary'),
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
});