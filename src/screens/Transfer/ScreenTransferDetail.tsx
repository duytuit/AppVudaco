import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  RefreshControl,
  ViewStyle,
} from 'react-native';
import { Edit, Trash2 } from 'lucide-react-native';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@api/index';
import { useServer } from '@stores/server';
import dayjs from 'dayjs';
import { navigate, goBack } from '@navigation/rootNavigation';
import { Container, Notify } from '@components/index';
import { IDieuXe } from '@api/ApiType';
import eventEmitter from '@lib/EventEmitter';
import { moneyFormat } from '@utils/format';
import { GetDetailTrip } from '@api/types/getDetailTrip';
import { getBienSo, getLoaiToKhai, getNguonXe } from './type';

const InfoRow = ({ label, value, color, style }: { label: string; value: any; color?: string, style?: ViewStyle }) => (
  <View style={[styles.infoRow, style]}>
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={[styles.infoValue, color ? { color } : {}]}>{value || '-'}</Text>
  </View>
);

export default function ScreenTransferDetail({ route }: any) {
  const item = route.params.item as IDieuXe;
  const fromTrip = route.params.fromTrip
  const id = item.id;
  const queryClient = useQueryClient();

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['dispatch_detail', id],
    queryFn: async () => {
      const res = await api.chiTietDieuXe({ id });
      return res.data as GetDetailTrip;
    },
    enabled: !!id,
  });

  const deleteMutation = useMutation({
    mutationFn: (requestId: number) => api.xoaDieuXe({ id: requestId }),
    onSuccess: (res) => {
      if (res.isSuccess) {
        Notify.success('Xóa điều xe thành công');
        queryClient.invalidateQueries({ queryKey: ['dispatch_list_infinite'] });
        eventEmitter.emit('dieu_xe/remove', id)
        goBack();
      }
    },
  });

  const handleDelete = () => {
    Alert.alert(
      'Xác nhận xóa',
      'Bạn có chắc chắn muốn xóa phiếu điều xe này?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => deleteMutation.mutate(id)
        },
      ]
    );
  };

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  if (error || !data) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{'Không thể lấy thông tin chi tiết'}</Text>
        <TouchableOpacity style={styles.backBtn} onPress={goBack}>
          <Text style={styles.backBtnText}>{'Quay lại'}</Text>
        </TouchableOpacity>
      </View>
    );
  }
  const khachHang = useServer.getState().getKHId(item.customer_detail_id)
  const nhaCC = useServer.getState().getNhaCCId(item.supplier_detail_id)
  return (
    <Container
      leftBack
      title={(fromTrip ? "Chi tiết Chuyến đi " : 'Chi tiết điều xe ') + `${__DEV__ ? id : ''}`}
      rightComponent={() => {
        if (fromTrip) return null
        return (
          <TouchableOpacity style={styles.iconBtn} onPress={() => navigate('ScreenTransferNew', { id: data.id })}>
            <Edit size={20} color="#fff" />
          </TouchableOpacity>
        )
      }}
    >


      <ScrollView
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={refetch} />}
        style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.sectionContainer}>
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={styles.indicator} />
              <Text style={styles.sectionTitle}>{'Thông tin chung'}</Text>
            </View>

            <InfoRow label="Mã điều xe" value={data.dispatchCode} color="#2563eb" />
            <InfoRow label="Ngày điều xe" value={dayjs(data.serviceDate).format('DD/MM/YYYY')} />
            <InfoRow label="Số file" value={data.fileInfo?.fileNumber} />
            <InfoRow label="Tuyến đường" value={data.name} />
            <InfoRow label="Khách hàng" value={khachHang?.partners?.name} />
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={[styles.indicator, { backgroundColor: '#8b5cf6' }]} />
              <Text style={styles.sectionTitle}>{'Thông tin vận tải'}</Text>
            </View>

            <InfoRow label="Loại xe KH" value={data.customerVehicleType} />
            <InfoRow label="Loại xe NCC" value={data.supplierVehicleType} />
            <InfoRow label="Biển số xe" value={getBienSo(data)} />
            <InfoRow label="Nguồn xe" value={getNguonXe(data?.vehicleId)} />
            <InfoRow label="Nhà cung cấp" value={nhaCC?.code} />

          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={[styles.indicator, { backgroundColor: '#f59e0b' }]} />
              <Text style={styles.sectionTitle}>{'Thông tin chứng từ'}</Text>
            </View>

            <InfoRow label="Số tờ khai" value={data?.fileInfo?.declaration} />
            <InfoRow label="Số bill" value={data?.fileInfo?.bill} />
            <InfoRow label="Số Cont" value={data?.fileInfo?.containerCode} />
            <InfoRow label="Loại tờ khai" value={getLoaiToKhai(data?.fileInfo?.declarationType)} />
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={[styles.indicator, { backgroundColor: '#10b981' }]} />
              <Text style={styles.sectionTitle}>{'Tài chính & Chi phí'}</Text>
            </View>
            {!fromTrip && <>
              <InfoRow label="Cước bán" value={moneyFormat(data.price)} />
              <InfoRow label="Cước mua" value={moneyFormat(data.purchasePrice)} />
            </>
            }
            <InfoRow label="Lái xe thu cước" value={moneyFormat(data.driverFee)} />
            <InfoRow label="Tiền ăn" value={moneyFormat(data.mealFee)} />
            <InfoRow label="Tiền vé" value={moneyFormat(data.ticketFee)} />
            <InfoRow label="Qua đêm" value={moneyFormat(data.overnightFee)} />
            <InfoRow label="Tiền luật" value={moneyFormat(data.penaltyFee)} />
            <InfoRow label="Ghi chú" value={data?.note} />
            <InfoRow label="Điểm trả hàng" value={moneyFormat(data?.deliveryPoint || 0)} />
            <InfoRow label="Lượng hàng về" value={moneyFormat(data?.goodsFee || 0)} style={{ borderBottomWidth: 0 }} />
          </View>
        </View>
        {!fromTrip && <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
          <Trash2 size={20} color="#ef4444" />
          <Text style={styles.deleteBtnText}>{'Xóa phiếu điều xe'}</Text>
        </TouchableOpacity>
        }
        <View style={{ height: 100 }} />
      </ScrollView>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8fafc' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    height: 56,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1e293b' },
  iconBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  content: { flex: 1, padding: 16 },
  sectionContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  section: {
    backgroundColor: '#fff',
    marginBottom: 16,
    borderBottomWidth: 1,
    borderColor: '#f1f5f9',
  },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, gap: 8 },
  indicator: { width: 4, height: 16, backgroundColor: '#2563eb', borderRadius: 2 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#334155' },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f8fafc',
  },
  infoLabel: { fontSize: 14, color: '#64748b' },
  infoValue: { fontSize: 14, fontWeight: '600', color: '#1e293b', flex: 1, textAlign: 'right', marginLeft: 20 },
  divider: { height: 1, backgroundColor: '#f1f5f9', marginVertical: 12 },
  deleteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fee2e2',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  deleteBtnText: { color: '#ef4444', fontWeight: '700', fontSize: 15 },
  errorText: { fontSize: 16, color: '#ef4444', marginBottom: 16 },
  backBtn: { backgroundColor: '#2563eb', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8 },
  backBtnText: { color: '#fff', fontWeight: '600' },
});
