import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Dimensions } from 'react-native';
import { ClipboardX } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export const MyEmpty = ({ isLoading }: { isLoading: boolean }) => {
    return (
        <View style={styles.emptyContainer}>
            <View style={styles.whiteCard}>
                {isLoading ? (
                    <View style={styles.content}>
                        <ActivityIndicator size="large" color="#3b82f6" />
                        <Text style={styles.loadingText}>Đang lấy dữ liệu...</Text>
                    </View>
                ) : (
                    <View style={styles.content}>
                        <View style={styles.iconCircle}>
                            <ClipboardX size={48} color="#94a3b8" strokeWidth={1.5} />
                        </View>
                        <Text style={styles.emptyTitle}>Chưa có dữ liệu</Text>
                        <Text style={styles.emptySubtitle}>
                            Danh sách hiện đang trống.{"\n"}Vui lòng kiểm tra lại sau hoặc tạo mới.
                        </Text>
                    </View>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60, // Tạo khoảng cách trên dưới
    },
    whiteCard: {
        width: width * 0.85, // Rộng 85% màn hình
        backgroundColor: '#ffffff',
        borderRadius: 24,
        paddingVertical: 40,
        paddingHorizontal: 20,
        // Đổ bóng cho iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.05,
        shadowRadius: 15,
        // Đổ bóng cho Android
        elevation: 5,
        alignItems: 'center',
    },
    content: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#f8fafc', // Màu nền icon hơi khác màu card trắng để tạo độ sâu
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
    },
    emptyTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: '#1e293b',
        marginBottom: 10,
    },
    emptySubtitle: {
        fontSize: 14,
        color: '#64748b',
        textAlign: 'center',
        lineHeight: 22,
    },
    loadingText: {
        marginTop: 16,
        fontSize: 15,
        color: '#64748b',
        fontWeight: '600',
    },
});