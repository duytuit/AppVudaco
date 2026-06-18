import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import SafeAreaView from 'react-native-safe-area-view';
import { IconApp } from '@components';
import { Colors } from '@assets/colors';
import { useUser } from '@stores/user';
import { handleLogout } from '@api/init';
import { formatDate } from '@utils/index';
import { navigate } from '@navigation/rootNavigation';
import { IUser } from '@api/ApiType';
export default function ProfileScreen() {
    const { user, fullName } = useUser()

    const getInitials = (name: string) => {
        if (!name) return 'NA';
        const parts = name.trim().split(' ');
        return parts.length >= 2
            ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
            : name.substring(0, 2).toUpperCase();
    };

    function getDepartmentNames(user: IUser | null) {
        return user?.departments?.map(d => d.name).join(", ") || "—";
    }
    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent />

            {/* ========== HEADER ========== */}
            <LinearGradient
                colors={[Colors('primary'), Colors('blue')]}
                style={styles.headerGradient}>
                <SafeAreaView forceInset={{ top: 'always', bottom: 'never' }}>
                    <View style={styles.header}>
                        <View style={styles.avatar}>
                            <Text style={styles.avatarText}>
                                {getInitials(fullName)}
                            </Text>
                        </View>
                        <Text style={styles.name}>{fullName}</Text>
                        <Text style={styles.subText}>{user?.email}</Text>
                    </View>
                </SafeAreaView>
            </LinearGradient>

            {/* ========== CONTENT ========== */}
            <ScrollView contentContainerStyle={styles.scrollContent}>

                {/* ---- PERSONAL INFO ---- */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Thông tin cá nhân</Text>

                    <InfoRow icon="call-outline" label="Số điện thoại" value={user?.phone} />
                    <Divider />
                    <InfoRow icon="mail-outline" label="Email" value={user?.email} />
                    <Divider />
                    <InfoRow icon="barcode-outline" label="Mã nhân viên" value={user?.code} />
                </View>

                {/* ---- WORK INFO ---- */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Thông tin công việc</Text>

                    {/* <InfoRow
                        icon="briefcase-outline"
                        label="Chức vụ"
                        value={user?.positions?.[0]?.name || '—'}
                    /> */}
                    <Divider />
                    <InfoRow
                        icon="people-outline"
                        label="Phòng ban"
                        value={getDepartmentNames(user)}
                    />
                    <Divider />
                    <InfoRow
                        icon="calendar-outline"
                        label="Ngày vào công ty"
                        value={formatDate(user?.beginDateCompany)}
                    />
                </View>

                {/* ---- ACTIONS ---- */}
                <View style={styles.card}>
                    <ActionRow onPress={() => navigate('ScreenChangePass')} icon="lock-closed-outline" text="Đổi mật khẩu" />
                    <Divider />
                    <ActionRow onPress={handleLogout} icon="log-out-outline" text="Đăng xuất" danger />
                </View>
            </ScrollView>
        </View>
    );
}

/* ================= COMPONENTS ================= */
const InfoRow = ({ icon, label, value }: any) => (
    <View style={styles.row}>
        <View style={styles.rowLeft}>
            <IconApp name={icon} size={18} color={Colors('primary')} type="Ionicons" />
            <Text style={styles.label}>{label}</Text>
        </View>
        <Text style={styles.value}>{value || '—'}</Text>
    </View>
);

const ActionRow = ({ icon, text, danger, onPress }: any) => (
    <TouchableOpacity style={styles.row} onPress={onPress}>
        <View style={styles.rowLeft}>
            <IconApp
                name={icon}
                size={20}
                color={danger ? Colors('red') : Colors('primary')}
                type="Ionicons"
            />
            <Text style={[styles.label, danger && styles.dangerText]}>
                {text}
            </Text>
        </View>
        <IconApp name="chevron-forward-outline" size={18} color="#999" type="Ionicons" />
    </TouchableOpacity>
);

const Divider = () => <View style={styles.divider} />;

/* ================= STYLES ================= */
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F6FA',
    },
    headerGradient: {
        borderBottomLeftRadius: 28,
        borderBottomRightRadius: 28,
    },
    header: {
        alignItems: 'center',
        paddingVertical: 16,
    },
    avatar: {
        width: 96,
        height: 96,
        borderRadius: 48,
        backgroundColor: 'rgba(255,255,255,0.25)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    avatarText: {
        fontSize: 34,
        fontWeight: '700',
        color: '#fff',
    },
    name: {
        fontSize: 22,
        fontWeight: '700',
        color: '#fff',
    },
    subText: {
        marginTop: 4,
        fontSize: 14,
        color: 'rgba(255,255,255,0.85)',
    },
    scrollContent: {
        paddingBottom: 24,
    },
    card: {
        backgroundColor: '#fff',
        marginHorizontal: 20,
        marginTop: 20,
        borderRadius: 18,
        padding: 16,
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 10,
        elevation: 4,
    },
    cardTitle: {
        fontSize: 17,
        fontWeight: '700',
        marginBottom: 12,
        color: Colors('black'),
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
    },
    rowLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    label: {
        marginLeft: 12,
        fontSize: 15,
        fontWeight: '500',
        color: Colors('gray'),
    },
    value: {
        fontSize: 15,
        fontWeight: '600',
        color: Colors('black'),
    },
    divider: {
        height: 1,
        backgroundColor: '#F0F0F0',
    },
    dangerText: {
        color: Colors('red'),
    },
});
