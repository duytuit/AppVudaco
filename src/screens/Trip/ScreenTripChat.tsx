import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    Text,
    View,
    FlatList,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ActivityIndicator,
    Alert,
    Image,
    ScrollView,
    Dimensions,
    Keyboard,
} from 'react-native';
import Lightbox from 'react-native-lightbox-v2';
import { Container, InputApp } from '@components';
import { useFetchArray } from '@lib/useFetchArray';
import { api } from '@api/index';
import { IComment, IDieuXe } from '@api/ApiType';
import { COLORS } from '@assets/colors';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/vi';
import { Send, FileText, Plus, X, Trash2 } from 'lucide-react-native';
dayjs.extend(relativeTime);
dayjs.locale('vi');
import { useServer } from '@stores/server';
import { useUser } from '@stores/user';
import { launchImageLibrary } from 'react-native-image-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { moneyFormat } from '@utils/format';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function ScreenTripChat({ route }: any) {
    const insets = useSafeAreaInsets();
    const { trip }: { trip: IDieuXe } = route.params;
    const { storage } = useServer();
    const { user } = useUser();
    const storageId = storage?.id || 1;
    const employeeId = user?.id || 0;

    const [message, setMessage] = useState('');
    const [sending, setSending] = useState(false);
    const [selectedFiles, setSelectedFiles] = useState<any[]>([]);
    const [isKeyboardVisible, setKeyboardVisible] = useState(false);

    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener(
            'keyboardDidShow',
            () => setKeyboardVisible(true)
        );
        const keyboardDidHideListener = Keyboard.addListener(
            'keyboardDidHide',
            () => setKeyboardVisible(false)
        );

        return () => {
            keyboardDidHideListener.remove();
            keyboardDidShowListener.remove();
        };
    }, []);

    const { data, onRefresh, onLoadMore, isLoading } = useFetchArray(
        api.danhSachTinNhan2,
        { StorageId: storageId, postId: trip.id },
        { init: [] }
    );

    const pickFile = async () => {
        try {
            const result = await launchImageLibrary({
                mediaType: 'photo',
                selectionLimit: 5,
            });
            if (result.assets) {
                setSelectedFiles(prev => [...prev, ...result.assets!]);
            }
        } catch (error) {
            console.error('Pick error:', error);
        }
    };

    const removeFile = (index: number) => {
        setSelectedFiles(prev => prev.filter((_, i) => i !== index));
    };

    const handleSend = async () => {
        if (!message.trim() && selectedFiles.length === 0) return;

        setSending(true);
        try {
            let images: string[] = [];
            let files: string[] = [];

            // Upload files first
            if (selectedFiles.length > 0) {
                const uploadPromises = selectedFiles.map(file =>
                    api.uploadFile({ file })
                );

                const uploadResults = await Promise.all(uploadPromises);

                uploadResults.forEach(res => {
                    const responseBody = res.res.data as any;
                    if (res.success && responseBody?.fullPath) {
                        images.push(responseBody.fullPath);
                    }
                });
            }

            const res = await api.themTinNhan({
                id: 0,
                storageId: storageId,
                postId: trip.id,
                message: message.trim(),
                attachmentInfo: {
                    files: files,
                    images: images,
                },
                parentId: null,
                employeeId: employeeId,
            });

            if (res.isSuccess) {
                setMessage('');
                setSelectedFiles([]);
                onRefresh();
            } else {
                Alert.alert('Lỗi', res.message || 'Không thể gửi tin nhắn');
            }
        } catch (error) {
            console.error('Send error:', error);
            Alert.alert('Lỗi', 'Đã xảy ra lỗi khi gửi tin nhắn');
        } finally {
            setSending(false);
        }
    };

    const renderHeader = () => (
        <View style={styles.headerWrapper}>
            <View style={styles.tripMainInfo}>
                <View style={styles.tripRow}>
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>{trip.dispatch_code}</Text>
                    </View>
                    <Text style={styles.headerDate}>{dayjs(trip.accounting_date).format('DD/MM/YYYY')}</Text>
                </View>
                <View style={[styles.tripRow, { marginTop: 12 }]}>
                    <View style={styles.infoCol}>
                        <Text style={styles.infoLabel}>Lộ trình</Text>
                        <Text style={styles.infoValue}  >{trip.name}</Text>
                    </View>
                    <View style={[styles.infoCol, { alignItems: 'flex-end' }]}>
                        <Text style={styles.infoLabel}>Biển số</Text>
                        <Text style={styles.infoValue}>{trip.vehicle_number || '-'}</Text>
                    </View>
                </View>
            </View>

            <View style={styles.feesGrid}>
                <View style={styles.feeCard}>
                    <Text style={styles.feeLabel}>Tiền qua đêm</Text>
                    <Text style={styles.feeAmount}>{moneyFormat(trip.overnight_fee, '')}</Text>
                </View>
                <View style={styles.feeCard}>
                    <Text style={styles.feeLabel}>Tiền vé</Text>
                    <Text style={styles.feeAmount}>{moneyFormat(trip.ticket_fee, '')}</Text>
                </View>
                <View style={styles.feeCard}>
                    <Text style={styles.feeLabel}>Tiền ăn</Text>
                    <Text style={styles.feeAmount}>{moneyFormat(trip.meal_fee, '')}</Text>
                </View>
                <View style={styles.feeCard}>
                    <Text style={styles.feeLabel}>Tiền luật</Text>
                    <Text style={styles.feeAmount}>{moneyFormat(trip.penalty_fee, '')}</Text>
                </View>
            </View>
        </View>
    );

    const handleDelete = (id: number) => {
        Alert.alert(
            'Xoá bình luận',
            'Bạn có chắc chắn muốn xoá bình luận này?',
            [
                { text: 'Huỷ', style: 'cancel' },
                {
                    text: 'Xoá',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            const res = await api.xoaTinNhan({ id, storageId });
                            if (res.isSuccess) {
                                onRefresh();
                            } else {
                                Alert.alert('Lỗi', res.message || 'Không thể xoá bình luận');
                            }
                        } catch (error) {
                            Alert.alert('Lỗi', 'Đã xảy ra lỗi khi xoá bình luận');
                        }
                    }
                }
            ]
        );
    };

    const renderComment = ({ item }: { item: IComment }) => {
        const isMine = item.employee_id === employeeId;
        const employee = item.employee;
        const fullName = employee ? `${employee.first_name || ''} ${employee.last_name || ''}`.trim() : `Nhân viên #${item.employee_id}`;

        let attachments: { Files: string[], Images: string[] } = { Files: [], Images: [] };
        if (item.attach) {
            try {
                attachments = JSON.parse(item.attach);
            } catch (e) { }
        }

        return (
            <View style={styles.commentItem}>
                <View style={styles.avatarSection}>
                    <View style={styles.avatarCircle}>
                        {employee?.avatar ? (
                            <Image source={{ uri: employee.avatar }} style={styles.avatarImg} />
                        ) : (
                            <Text style={styles.avatarText}>
                                {(employee?.last_name?.charAt(0) || 'NV')}
                            </Text>
                        )}
                    </View>
                    <View style={styles.verticalLine} />
                </View>

                <View style={styles.commentContent}>
                    <View style={styles.commentHeader}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.userName}>{fullName}</Text>
                            <Text style={styles.commentTimeSmall}>{dayjs(item.created_at).fromNow()}</Text>
                        </View>
                        {isMine && (
                            <TouchableOpacity
                                style={styles.deleteBtn}
                                onPress={() => handleDelete(item.id)}
                                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                            >
                                <Trash2 size={16} color="#94a3b8" />
                            </TouchableOpacity>
                        )}
                    </View>

                    <Text style={styles.commentText}>{item.message}</Text>

                    {(attachments.Images?.length > 0 || attachments.Files?.length > 0) && (
                        <View style={styles.commentAttachments}>
                            {attachments.Images?.map((img, index) => {
                                const LightboxComp = Lightbox as any;
                                return (
                                    <LightboxComp
                                        key={index}
                                        activeProps={{
                                            style: { width: SCREEN_WIDTH, height: SCREEN_HEIGHT, resizeMode: 'contain' }
                                        }}
                                    >
                                        <Image source={{ uri: img }} style={styles.attachmentImg} />
                                    </LightboxComp>
                                );
                            })}
                            {attachments.Files?.map((file, index) => (
                                <TouchableOpacity key={index} style={styles.attachmentChip}>
                                    <FileText size={12} color={COLORS.primary} />
                                    <Text style={styles.chipText} numberOfLines={1}>{file.split('/').pop()}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}
                </View>
            </View>
        );
    };

    return (
        <Container isBack title={'Phản hồi chuyến'} >
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={styles.flex}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
            >
                {renderHeader()}
                <FlatList
                    inverted
                    data={data}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={renderComment}
                    contentContainerStyle={styles.listContent}
                    onEndReached={onLoadMore}
                    onEndReachedThreshold={0.5}
                    refreshing={isLoading}
                    onRefresh={onRefresh}
                    showsVerticalScrollIndicator={false}
                    ListHeaderComponent={isLoading ? (
                        <View style={styles.footerLoader}>
                            <ActivityIndicator size="small" color={COLORS.primary} />
                        </View>
                    ) : null}
                />

                <View style={[
                    styles.inputContainerWrapper,
                    { paddingBottom: isKeyboardVisible ? 4 : Math.max(insets.bottom, 12) }
                ]}>
                    <View style={styles.inputAreaContainer}>
                        {selectedFiles.length > 0 && (
                            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.previewContainer}>
                                {selectedFiles.map((file, index) => (
                                    <View key={index} style={styles.previewBox}>
                                        <Image source={{ uri: file.uri }} style={styles.previewImage} />
                                        <TouchableOpacity style={styles.removeFileBtn} onPress={() => removeFile(index)}>
                                            <X size={12} color="#fff" />
                                        </TouchableOpacity>
                                    </View>
                                ))}
                            </ScrollView>
                        )}
                        <View style={styles.inputBar}>
                            <TouchableOpacity style={styles.plusBtn} onPress={pickFile}>
                                <Plus size={22} color={COLORS.primary} />
                            </TouchableOpacity>
                            <InputApp
                                style={styles.input}
                                placeholder="Viết bình luận..."
                                placeholderTextColor="#94a3b8"
                                value={message}
                                onChangeText={setMessage}
                                multiline
                            />
                            <TouchableOpacity
                                style={[styles.sendBtn, (!message.trim() && selectedFiles.length === 0) && styles.disabledSend]}
                                onPress={handleSend}
                                disabled={sending || (!message.trim() && selectedFiles.length === 0)}
                            >
                                {sending ? (
                                    <ActivityIndicator size="small" color="#fff" />
                                ) : (
                                    <Send size={20} color="#fff" />
                                )}
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Container>
    );
}

const styles = StyleSheet.create({
    flex: { flex: 1, backgroundColor: '#fcfcfd' },
    headerWrapper: {
        backgroundColor: '#fff',
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        paddingBottom: 20,
        marginBottom: 8,
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.05,
                shadowRadius: 8,
            },
            android: { elevation: 3 },
        }),
    },
    tripMainInfo: {
        padding: 20,
        paddingBottom: 16,
    },
    tripRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    badge: {
        backgroundColor: '#eff6ff',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 8,
    },
    badgeText: {
        fontSize: 14,
        fontWeight: '800',
        color: COLORS.primary,
        letterSpacing: 0.5,
    },
    headerDate: {
        fontSize: 13,
        fontWeight: '500',
        color: '#64748b',
    },
    infoCol: {
        flex: 1,
    },
    infoLabel: {
        fontSize: 11,
        color: '#94a3b8',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 4,
    },
    infoValue: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1e293b',
    },
    feesGrid: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        gap: 8,
    },
    feeCard: {
        flex: 1,
        backgroundColor: '#f8fafc',
        padding: 10,
        borderRadius: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },
    feeLabel: {
        fontSize: 10,
        color: '#64748b',
        marginBottom: 4,
        textAlign: 'center',
    },
    feeAmount: {
        fontSize: 13,
        fontWeight: '700',
        color: '#334155',
    },
    listContent: {
        paddingTop: 16,
        paddingBottom: 20,
    },
    commentItem: {
        flexDirection: 'row',
        paddingHorizontal: 16,
    },
    avatarSection: {
        alignItems: 'center',
        width: 40,
        marginRight: 12,
        paddingTop: 12,
    },
    avatarCircle: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#f1f5f9',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#fff',
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
            },
            android: { elevation: 2 },
        }),
        zIndex: 2,
    },
    verticalLine: {
        width: 2,
        flex: 1,
        backgroundColor: '#f1f5f9',
        marginTop: 4,
    },
    avatarImg: {
        width: '100%',
        height: '100%',
        borderRadius: 18,
    },
    avatarText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#64748b',
    },
    commentContent: {
        flex: 1,
        paddingVertical: 12,
    },
    commentHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 6,
    },
    userName: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1e293b',
        marginBottom: 2,
    },
    commentTimeSmall: {
        fontSize: 11,
        color: '#94a3b8',
    },
    deleteBtn: {
        padding: 4,
    },
    commentText: {
        fontSize: 15,
        color: '#334155',
        lineHeight: 22,
    },
    commentAttachments: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 10,
        gap: 8,
    },
    attachmentChip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#e2e8f0',
        gap: 6,
    },
    chipText: {
        fontSize: 12,
        color: '#475569',
        fontWeight: '500',
    },
    inputContainerWrapper: {
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#e2e8f0',
    },
    inputAreaContainer: {
        backgroundColor: '#fff',
        paddingVertical: 8,
        paddingHorizontal: 16,
    },
    previewContainer: {
        paddingBottom: 8,
    },
    previewBox: {
        width: 50,
        height: 50,
        marginRight: 8,
        borderRadius: 10,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },
    previewImage: {
        width: '100%',
        height: '100%',
    },
    removeFileBtn: {
        position: 'absolute',
        top: 0,
        right: 0,
        backgroundColor: 'rgba(0,0,0,0.4)',
        borderBottomLeftRadius: 8,
        padding: 2,
    },
    inputBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f8fafc',
        borderRadius: 24,
        paddingRight: 4,
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    plusBtn: {
        width: 44,
        height: 44,
        justifyContent: 'center',
        alignItems: 'center',
    },
    input: {
        flex: 1,
        maxHeight: 120,
        fontSize: 15,
        color: '#1e293b',
        paddingVertical: 10,
        paddingHorizontal: 4,
    },
    sendBtn: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 2,
    },
    disabledSend: {
        backgroundColor: '#e2e8f0',
    },
    footerLoader: {
        paddingVertical: 20,
        alignItems: 'center',
    },
    attachmentImg: {
        width: 50,
        height: 50,
        borderRadius: 8,
    },
});