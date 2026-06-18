import React, { useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Filter, Plus, } from 'lucide-react-native';
import { navigate } from '@navigation/rootNavigation';
import { api } from '@api/index';
import { useServer } from '@stores/server';
import { IDieuXe } from '@api/ApiType';
import { DieuXeStatus } from '@api/constants';
import { Container, MyEmpty, MyModalSheet, MyRowItem } from '@components';
import { getEmployeeName } from '@services/User';
import { useFetchArray } from '@lib/useFetchArray';
import { formatDate } from '@utils/index';
import eventEmitter from '@lib/EventEmitter';

const ItemTrip = ({ item, }: { item: IDieuXe, }) => {
  const driver = useServer.getState().getEmployeeId(item.employee_driver_id)
  const khachHang = useServer.getState().getKHId(item.customer_detail_id)

  const state = DieuXeStatus[item?.driver_status];
  // useEffect(() => {
  //   if (item.id) {
  //     api.xoaDieuXe({ id: item.id })
  //     eventEmitter.emit('dieu_xe/remove', item.id)
  //   }
  // }, [])
  return (
    <TouchableOpacity onPress={() => navigate('ScreenTransferDetail', { item })} style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.titleText} numberOfLines={4}>{item.name}</Text>
        <View style={styles.subTitle}>
          <Text style={styles.subTitleText}>#{item.dispatch_code}</Text>
          <Text style={styles.subTitleText}>{formatDate(item.service_date)}</Text>
        </View>
      </View>

      <View style={styles.innerContent}>
        <MyRowItem
          icon="car-sport-outline"
          label="Biển số"
          value={item.vehicle_number}
        />
        <MyRowItem
          icon="person-outline"
          label={"Lái xe"}
          value={getEmployeeName(driver) || (__DEV__ ? `id=${item.employee_driver_id}` : '-')}
        />
        <MyRowItem
          icon="person-outline"
          label={"Khách hàng"}
          value={khachHang?.code || `id=${item.customer_detail_id}`}
        />
        <MyRowItem
          icon="shield-checkmark-outline"
          label="Trạng thái"
          value={state?.label}
          color={state?.color}
          rightComponent={() =>
            <View style={[styles.infoRightState, { borderColor: state?.color }]}>
              <Text style={[styles.infoValue, { color: state?.color }]} numberOfLines={1}>
                {state?.label || '—'}
              </Text>
            </View>
          }
        />
      </View>
    </TouchableOpacity>
  );
};


export default function ScreenTransfer() {
  const { data, onLoadMore, onRefresh, isLoading, updateParams } = useFetchArray<IDieuXe>(api.danhSachChuyenDi2, {}, { init: [], name: "dieu_xe", });
  const modalRef = React.useRef<any>(null)
  const [selectedStatus, setSelectedStatus] = React.useState<any>(null)
  const statusOptions = Object.keys(DieuXeStatus).map(key => ({
    id: Number(key),
    value: Number(key),
    label: DieuXeStatus[key].label,
    color: DieuXeStatus[key].color
  }));
  return (
    <Container
      leftBack
      title={'Điều xe'}
      styleBot={{ backgroundColor: '#f1f5f9' }}
      rightComponent={() => {
        return (
          <View style={styles.headerActions}>
            <TouchableOpacity onPress={() => modalRef.current?.open(selectedStatus)} style={styles.headerBtn}>
              <Filter size={16} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigate('ScreenTransferNew')} style={styles.headerBtn}>
              <Plus size={18} color="#fff" />
            </TouchableOpacity>
          </View>
        )
      }}
    >
      <FlatList
        data={data}
        refreshing={false}
        onRefresh={onRefresh}
        onEndReached={onLoadMore}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <ItemTrip item={item} />}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={() => <MyEmpty isLoading={isLoading} />}
      />
      <MyModalSheet
        title='Bộ lọc'
        ref={modalRef}
        data={statusOptions}
        onPressItem={(item) => {
          setSelectedStatus(item.value)
          onRefresh({ DriverStatus: item.value })
          modalRef.current?.close()
        }}

      />
    </Container>
  );
}

const styles = StyleSheet.create({
  listContainer: {
    padding: 16,
    backgroundColor: '#F2F4F7',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16, // Bo tròn nhiều như ảnh mẫu
    paddingTop: 16,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  cardHeader: {
    paddingHorizontal: 16,
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F4F7',
  },
  titleText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1C1E',
  },
  subTitleText: {
    fontSize: 13,
    color: '#6C727A',
    marginTop: 2,
  },
  innerContent: {
    paddingHorizontal: 16,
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
  subTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
});