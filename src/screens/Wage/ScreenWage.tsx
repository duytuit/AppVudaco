import React, { useState, useMemo, useEffect } from 'react';
import {
  StyleSheet, View, Text, TouchableOpacity,
  StatusBar, Modal, FlatList, Pressable, ActivityIndicator, Platform, Linking
} from 'react-native';
import { WebView } from 'react-native-webview';
import { ChevronLeft, Filter, Calendar, Check, ExternalLink } from 'lucide-react-native';
import { Container } from '@components';
import { COLORS } from '@assets/colors';
import { api } from '@api/index';
import { useUser } from '@stores/user';
import { useServer } from '@stores/server';
import dayjs from 'dayjs';
import ViewTable from './ViewTable';

const ScreenWage = ({ navigation }: any) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const { user } = useUser();
  const { storage } = useServer();
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Mặc định chọn tháng hiện tại
  const currentMonthObj = {
    month: dayjs().month() + 1,
    year: dayjs().year()
  };
  const [selectedMonth, setSelectedMonth] = useState(currentMonthObj);

  // Tự động tạo danh sách 12 tháng gần nhất để chọn
  const monthOptions = useMemo(() => {
    const options = [];
    const date = dayjs();
    for (let i = 0; i < 12; i++) {
      const d = date.subtract(i, 'month');
      options.push({
        id: i.toString(),
        month: d.month() + 1,
        year: d.year(),
      });
    }
    return options;
  }, []);

  useEffect(() => {
    const fetchSalaryFile = async () => {
      setLoading(true);
      try {
        const fromDate = dayjs(`${selectedMonth.year}-${selectedMonth.month}-01`).startOf('month').format('YYYY-MM-DD');
        const toDate = dayjs(`${selectedMonth.year}-${selectedMonth.month}-01`).endOf('month').format('YYYY-MM-DD');
        const cycleName = dayjs(`${selectedMonth.year}-${selectedMonth.month}-01`).format('MMYYYY');

        const res = await api.salaryByCycleName({
          storageId: storage?.id || 1,
          employeeId: user?.id || 0,
          baseSalary: 15000000, // Mặc định hoặc lấy từ user profile nếu có
          fromDate,
          toDate,
          cycleName
        });

        if (res.isSuccess && res.data?.fileUrl) {
          setFileUrl(res.data.fileUrl);
        } else {
          setFileUrl(null);
        }
      } catch (error) {
        console.error('Fetch salary error:', error);
        setFileUrl(null);
      } finally {
        setLoading(false);
      }
    };

    fetchSalaryFile();
  }, [selectedMonth, user?.id, storage?.id]);

  const handleSelect = (item: any) => {
    setSelectedMonth(item);
    setIsModalVisible(false);
  };

  return (
    <Container title={'Bảng lương'} >
      <View style={styles.filterSection}>
        <View style={styles.filterHeader}>
          <Calendar size={18} color="#fff" />
          <Text style={styles.filterHeaderText}>Bộ lọc: Theo tháng</Text>
        </View>

        <TouchableOpacity
          style={styles.dateSelector}
          onPress={() => setIsModalVisible(true)}
        >
          <Text style={styles.dateSelectorText}>
            Tháng {selectedMonth.month}/{selectedMonth.year}
          </Text>
          <View style={styles.filterIconBox}>
            <Text style={styles.changeText}>Thay đổi</Text>
            <Filter size={14} color="#64748b" />
          </View>
        </TouchableOpacity>
      </View>

      {/* WebView Area */}
      <View style={styles.webviewContainer}>
        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={styles.loadingText}>Đang tải bảng lương...</Text>
          </View>
        ) : fileUrl ? (
          <ViewTable fileUrl={fileUrl} />
        ) : (
          <View style={styles.center}>
            <Text style={styles.noDataText}>Không có dữ liệu bảng lương cho tháng này</Text>
          </View>
        )}
      </View>

      {/* Action Button */}
      {fileUrl && (
        <View style={styles.actionSection}>
          <TouchableOpacity
            style={styles.detailButton}
            onPress={() => Linking.openURL(fileUrl)}
          >
            <ExternalLink size={20} color="#fff" />
            <Text style={styles.detailButtonText}>Xem chi tiết</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Selection Modal */}
      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsModalVisible(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setIsModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalIndicator} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Chọn tháng lương</Text>
            </View>
            <FlatList
              data={monthOptions}
              keyExtractor={(item) => item.id}
              contentContainerStyle={{ paddingBottom: 20 }}
              renderItem={({ item }) => {
                const isSelected =
                  selectedMonth.month === item.month &&
                  selectedMonth.year === item.year;

                return (
                  <TouchableOpacity
                    style={[styles.optionItem, isSelected && styles.selectedOptionItem]}
                    onPress={() => handleSelect(item)}
                  >
                    <Text style={[
                      styles.optionText,
                      isSelected && styles.selectedOptionText
                    ]}>
                      Tháng {item.month} năm {item.year}
                    </Text>
                    {isSelected && <Check size={18} color="#87b5b9" />}
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </Pressable>
      </Modal>
    </Container>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  filterSection: { padding: 16, backgroundColor: '#fff' },
  filterHeader: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#87b5b9',
    padding: 10, borderTopLeftRadius: 8, borderTopRightRadius: 8, gap: 8
  },
  filterHeaderText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  dateSelector: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '#f8fafc', padding: 14,
    borderBottomLeftRadius: 10, borderBottomRightRadius: 10,
    borderWidth: 1, borderColor: '#e2e8f0', borderTopWidth: 0
  },
  dateSelectorText: { color: '#1e293b', fontWeight: '600', fontSize: 15 },
  filterIconBox: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  changeText: { fontSize: 12, color: '#64748b' },

  webviewContainer: { flex: 1, backgroundColor: '#f1f5f9' },
  webview: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  loadingText: { marginTop: 10, color: '#64748b', fontSize: 14 },
  noDataText: { color: '#94a3b8', fontSize: 15, textAlign: 'center' },

  actionSection: {
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9'
  },
  detailButton: {
    backgroundColor: '#87b5b9',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 12,
    gap: 8,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: { elevation: 4 },
    }),
  },
  detailButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },

  // Modal Styles
  modalOverlay: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end'
  },
  modalContent: {
    backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24,
    maxHeight: '60%', paddingHorizontal: 8
  },
  modalIndicator: {
    width: 40, height: 4, backgroundColor: '#e2e8f0',
    borderRadius: 2, alignSelf: 'center', marginTop: 12
  },
  modalHeader: {
    padding: 20, alignItems: 'center'
  },
  modalTitle: { fontSize: 17, fontWeight: 'bold', color: '#0f172a' },
  optionItem: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    padding: 18, marginHorizontal: 8, borderRadius: 12
  },
  selectedOptionItem: { backgroundColor: '#f0f9fa' },
  optionText: { fontSize: 16, color: '#475569' },
  selectedOptionText: { color: '#87b5b9', fontWeight: 'bold' }
});

export default ScreenWage;