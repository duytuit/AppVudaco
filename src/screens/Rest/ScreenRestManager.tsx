import React, { useEffect, useRef, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  StatusBar,
} from 'react-native';
import { Container, MyEmpty, MyModalSheet, MyRowItem } from '@components';
import { IconApp } from '@components';
import { useFetchArray } from '@lib/useFetchArray';
import { api } from '@api/index';
import { INghiPhep, IOption, } from '@api/ApiType';
import { formatDate } from '@utils/index';
import { NghiPhepStatus } from '@api/constants';
import { useServer } from '@stores/server';
import { getEmployeeName } from '@services/User';
import eventEmitter from '@lib/EventEmitter';
import { Permission } from '@services/Permission';
import { useUser } from '@stores/user';
import RestDay from './RestDay';
import { jsonParse } from '@utils/json';


const ItemRest = ({ item, onOpenStatus }: { item: INghiPhep, onOpenStatus: () => void }) => {
  const state = NghiPhepStatus[item.status]
  const employee = useServer.getState().getEmployeeId(item.employee_id)
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.titleText}>{'Ngày tạo: '}{formatDate(item.created_at)}</Text>
      </View>
      <View style={styles.innerContent}>
        <MyRowItem
          icon="person-circle-outline"
          label="Nhân viên"
          value={getEmployeeName(employee)}
        />
        {!!item.total_day_has_paid_leave &&
          <MyRowItem
            icon="calendar-number-outline"
            label="Nghỉ có phép"
            value={item.total_day_has_paid_leave}
          />
        }
        {!!item.total_day_has_paid_leave &&
          <MyRowItem
            icon="calendar-clear-outline"
            label="Nghỉ không phép"
            value={item.total_day_no_paid_leave}
          />
        }
        <MyRowItem
          icon="alert-circle-outline"
          label="Lý do"
          infoLeftStyle={{ height: '100%', alignItems: 'flex-start' }}
          labelStyle={{ textAlignVertical: 'top' }}
          rightComponent={() =>
            <View style={styles.infoNote}>
              <Text
                style={[
                  styles.infoValue,
                ]}
              >
                {item.note}
              </Text>
            </View>
          }
        />
        <MyRowItem
          icon="shield-checkmark-outline"
          label="Trạng thái"
          value={state?.label}
          color={state?.color}
          onPress={onOpenStatus}
          isLast
          rightComponent={() =>
            <View style={[styles.infoRightState, { borderColor: state?.color }]}>
              <Text style={[styles.infoValue, { color: state?.color }]} numberOfLines={1}>
                {state?.label || '—'}
              </Text>
              <IconApp name={"chevron-down"} size={14} color={state?.color} style={{ marginLeft: 4 }} />
            </View>
          }
        />
        <RestDay data={jsonParse(item.description, [])} />
      </View>
    </View>
  );
};

const ScreenRestManager = () => {
  const { data, onRefresh, onLoadMore, isLoading } = useFetchArray<INghiPhep>(api.danhSachNghiPhep2, {}, { init: [], name: 'duyet_phep', autoRefresh: false });
  useEffect(() => {
    let params: any = {}
    if (Permission.isQuanLy) {

    } else {
      params.EmployeeDriverId = useUser.getState().user?.id
    }
    onRefresh(params)
  }, [])
  const refModal = useRef<any>(null);
  const [selectedItem, setSelectedItem] = useState<INghiPhep | null>(null);


  const handleOpenStatus = (item: any) => {
    setSelectedItem(item);
    refModal.current?.open(item.status);
  };

  const onUpdateStatus = async (statusItem: IOption) => {
    const res = await api.duyetNghiPhep({
      Id: selectedItem?.id,
      Status: statusItem.value
    })
    if (res.isSuccess) {
      eventEmitter.emit(`duyet_phep/update`, {
        id: selectedItem?.id,
        status: statusItem.value
      })
    }
  };
  const statusOptions = Object.keys(NghiPhepStatus).map(key => ({
    id: Number(key),
    value: Number(key),
    label: NghiPhepStatus[key].label,
    color: NghiPhepStatus[key].color
  }));

  return (
    <Container leftBack title={'Duyệt nghỉ phép'}>
      <StatusBar barStyle="dark-content" />
      <FlatList
        data={data}
        renderItem={({ item }) => (
          <ItemRest item={item} onOpenStatus={() => handleOpenStatus(item)} />
        )}

        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listPadding}
        refreshing={isLoading}
        onRefresh={onRefresh}
        onEndReached={onLoadMore}
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
        ListEmptyComponent={() => <MyEmpty isLoading={isLoading} />}
      />

      <MyModalSheet
        ref={refModal}
        title="Xử lý yêu cầu"
        data={statusOptions}
        onPressItem={onUpdateStatus}
      />
    </Container>
  );
};

const styles = StyleSheet.create({
  listPadding: { padding: 16, backgroundColor: '#f8fafc' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  titleText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#1A1C1E',
  },
  subTitleText: {
    fontSize: 13,
    color: '#6C727A',
    marginTop: 2,
  },
  innerContent: {
    padding: 16,
    paddingTop: 0,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  employeeBox: { flex: 1 },
  employeeName: { fontSize: 17, fontWeight: 'bold', color: '#0f172a' },
  timeText: { fontSize: 12, color: '#94a3b8', marginTop: 2 },

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  dot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
  statusBadgeText: { fontSize: 12, fontWeight: '700', marginRight: 4 },

  infoContainer: {
    marginHorizontal: 16,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  borderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  infoLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  infoLabel: { fontSize: 14, color: '#64748b' },
  infoValue: { fontSize: 14, fontWeight: '600', color: '#1e293b', textAlign: 'right', marginLeft: 10 },

  detailBtn: {
    paddingVertical: 14,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    marginTop: 12,
  },
  detailBtnText: { fontSize: 14, color: '#3b82f6', fontWeight: '600' },
  emptyText: { textAlign: 'center', marginTop: 40, color: '#94a3b8' },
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
  infoNote: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'flex-end',
    marginLeft: 40,
    padding: 8,
  },
});

export default ScreenRestManager;