import React, { useEffect, useRef, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
} from 'react-native';
import { Container, MyEmpty, MyModalSheet, MyRowItem, Notify } from '@components';
import { IconApp } from '@components';
import { useFetchArray } from '@lib/useFetchArray';
import { api } from '@api/index';
import { IDieuXe, IOption } from '@api/ApiType';
import { navigate } from '@navigation/rootNavigation';
import { DieuXeStatus } from '@api/constants';
import eventEmitter from '@lib/EventEmitter';
import { COLORS } from '@assets/colors';
import { Permission } from '@services/Permission';
import { useUser } from '@stores/user';
import { useServer } from '@stores/server';
import { getEmployeeName } from '@services/User';
import { Filter } from 'lucide-react-native';
import { formatDate } from '@utils/index';


const ItemTrip = ({ item, onChangeStatus }: { item: IDieuXe, onChangeStatus: () => void }) => {
    const driver = useServer.getState().getEmployeeId(item.employee_driver_id)

    const state = DieuXeStatus[item?.driver_status];
    const isEdit = item.employee_driver_id === useUser.getState().user?.id
    return (
        <TouchableOpacity onPress={() => navigate('ScreenTransferDetail', { item, fromTrip: true })} style={styles.card}>
            <View style={styles.cardHeader}>
                <Text style={styles.titleText} numberOfLines={4}>{item.name}</Text>
                <View style={styles.subTitle}>
                    <Text style={styles.subTitleText}>#{item.dispatch_code}</Text>
                    <Text style={styles.subTitleText}>{formatDate(item.created_at)}</Text>
                </View>
            </View>

            <View style={styles.innerContent}>
                <MyRowItem
                    icon="car-sport-outline"
                    label="Biển số"
                    value={item.vehicle_number ?? '-'}
                />
                <MyRowItem
                    icon="person-outline"
                    label={"Lái xe"}
                    value={getEmployeeName(driver) || (__DEV__ ? `id=${item.employee_driver_id}` : '-')}
                />
                <MyRowItem
                    icon="shield-checkmark-outline"
                    label="Trạng thái"
                    value={state?.label}
                    onPress={onChangeStatus}
                    color={state?.color}
                    rightIcon="chevron-down"
                    rightComponent={() =>
                        <View style={[styles.infoRightState, { borderColor: state?.color }]}>
                            <Text style={[styles.infoValue, { color: state?.color }]} numberOfLines={1}>
                                {state?.label || '—'}
                            </Text>
                            {isEdit && <IconApp name={"chevron-down"} size={14} color={state?.color} style={{ marginLeft: 4 }} />}
                        </View>
                    }
                />
                <MyRowItem
                    icon="chatbubble-outline"
                    label="Phản hồi"
                    value="Gửi ý kiến"
                    isLast={true}
                    color={COLORS.primary}
                    onPress={() => navigate('ScreenTripChat', { trip: item })}
                    rightIcon="chevron-forward"
                />
            </View>
        </TouchableOpacity>
    );
};

