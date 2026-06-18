import React from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity, Platform, Alert } from 'react-native';
import { Filter, Plus, Clock, FileText, ChevronRight } from 'lucide-react-native';
import { navigate } from '@navigation/rootNavigation';
import { useFetchArray } from '@lib/useFetchArray';
import { api } from '@api/index';
import { INghiPhep } from '@api/ApiType';
import { formatDate } from '@utils/index';
import { useUser } from '@stores/user';
import { Container, MyEmpty, MyRowItem, Notify } from '@components';
import { NghiPhepStatus } from '@api/constants';
import RestDay from './RestDay';
import { jsonParse } from '@utils/json';
import { IconApp } from '@components';
import eventEmitter from '@lib/EventEmitter';

const ItemRest = ({ item }: { item: INghiPhep }) => {
  const state = NghiPhepStatus[item.status]

  const handleDelete = () => {
    Alert.alert(
      'Xác nhận xóa',
      'Bạn có chắc chắn muốn xóa phiếu điều xe này?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => api.xoaPhieuNghiPhep({ id: item.id }).then(res => {
            if (res.isSuccess) {
              eventEmitter.emit('ds_nghi_phep/remove', item.id)
              Notify.success('Xóa phiếu nghỉ phép thành công')
            }
          })
        },
      ]
    );
  };
  return (
    <View style={styles.card}  >
      <View style={styles.cardHeader}>
        <Text style={styles.titleText}>{'Ngày tạo: '}{formatDate(item.created_at)}</Text>
        <TouchableOpacity onPress={handleDelete} style={styles.deleteBtn}>
          <IconApp
            name={'trash'}
            color="#dc2626"
          />
        </TouchableOpacity>
      </View>
      <View style={styles.innerContent}>
        {!!item.total_day_has_paid_leave &&
          <MyRowItem
            icon="calendar-number-outline"
            label="Nghỉ có phép"
            value={item.total_day_has_paid_leave}
          />
        }
        {!!item.total_day_no_paid_leave &&
          <MyRowItem
            icon="calendar-clear-outline"
            label="Nghỉ không phép"
            value={item.total_day_no_paid_leave}
          />
        }
        <MyRowItem
          icon="alert-circle-outline"
          label="Lý do"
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
          rightComponent={() =>
            <View style={[styles.infoRightState, { borderColor: state?.color }]}>
              <Text style={[styles.infoValue, { color: state?.color }]} numberOfLines={1}>
                {state?.label || '—'}
              </Text>
            </View>
          }
        />
        <RestDay data={jsonParse(item.description, [])} />
      </View>
    </View>
  );
};
const ScreenRest = () => {
  const { user } = useUser();
  const { data, onRefresh, isLoading, onLoadMore } = useFetchArray<INghiPhep>(
    api.danhSachNghiPhep2,
    { EmployeeId: user?.id },
    { init: [], name: 'ds_nghi_phep' }
  );

  return (
    <Container
      leftBack
      title={'Phiếu nghỉ phép'}
      styleBot={{ backgroundColor: '#f1f5f9' }}
      rightComponent={() => (
        <TouchableOpacity
          onPress={() => navigate('ScreenRestAdd')}
          style={[styles.actionBtn, styles.addBtn]}
        >
          <Plus size={20} color={'white'} />
        </TouchableOpacity>
      )}
    >
      <FlatList
        refreshing={isLoading}
        onRefresh={onRefresh}
        onEndReached={onLoadMore}
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <ItemRest item={item} />}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => <MyEmpty isLoading={isLoading} />}
      />
    </Container>
  );
};

const styles = StyleSheet.create({

  actionBtn: {
    width: 34,
    height: 34,
    borderRadius: 100,
    backgroundColor: '#ffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },

  dateGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dateText: {
    fontSize: 13,
    color: '#64748b',
    fontWeight: '500',
  },
  statusTag: {
    paddingHorizontal: 16,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
  },

  infoItem: {
    flex: 1,
    alignItems: 'center',
  },

  verticalDivider: {
    width: 1,
    backgroundColor: '#e2e8f0',
  },
  reasonRow: {
    flexDirection: 'row',
    gap: 4,
  },
  reasonLabel: {
    fontSize: 13,
    color: '#94a3b8',
    fontWeight: '500',
  },
  reasonContent: {
    flex: 1,
    fontSize: 13,
    color: '#334155',
    lineHeight: 18,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    color: '#94a3b8',
  },
  //////////////////////////////////////////////////////////
  //////////////////////////////////////////////////////////
  //////////////////////////////////////////////////////////
  //////////////////////////////////////////////////////////
  listContainer: {
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 24, // Bo tròn nhiều như ảnh mẫu
    paddingTop: 20,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: 20,
  },
  cardHeader: {
    paddingHorizontal: 20,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F4F7',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  deleteBtn: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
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
  infoNote: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'flex-end',
    marginLeft: 40,
    padding: 8,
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

export default ScreenRest;