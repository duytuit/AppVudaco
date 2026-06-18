import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Platform,
  UIManager,
  Modal,
  FlatList,
  Pressable,
} from 'react-native';
import { Calendar, Plus, MessageSquare, Send, Trash2, ChevronLeft, ChevronDown, X } from 'lucide-react-native';
import { useRestAdd, INgayNghi, } from './useRestAdd';
import DateTimePicker from 'react-native-ui-datepicker';
import dayjs from 'dayjs';
import { Container, InputApp } from '@components';
import { IOption } from '@api/ApiType';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type ModalKey = 'loaiNgayNghi' | 'loaiNghiPhep';

const ScreenRestAdd = () => {
  const {
    reason,
    restDay,
    TuyChonNghiPhep,
    setReason,
    removeRest,
    addRestDay,
    updateItem,
    onSubmit,
    validateForm,
  } = useRestAdd();

  // State quản lý Modal chọn Option (Loại ngày/Loại phép)
  const [optionModalVisible, setOptionModalVisible] = useState(false);
  const [activeItem, setActiveItem] = useState<INgayNghi | null>(null);
  const [selectionType, setSelectionType] = useState<ModalKey>('loaiNgayNghi');

  // State quản lý Modal chọn Ngày
  const [dateModalVisible, setDateModalVisible] = useState(false);

  // Mở modal chọn option
  const openPicker = (item: INgayNghi, type: ModalKey) => {
    setActiveItem(item);
    setSelectionType(type);
    setOptionModalVisible(true);
  };

  // Mở modal chọn ngày
  const openDatePicker = (item: INgayNghi) => {
    setActiveItem(item);
    setDateModalVisible(true);
  };

  const handleSelectOption = (option: IOption) => {
    if (activeItem) {
      updateItem(activeItem.id, selectionType, option);
      setOptionModalVisible(false);
    }
  };

  const handleSelectDate = (params: any) => {
    if (activeItem && params.date) {
      updateItem(activeItem.id, 'date', {
        label: dayjs(params.date).format('DD/MM/YYYY'),
        value: dayjs(params.date).format('YYYY-MM-DD'),
      });
      setDateModalVisible(false);
    }
  };

  const isReady = validateForm(restDay, reason).status

  return (
    <Container leftBack title={'Tạo phiếu nghỉ phép'}   >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {restDay.map((item) => (
          <View key={item.id} style={styles.leaveCard}>
            <View style={styles.cardHeader}>
              <TouchableOpacity
                style={styles.dateRow}
                onPress={() => openDatePicker(item)}
              >
                <Calendar size={20} color="#1e293b" />
                <Text style={styles.dateText}>Ngày: {item.date?.label ?? ''}</Text>
                <ChevronDown size={14} color="#1e293b" />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => removeRest(item)} hitSlop={10}>
                <Trash2 size={18} color="#ef4444" />
              </TouchableOpacity>
            </View>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.pickerButton} onPress={() => openPicker(item, 'loaiNgayNghi')}>
              <View>
                <Text style={styles.pickerLabel}>Loại ngày nghỉ:</Text>
                <Text style={styles.pickerValue}>{item.loaiNgayNghi?.label || 'Chọn...'}</Text>
              </View>
              <ChevronDown size={18} color="#475569" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.pickerButton} onPress={() => openPicker(item, 'loaiNghiPhep')}>
              <View>
                <Text style={styles.pickerLabel}>Loại nghỉ phép:</Text>
                <Text style={styles.pickerValue}>{item.loaiNghiPhep?.label || 'Chọn...'}</Text>
              </View>
              <ChevronDown size={18} color="#475569" />
            </TouchableOpacity>
          </View>
        ))}

        <TouchableOpacity onPress={addRestDay} style={styles.addButton}>
          <Text style={styles.addButtonText}>Thêm ngày nghỉ</Text>
          <View style={styles.plusIconAppontainer}><Plus size={20} color="#000" /></View>
        </TouchableOpacity>

        <View style={styles.reasonSection}>
          <View style={styles.labelRow}>
            <MessageSquare size={18} color="#64748b" />
            <Text style={styles.reasonLabel}>Lý do xin nghỉ</Text>
          </View>
          <InputApp
            style={styles.reasonInput}
            placeholder="Nhập lý do cụ thể tại đây..."
            multiline
            numberOfLines={4}
            value={reason}
            onChangeText={setReason}
            textAlignVertical="top"
          />
        </View>
      </ScrollView>
      {/* --- Modal Chọn Loại Nghỉ / Loại Phép --- */}
      <Modal visible={optionModalVisible} transparent animationType="slide">
        <Pressable style={styles.modalOverlay} onPress={() => setOptionModalVisible(false)}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {selectionType === 'loaiNgayNghi' ? 'Chọn loại ngày' : 'Chọn loại phép'}
              </Text>
            </View>
            <FlatList
              data={(TuyChonNghiPhep[selectionType] || []) as any[]}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.modalOption} onPress={() => handleSelectOption(item)}>
                  <Text style={styles.optionText}>{item.label}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </Pressable>
      </Modal>

      {/* --- Modal Chọn Ngày --- */}
      <Modal visible={dateModalVisible} transparent animationType="fade">
        <View style={styles.dateModalOverlay}>
          <View style={styles.datePickerContainer}>
            <View style={styles.datePickerHeader}>
              <Text style={styles.modalTitle}>Chọn ngày nghỉ</Text>
              <TouchableOpacity onPress={() => setDateModalVisible(false)}>
                <X size={24} color="#64748b" />
              </TouchableOpacity>
            </View>
            <DateTimePicker
              mode="single"
              date={new Date().toDateString()}
              onChange={handleSelectDate}
            />
          </View>
        </View>
      </Modal>
      <View style={styles.footer}>
        <TouchableOpacity
          disabled={!isReady}
          onPress={onSubmit}

          style={[styles.submitButton, { backgroundColor: isReady ? '#22c55e' : '#C3C7CB' }]}

        >
          <Text style={styles.submitButtonText}>Gửi phiếu</Text>
          <Send size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </Container>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    height: 60,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  backButton: { width: 44, height: 44, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '800', color: '#0f172a', textAlign: 'center', flex: 1 },
  emptySpace: { width: 44 },
  scrollContent: { padding: 16, paddingBottom: 450 },

  leaveCard: {
    backgroundColor: '#81CDEE',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.87)',
    padding: 6,
    borderRadius: 8
  },
  dateText: { fontSize: 16, fontWeight: 'bold', color: '#D80000' },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.3)', marginBottom: 12 },

  pickerButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.87)',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  pickerLabel: { fontSize: 12, color: '#475569', },
  pickerValue: { fontSize: 15, fontWeight: '700', color: '#0054D2', textTransform: 'uppercase', marginTop: 4 },

  // Modal Styles chung
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, maxHeight: '60%' },
  modalHeader: { alignItems: 'center', paddingBottom: 15, borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#1e293b' },
  modalOption: { paddingVertical: 18, borderBottomWidth: 1, borderBottomColor: '#f8fafc', alignItems: 'center' },
  optionText: { fontSize: 16, color: '#334155' },

  // Date Picker Specific Styles
  dateModalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', padding: 20 },
  datePickerContainer: { backgroundColor: '#fff', borderRadius: 20, padding: 15 },
  datePickerHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, paddingHorizontal: 5 },

  addButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#e2e8f0', borderRadius: 12, paddingVertical: 14, marginBottom: 24, borderStyle: 'dashed', borderWidth: 1, borderColor: '#94a3b8' },
  addButtonText: { fontSize: 16, fontWeight: '600', color: '#475569', marginRight: 8 },
  plusIconAppontainer: { backgroundColor: '#cbd5e1', borderRadius: 10, padding: 2 },
  reasonSection: { marginBottom: 30 },
  labelRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  reasonLabel: { fontSize: 16, fontWeight: '700', color: '#475569' },
  reasonInput: { backgroundColor: '#f1f5f9', borderRadius: 12, padding: 16, fontSize: 15, color: '#1e293b', borderWidth: 1, borderColor: '#e2e8f0', minHeight: 120 },
  footer: { padding: 16, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#f1f5f9', marginBottom: 30 },
  submitButton: { backgroundColor: '#22c55e', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, borderRadius: 14, gap: 10 },
  submitButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});

export default ScreenRestAdd;