export default function ScreenTrip() {
    const { data, onLoadMore, onRefresh, isLoading, updateParams } = useFetchArray<IDieuXe>(api.danhSachChuyenDi2, {}, { init: [], name: "chuyen_di", autoRefresh: false });
    useEffect(() => {
        let params: any = {}
        if (Permission.isLaixe) {
            params.EmployeeDriverId = useUser.getState().user?.id
        } else {

        }
        onRefresh(params)
    }, [])
    const refModal = useRef<any>(null);
    const filterModal = useRef<any>(null);
    const [selectedItem, setSelectedItem] = useState<IDieuXe | null>(null);
    const [selectedStatus, setSelectedStatus] = React.useState<any>(null)
    const openDuyetChuyenDi = (item: IDieuXe) => {
        if (item.employee_driver_id === useUser.getState().user?.id) {
            setSelectedItem(item);
            refModal.current?.open(item.status);
        } else {
            Notify.error('Bạn không có quyền !')
        }
    };

    const statusOptions = Object.keys(DieuXeStatus).map(key => ({
        id: Number(key),
        value: Number(key),
        label: DieuXeStatus[key].label,
        color: DieuXeStatus[key].color
    }));
    const onUpdateStatus = async (statusItem: IOption) => {
        if (!selectedItem) return
        const res = await api.capNhatTrangThaiLaiXe({
            id: selectedItem?.id,
            driverStatus: statusItem.value
        })
        if (res.isSuccess) {
            Notify.success('Cập nhật trạng thái thành công')
            eventEmitter.emit(`chuyen_di/update`, {
                id: selectedItem?.id,
                driver_status: statusItem.value
            })
        }
    };
    return (
        <Container
            title={'Chuyến đi'}
            rightComponent={() => {
                return (
                    <View style={styles.headerActions}>
                        <TouchableOpacity onPress={() => filterModal.current?.open(selectedStatus)} style={styles.headerBtn}>
                            <Filter size={16} color="#fff" />
                        </TouchableOpacity>
                    </View>
                )
            }}
            styleBot={{ backgroundColor: '#F2F4F7', }}
        >
            <FlatList
                refreshing={isLoading}
                onRefresh={onRefresh}
                data={data}
                onEndReached={onLoadMore}
                keyExtractor={(item, index) => item.id?.toString() || index.toString()}
                contentContainerStyle={styles.listContainer}
                renderItem={({ item }) => (
                    <ItemTrip
                        item={item}
                        onChangeStatus={() => openDuyetChuyenDi(item)}
                    />
                )}
                ListEmptyComponent={() => <MyEmpty isLoading={isLoading} />}
                ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
            />
            <MyModalSheet
                ref={refModal}
                title="Chọn trạng thái"
                data={statusOptions}
                onPressItem={onUpdateStatus}
            />
            <MyModalSheet
                title='Bộ lọc'
                ref={filterModal}
                data={statusOptions}
                onPressItem={(item) => {
                    setSelectedStatus(item.value)
                    onRefresh({ DriverStatus: item.value })
                    filterModal.current?.close()
                }}
            />
        </Container >
    );
}

const styles = StyleSheet.create({
    listContainer: {
        padding: 16,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 16, // Bo tròn nhiều như ảnh mẫu
        paddingTop: 20,
        shadowColor: '#000',
        shadowOpacity: 0.04,
        shadowRadius: 10,
        elevation: 2,
        padding: 8
    },
    cardHeader: {
        paddingHorizontal: 8,
    },
    titleText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1A1C1E',
    },
    subTitle: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    subTitleText: {
        fontSize: 13,
        color: '#6C727A',
        marginTop: 2,
    },
    innerContent: {
        paddingHorizontal: 8,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 15,
    },
    borderBottom: {
        borderBottomWidth: 1,
        borderBottomColor: '#F2F4F7',
    },
    infoLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconFixed: {
        width: 30,
    },
    infoLabel: {
        fontSize: 16,
        color: '#6C727A', // Màu nhãn trung tính
        marginLeft: 5,
    },
    infoRight: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        justifyContent: 'flex-end',
    },
    infoRightState: {
        flexDirection: 'row',
        alignItems: 'center',
        // flex: 1,
        justifyContent: 'flex-end',
        padding: 5,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: '#F2F4F7',
    },
    infoValue: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1C1E',
        textAlign: 'right',
    },
    valueActive: {
        color: '#3b82f6', // Màu nhấn cho mục có thể bấm
    },
    mainAction: {
        backgroundColor: '#F8FAFC',
        paddingVertical: 15,
        alignItems: 'center',
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        borderTopWidth: 1,
        borderTopColor: '#F2F4F7',
    },
    mainActionText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#3b82f6',
    },
    headerActions: {
        flexDirection: 'row',
        gap: 12,
    },
    headerBtn: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
});