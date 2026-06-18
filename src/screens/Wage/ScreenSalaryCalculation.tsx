import React, { useState, useEffect } from 'react';
import {
  StyleSheet, View, Text, TouchableOpacity,
  StatusBar, Modal, Pressable, KeyboardAvoidingView, Platform, ActivityIndicator, Alert, Linking, Dimensions
} from 'react-native';
import { WebView } from 'react-native-webview';
import { Filter, Calendar, X, ArrowRight, ExternalLink, FileText } from 'lucide-react-native';
import { Container } from '@components';
import { COLORS } from '@assets/colors';
import { api } from '@api/index';
import { useUser } from '@stores/user';
import { useServer } from '@stores/server';
import dayjs from 'dayjs';
import CalendarPicker from 'react-native-calendar-picker';
import ViewTable from './ViewTable';
const ScreenSalaryCalculation = ({ navigation }: any) => {
  const { user } = useUser();
  const { storage } = useServer();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fileUrl, setFileUrl] = useState<string | null>(null);

  const [startDate, setStartDate] = useState(dayjs().startOf('month').format('YYYY-MM-DD'));
  const [endDate, setEndDate] = useState(dayjs().endOf('month').format('YYYY-MM-DD'));

  const [tempStart, setTempStart] = useState<any>(dayjs(startDate));
  const [tempEnd, setTempEnd] = useState<any>(dayjs(endDate));

  const onDateChange = (date: any, type: string) => {
    if (type === 'END_DATE') {
      setTempEnd(date);
    } else {
      setTempStart(date);
      setTempEnd(null);
    }
  };

  const handleApply = () => {
    if (!tempStart || !tempEnd) {
      Alert.alert('Thông báo', 'Vui lòng chọn khoảng thời gian (ngày bắt đầu và kết thúc)');
      return;
    }
    setStartDate(dayjs(tempStart).format('YYYY-MM-DD'));
    setEndDate(dayjs(tempEnd).format('YYYY-MM-DD'));
    setIsModalVisible(false);
    setFileUrl(null);
  };

  const openModal = () => {
    setTempStart(dayjs(startDate));
    setTempEnd(dayjs(endDate));
    setIsModalVisible(true);
  };

  const handleCalculate = async () => {
    setLoading(true);
    try {
      const fromD = dayjs(startDate).format('YYYY-MM-DD');
      const toD = dayjs(endDate).format('YYYY-MM-DD');
      const cycleName = dayjs(startDate).format('MMYYYY');

      const res = await api.salaryCalculation({
        storageId: storage?.id || 1,
        employeeId: user?.id || 0,
        baseSalary: 15000000,
        fromDate: fromD,
        toDate: toD,
        cycleName: cycleName
      });

      if (res.isSuccess && res.data?.fileUrl) {
        setFileUrl(res.data.fileUrl);
      } else {
        Alert.alert('Thông báo', 'Không có dữ liệu tính lương cho khoảng thời gian này');
        setFileUrl(null);
      }
    } catch (error) {
      console.error('Calculation error:', error);
      Alert.alert('Lỗi', 'Đã xảy ra lỗi khi tính lương');
      setFileUrl(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container leftBack title={'Tính lương'} bottomInset styleBot={{ backgroundColor: '#f1f5f9' }}>
      <View style={styles.filterSection}>
        <View style={styles.filterHeader}>
          <Calendar size={18} color="#fff" />
          <Text style={styles.filterHeaderText}>Bộ lọc thời gian</Text>
        </View>

        <TouchableOpacity style={styles.dateSelector} onPress={openModal}>
          <View style={styles.dateRow}>
            <View style={styles.dateBlock}>
              <Text style={styles.dateLabel}>Từ ngày</Text>
              <Text style={styles.dateValue}>{dayjs(startDate).format('DD/MM/YYYY')}</Text>
            </View>

            <ArrowRight size={16} color="#94a3b8" style={{ marginHorizontal: 10 }} />

            <View style={styles.dateBlock}>
              <Text style={styles.dateLabel}>Đến ngày</Text>
              <Text style={styles.dateValue}>{dayjs(endDate).format('DD/MM/YYYY')}</Text>
            </View>
          </View>
          <Filter size={20} color="#64748b" />
        </TouchableOpacity>
      </View>

      {/* WebView Area */}
      <View style={styles.webviewContainer}>
        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={styles.loadingText}>Đang tính toán bảng lương...</Text>
          </View>
        ) : fileUrl ? (
          <ViewTable fileUrl={fileUrl} />
        ) : (
          <View style={styles.center}>
            <FileText size={48} color="#cbd5e1" strokeWidth={1.5} />
            <Text style={styles.noDataText}>
              Nhấn nút bên dưới để bắt đầu tính toán bảng lương
            </Text>
          </View>
        )}
      </View>

      {/* Action Button */}
      <View style={styles.actionSection}>
        <TouchableOpacity
          style={[styles.actionButton, loading && styles.disabledButton]}
          onPress={handleCalculate}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <>
              {fileUrl ? (
                <>
                  <ExternalLink size={20} color="#fff" />
                  <Text style={styles.actionButtonText}>Tính lại</Text>
                </>
              ) : (
                <>
                  <FileText size={20} color="#fff" />
                  <Text style={styles.actionButtonText}>Tính lương</Text>
                </>
              )}
            </>
          )}
        </TouchableOpacity>

        {fileUrl && !loading && (
          <TouchableOpacity
            style={[styles.detailButton, { marginLeft: 12 }]}
            onPress={() => Linking.openURL(fileUrl)}
          >
            <ExternalLink size={20} color="#fff" />
            <Text style={styles.actionButtonText}>Mở PDF</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Date Filter Modal */}
      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setIsModalVisible(false)} />
          <View style={[styles.modalContent, { maxHeight: '95%', paddingBottom: 20 }]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Chọn thời gian lọc</Text>
              <TouchableOpacity
                style={{ padding: 5 }}
                onPress={() => setIsModalVisible(false)}
              >
                <X size={24} color="#64748b" />
              </TouchableOpacity>
            </View>

            <View style={styles.inputContainer}>
              <CalendarPicker
                allowRangeSelection={true}
                selectedStartDate={tempStart ? dayjs(tempStart).toDate() : undefined}
                selectedEndDate={tempEnd ? dayjs(tempEnd).toDate() : undefined}
                onDateChange={onDateChange}
                weekdays={['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7']}
                months={[
                  'Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6',
                  'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'
                ]}
                previousTitle="Trước"
                nextTitle="Sau"
                todayBackgroundColor="#e2e8f0"
                selectedDayColor={COLORS.primary}
                selectedDayTextColor="#FFFFFF"
                width={Dimensions.get('window').width * 0.9}
              />

              <View style={{ height: 20 }} />

              <TouchableOpacity style={styles.applyButton} onPress={handleApply}>
                <Text style={styles.applyButtonText}>Áp dụng</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </Container>
  );
};

const styles = StyleSheet.create({
  filterSection: { padding: 16 },
  filterHeader: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#87b5b9',
    padding: 10, borderTopLeftRadius: 12, borderTopRightRadius: 12, gap: 8
  },
  filterHeaderText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
  dateSelector: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '#f8fafc', padding: 12, borderBottomLeftRadius: 12, borderBottomRightRadius: 12,
    borderWidth: 1, borderColor: '#e2e8f0', borderTopWidth: 0
  },
  dateRow: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  dateBlock: { flex: 0.45 },
  dateLabel: { color: '#94a3b8', fontSize: 11, textTransform: 'uppercase', marginBottom: 2 },
  dateValue: { color: '#1e293b', fontWeight: '700', fontSize: 15 },

  webviewContainer: { flex: 1, backgroundColor: '#f1f5f9' },
  webview: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  loadingText: { marginTop: 10, color: '#64748b', fontSize: 14 },
  noDataText: { color: '#94a3b8', fontSize: 15, textAlign: 'center', marginTop: 12 },

  actionSection: {
    padding: 16,
    // backgroundColor: 'red',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    flexDirection: 'row',
  },
  actionButton: {
    backgroundColor: '#87b5b9', flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', paddingVertical: 14,
    borderRadius: 12, gap: 10, flex: 1
  },
  detailButton: {
    backgroundColor: '#64748b', flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', paddingVertical: 14, paddingHorizontal: 20,
    borderRadius: 12, gap: 8
  },
  actionButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
  disabledButton: { opacity: 0.7 },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: {
    backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24,
    paddingBottom: Platform.OS === 'ios' ? 40 : 20, width: '100%'
  },
  modalHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    padding: 20, borderBottomWidth: 1, borderBottomColor: '#f1f5f9'
  },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#1e293b' },

  inputContainer: { padding: 20 },
  applyButton: {
    backgroundColor: '#87b5b9', padding: 16, borderRadius: 12,
    alignItems: 'center'
  },
  applyButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});

export default ScreenSalaryCalculation;