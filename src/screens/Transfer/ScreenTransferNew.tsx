import React, { useEffect, useMemo, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
  FlatList,
  Pressable,
  Platform,
  KeyboardAvoidingView,
  unstable_batchedUpdates
} from 'react-native';
import { FieldErrors } from 'react-hook-form';
import {
  Calendar as CalendarIcon,
  ChevronDown,
  Save,
  X,
  Check,
  Search,
} from 'lucide-react-native';
import { useServer } from '@stores/server';
import dayjs from 'dayjs';
import { Container, InputApp } from '@components';
import { COLORS } from '@assets/colors';
import DateTimePicker from 'react-native-ui-datepicker';
import { useTransfer } from './hook';
import { IFile, IOption } from '@api/ApiType';
import ControllerWapper from './ControllerWapper';
import { DispatchFormData, ENguonXe, getLoaiToKhai, IModalKey } from './type';
import { getFormKeyList, getPlaceHolderForm, getTitleModal } from './config';
import { debounce } from 'underscore';
import { useRoute } from '@react-navigation/native';
import ModalFile from './ModalFile';
import moment from 'moment';
const normalizeText = (text = '') =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

const formatVND = (value: string | number) => {
  if (!value && value !== 0) return '';
  const val = value.toString().replace(/\D/g, '');
  return val.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
};

const parseVND = (value: string) => {
  return Number(value.replace(/\./g, ''));
};

const CreateDispatchScreen = () => {
  const route = useRoute<any>()
  const id = route.params?.id;
  const isEdit = !!id;
  const [isDatePickerVisible, setDatePickerVisible] = useState(false);
  const {
    control,
    handleSubmit,
    setValue,
    watch,
    errors,
    optionsData,
    onSubmit
  } = useTransfer(id)
  const [searchText, setSearchText] = useState('');
  const debounceSearch = useMemo(() =>
    debounce((text: string) => {
      console.info('debounceSearch', text);
      const newOptions = optionsData[modalConfig.keyList]?.filter((item: IOption) => {
        return item.label.toLowerCase().includes(text.toLowerCase())
      })
      setModalConfig(prev => ({
        ...prev,
        options: newOptions
      }))
    }, 400),
    []
  );
  const onCloseModal = () => {
    unstable_batchedUpdates(() => {
      setModalConfig(prev => ({
        ...prev,
        visible: false,
      }))
      setSearchText('')
    })

  }


  useEffect(() => {
    return () => {
      debounceSearch.cancel();
    };
  }, []);
  const [modalConfig, setModalConfig] = useState<{
    visible: boolean;
    options: IOption[];
    keyList: IModalKey;
    keyForm: keyof DispatchFormData,
    search?: string
  }>({
    visible: false,
    options: [],
    keyList: 'listKhachHang',
    keyForm: 'khachHang',
    search: ''
  });
  const filteredOptions = useMemo(() => {
    const source = optionsData[modalConfig.keyList] || [];
    if (!searchText) return source;

    const keyword = normalizeText(searchText);
    const words = keyword.split(' ');

    return source.filter(item => {
      const target = normalizeText(item.label);

      // match tất cả từ
      return words.every(w => target.includes(w));
    });
  }, [searchText, modalConfig.keyList, optionsData]);
  const openSelectModal = (keyList: IModalKey) => {
    if (keyList === 'listFile' && !watch('khachHang')) {
      sheetFileRef.current?.show()
      return
    }
    let keyForm = getFormKeyList(keyList)
    setModalConfig({
      visible: true,
      options: optionsData[keyList] || [],
      keyList,
      keyForm
    });
  };
  const onSelectFile = (item: IFile) => {
    console.info('onSelectOption', item)
    console.info('onSelectOption', modalConfig.keyList, modalConfig.keyForm)
    setValue('file', {
      ...item,
      id: item.id,
      label: item.file_number,
    }, { shouldValidate: true });
    if (item.customer_detail_id) {
      const customerObj = useServer.getState().getKHId(item.customer_detail_id)
      if (customerObj) {
        setValue('khachHang', {
          id: customerObj.id,
          label: customerObj.partners.name,
        });
      }
    }
    if (item.accounting_date) {
      setValue('ngayDieuXe', {
        id: moment(item.accounting_date).format('YYYY-MM-DD'),
        label: moment(item.accounting_date).format('DD/MM/YYYY')
      });
    }
    sheetFileRef.current?.hide()
  };

  const onSelectOption = (item: IOption) => {
    if (modalConfig.keyList && modalConfig.keyForm) {
      console.info('onSelectOption', item)
      console.info('onSelectOption', modalConfig.keyList, modalConfig.keyForm)
      setValue(modalConfig.keyForm, item as IOption, { shouldValidate: true });

      // Reset licensePlate if vehicleSource changes
      if (modalConfig.keyList === 'listNguonXe') {
        if (item.value === ENguonXe.XeNgoai) {
          setValue('bienSoXeId', null);
        } else {
          setValue('bienSoXe', null);
        }

      }
      if (modalConfig.keyList === 'listKhachHang') {
        setValue('file', null);
      }
    }
    onCloseModal();
  };
  const onError = (errors: FieldErrors<DispatchFormData>) => {
    console.info('errors', errors)
  }

  const khachHang = watch('khachHang')
  const file = watch('file')
  console.info('file', file)
  const renderFileInfo = () => {
    if (khachHang && !file) {
      return null;
    }
    return (
      <View >
        <View style={styles.row}>
          <ControllerWapper
            require={false}
            title={"Số tờ khai"}
            style={styles.flex1}
            control={control}
            name="file"
            render={({ field: { value } }) => {
              return (
                <Text style={styles.inputLine}>
                  {`${value?.declaration || '-'}`}
                </Text>
              )
            }}

          />
          <ControllerWapper
            require={false}
            title={"Số bill"}
            style={styles.flex1}
            control={control}
            name="file"
            render={({ field: { value } }) => {
              return (
                <Text style={styles.inputLine}>
                  {`${value?.bill || '-'}`}
                </Text>
              )
            }}
          />
        </View>

        <View style={styles.row}>
          <ControllerWapper
            require={false}
            title={"Số Cont"}
            style={styles.flex1}
            control={control}
            name="file"
            render={({ field: { value } }) => {
              return (
                <Text style={styles.inputLine}>
                  {`${value?.container_code || '-'}`}
                </Text>
              )
            }}

          />
          <ControllerWapper
            require={false}
            title={"Loại tờ khai"}
            style={styles.flex1}
            control={control}
            name="file"
            render={({ field: { value } }) => {
              // const isCustomerSelected = !!watch('khachHang')
              return (
                <Text style={styles.inputLine}>
                  {getLoaiToKhai(value?.declaration_type)}
                </Text>
              )
            }}
          />
        </View>
      </View>
    );
  }
  const sheetFileRef = React.useRef<any>(null);
  return (
    <Container
      leftBack
      title={isEdit ? 'Chỉnh sửa' : 'Tạo điều xe'}
      rightComponent={() => {
        return (
          <TouchableOpacity
            style={styles.saveButton}
            //@ts-ignore
            onPress={handleSubmit(onSubmit, onError)}
          >
            <Save size={18} color="#fff" />
            <Text style={styles.saveButtonText}>{isEdit ? 'Lưu' : 'Tạo'}</Text>
          </TouchableOpacity>
        )
      }}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIndicator} />
              <Text style={styles.sectionTitle}>Thông tin số file</Text>
            </View>
            <ControllerWapper
              control={control}
              name="khachHang"
              require
              style={styles.inputGroup}
              render={({ field: { value } }) => (
                <View
                  style={[
                    styles.dropdown,
                    errors.khachHang && styles.inputError,
                    { paddingRight: 10 },
                  ]}
                >
                  <TouchableOpacity
                    style={{ flex: 1, justifyContent: 'center' }}
                    onPress={() => openSelectModal('listKhachHang')}
                  >
                    <Text
                      style={[
                        styles.textValue,
                        !value && styles.placeholderText,
                      ]}
                    >
                      {value?.label || getPlaceHolderForm('khachHang')}
                    </Text>
                  </TouchableOpacity>
                  {value ? (
                    <TouchableOpacity
                      onPress={() => { setValue('khachHang', null); setValue('file', null); }}
                      style={{ paddingLeft: 8 }}
                    >
                      <X size={20} color="#64748b" />
                    </TouchableOpacity>
                  ) : (
                    <ChevronDown size={20} color="#94a3b8" />
                  )}
                </View>
              )}
            />
            <ControllerWapper
              control={control}
              require={!watch('khachHang')}
              name="file"
              render={({ field: { value } }) => {
                const isCustomerSelected = !!watch('khachHang');
                return (
                  <TouchableOpacity
                    style={[
                      styles.dropdown,
                      isCustomerSelected && {
                        backgroundColor: '#f1f5f9',
                        opacity: 0.6,
                      },
                    ]}
                    onPress={() => {
                      // navigate('ScreenTransferFile')
                      openSelectModal('listFile')
                    }}
                    disabled={isCustomerSelected}
                  >
                    <Text
                      style={[
                        styles.textValue,
                        !value && styles.placeholderText,
                      ]}
                    >
                      {value?.label || getPlaceHolderForm('file')}
                    </Text>
                    <ChevronDown size={20} color="#94a3b8" />
                  </TouchableOpacity>
                );
              }}
            />
            {renderFileInfo()}

          </View>

          {/* SECTION 2: THÔNG TIN ĐIỀU XE */}
          <Direction style={styles.section}>
            <View style={styles.sectionHeader}>
              <View
                style={[
                  styles.sectionIndicator,
                  { backgroundColor: '#8b5cf6' },
                ]}
              />
              <Text style={styles.sectionTitle}>Thông tin điều xe</Text>
            </View>
            <ControllerWapper
              control={control}
              require
              name="ngayDieuXe"
              render={({ field: { value } }) => (
                <TouchableOpacity
                  style={styles.dateInputWrapper}
                  onPress={() => setDatePickerVisible(true)}
                >
                  <View style={[styles.input, { flex: 1, marginBottom: 0, justifyContent: 'center' }]}>
                    <Text style={[styles.textValue, !value && styles.placeholderText]}>
                      {value?.label || 'DD/MM/YYYY'}
                    </Text>
                  </View>
                  <CalendarIcon
                    size={18}
                    color="#64748b"
                    style={styles.innerIcon}
                  />
                </TouchableOpacity>
              )}
            />
            <ControllerWapper
              require
              control={control}
              name="tuyenDuong"
              render={({ field: { onChange, value } }) => (
                <InputApp
                  style={styles.input}
                  placeholder={getPlaceHolderForm('tuyenDuong')}
                  value={value?.id}
                  onChangeText={text => onChange({ id: text, label: text })}
                />
              )}
            />

            <Direction style={styles.row}>
              <ControllerWapper
                style={styles.flex1}
                control={control}
                name="loaiXeKhachHang"
                render={({ field: { onChange, value } }) => (
                  <InputApp
                    style={[styles.input, { width: '100%' }]}
                    placeholder={getPlaceHolderForm('loaiXeKhachHang')}
                    value={value?.id}
                    onChangeText={text => onChange({ id: text, label: text })}
                  />
                )}
              />
              <ControllerWapper
                style={styles.flex1}
                control={control}
                name="loaiXeNhaCungCap"
                render={({ field: { onChange, value } }) => (
                  <InputApp
                    style={[styles.input, { width: '100%' }]}
                    placeholder={getPlaceHolderForm('loaiXeNhaCungCap')}
                    value={value?.id}
                    onChangeText={text => onChange({ id: text, label: text })}
                  />
                )}
              />
            </Direction>

            <Direction style={styles.row}>

              <ControllerWapper
                style={styles.flex1}
                control={control}
                name="phiTaiXe"
                render={({ field: { onChange, value } }) => (
                  <InputApp
                    style={[styles.input, { width: '100%' }]}
                    placeholder={getPlaceHolderForm('phiTaiXe')}
                    keyboardType="numeric"
                    value={value?.label}
                    onChangeText={t => onChange({ id: parseVND(t), label: formatVND(t) })}
                  />
                )}
              />
            </Direction>
            <Direction style={styles.row}>
              <ControllerWapper
                control={control}
                style={styles.flex1}
                name="giaMua"
                render={({ field: { onChange, value } }) => (
                  <InputApp
                    style={[styles.input, { width: '100%' }]}
                    placeholder={getPlaceHolderForm('giaMua')}
                    keyboardType="numeric"
                    value={value?.label}
                    onChangeText={t => onChange({ id: parseVND(t), label: formatVND(t) })}
                  />
                )}
              />
              <ControllerWapper
                style={styles.flex1}
                control={control}
                name="giaBan"
                render={({ field: { onChange, value } }) => (
                  <InputApp
                    style={[styles.input, { width: '100%' }]}
                    placeholder={getPlaceHolderForm('giaBan')}
                    keyboardType="numeric"
                    value={value?.label}
                    onChangeText={t => onChange({ id: parseVND(t), label: formatVND(t) })}
                  />
                )}
              />
            </Direction>
            <ControllerWapper
              control={control}
              name="nhaCungCap"
              render={({ field: { value } }) => (
                <TouchableOpacity
                  style={styles.dropdown}
                  onPress={() =>
                    openSelectModal('listNhaCungCap')
                  }
                >
                  <Text
                    style={[
                      styles.textValue,
                      !value && styles.placeholderText,
                    ]}
                  >
                    {value?.label || getPlaceHolderForm('nhaCungCap')}
                  </Text>
                  <ChevronDown size={20} color="#94a3b8" />
                </TouchableOpacity>
              )}
            />

            <Direction style={styles.row}>
              <ControllerWapper
                control={control}
                style={styles.flex1}
                name="loaiNguonXe"
                render={({ field: { value } }) => (
                  <TouchableOpacity
                    style={[styles.dropdown, { marginBottom: 12 }]}
                    onPress={() =>
                      openSelectModal('listNguonXe')
                    }
                  >
                    <Text style={[styles.textValue, !value && styles.placeholderText]}>
                      {value?.label || getPlaceHolderForm('loaiNguonXe')}
                    </Text>
                    <ChevronDown size={18} color="#94a3b8" />
                  </TouchableOpacity>
                )}
              />

              <ControllerWapper
                control={control}
                name="bienSoXe"
                style={styles.flex1}
                render={({ field: { onChange, value } }) => {
                  const currentSource = watch('loaiNguonXe');
                  const bienSoXeId = watch('bienSoXeId');
                  const isInternal = currentSource?.id === ENguonXe.XeTrong;
                  return (
                    <TouchableOpacity
                      style={[styles.dropdown, { marginBottom: 12 }]}
                      onPress={() => {
                        if (isInternal) {
                          openSelectModal('listXeTrong');
                        }
                      }}
                      disabled={!isInternal}
                    >
                      {isInternal ? (
                        <>
                          <Text style={[styles.textValue, !bienSoXeId?.id && styles.placeholderText]}>
                            {bienSoXeId?.label || getPlaceHolderForm('bienSoXeId')}
                          </Text>
                          <ChevronDown size={18} color="#94a3b8" />
                        </>
                      ) : (
                        <InputApp
                          style={[styles.input, { flex: 1, marginBottom: 0, borderWidth: 0, padding: 0 }]}
                          placeholder={getPlaceHolderForm('bienSoXe')}
                          value={value?.label}
                          onChangeText={t => onChange({ id: t, label: t })}
                        />
                      )}
                    </TouchableOpacity>
                  );
                }}
              />
            </Direction>
            <ControllerWapper
              control={control}
              name="taiXe"
              render={({ field: { value } }) => (
                <TouchableOpacity
                  style={styles.dropdown}
                  onPress={() => openSelectModal('listLaiXe')}
                >
                  <Text
                    style={[
                      styles.textValue,
                      !value && styles.placeholderText,
                    ]}
                  >
                    {value?.label || getPlaceHolderForm('taiXe')}
                  </Text>
                  <ChevronDown size={20} color="#94a3b8" />
                </TouchableOpacity>
              )}
            />

            <Direction style={styles.costGrid}>
              <Direction style={styles.rowCost}>
                <ControllerWapper
                  style={styles.flex1}
                  control={control}
                  name="phiAnUong"
                  render={({ field: { onChange, value } }) => (
                    <InputApp
                      style={styles.inputCost}
                      placeholder={getPlaceHolderForm('phiAnUong')}
                      keyboardType="numeric"
                      value={value?.label}
                      onChangeText={t => onChange({ id: parseVND(t), label: formatVND(t) })}
                    />
                  )}
                />
                <ControllerWapper
                  style={styles.flex1}
                  control={control}
                  name="phiVe"
                  render={({ field: { onChange, value } }) => (
                    <InputApp
                      style={styles.inputCost}
                      placeholder={getPlaceHolderForm('phiVe')}
                      keyboardType="numeric"
                      value={value?.label}
                      onChangeText={t => onChange({ id: parseVND(t), label: formatVND(t) })}
                    />
                  )}
                />
              </Direction>
              <Direction style={styles.rowCost}>
                <ControllerWapper
                  style={styles.flex1}
                  control={control}
                  name="phiLuuDem"
                  render={({ field: { onChange, value } }) => (
                    <InputApp
                      style={styles.inputCost}
                      placeholder={getPlaceHolderForm('phiLuuDem')}
                      keyboardType="numeric"
                      value={value?.label}
                      onChangeText={t => onChange({ id: parseVND(t), label: formatVND(t) })}
                    />
                  )}
                />
                <ControllerWapper
                  control={control}
                  name="phiLuat"
                  style={styles.flex1}
                  render={({ field: { onChange, value } }) => (
                    <InputApp
                      style={styles.inputCost}
                      placeholder={getPlaceHolderForm('phiLuat')}
                      keyboardType="numeric"
                      value={value?.label}
                      onChangeText={t => onChange({ id: parseVND(t), label: formatVND(t) })}
                    />
                  )}
                />
              </Direction>
              <Direction style={styles.rowCost}>
                <ControllerWapper
                  style={styles.flex1}
                  control={control}
                  name="diemTraHang"
                  render={({ field: { onChange, value } }) => (
                    <InputApp
                      style={styles.inputCost}
                      value={value?.label}
                      placeholder={getPlaceHolderForm('diemTraHang')}
                      keyboardType="numeric"
                      onChangeText={t => onChange({ id: parseVND(t), label: formatVND(t) })}
                    />
                  )}
                />
                <ControllerWapper
                  control={control}
                  name="luongHangVe"
                  style={styles.flex1}
                  render={({ field: { onChange, value } }) => (
                    <InputApp
                      style={styles.inputCost}
                      keyboardType="numeric"
                      placeholder={getPlaceHolderForm('luongHangVe')}
                      value={value?.label}
                      onChangeText={t => onChange({ id: parseVND(t), label: formatVND(t) })}
                    />
                  )}
                />
              </Direction>
              <ControllerWapper
                require={false}
                control={control}
                name="ghiChu"
                render={({ field: { onChange, value } }) => (
                  <InputApp
                    multiline
                    style={styles.inputNote}
                    placeholder={getPlaceHolderForm('ghiChu')}
                    value={value?.label}
                    onChangeText={t => onChange({ id: t, label: t })}
                  />
                )}
              />
            </Direction>
          </Direction>
          <View style={{ height: 1000 }} />
        </ScrollView>
      </KeyboardAvoidingView>
      <Modal visible={isDatePickerVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={() => setDatePickerVisible(false)}
          />
          <View style={[styles.modalContent, { padding: 20, maxHeight: undefined }]}>
            <DateTimePicker
              locale='vi'
              mode="single"
              date={dayjs()}
              onChange={(params: any) => {
                if (params.date) {
                  setValue('ngayDieuXe', { id: dayjs(params.date).format('YYYY-MM-DD'), label: dayjs(params.date).format('DD/MM/YYYY') }, { shouldValidate: true });
                  setDatePickerVisible(false);
                }
              }}
            />
          </View>
        </View>
      </Modal>

      <Modal visible={modalConfig.visible} transparent animationType="slide">
        <Pressable
          style={styles.modalOverlay}
          onPress={onCloseModal}
        >
          <View style={[styles.modalContent]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{getTitleModal(modalConfig.keyList)}</Text>
              <TouchableOpacity
                onPress={onCloseModal}
              >
                <X size={24} color="#64748b" />
              </TouchableOpacity>
            </View>
            {modalConfig.keyList !== 'listNguonXe' &&
              <View style={styles.modalInputHeader}>
                <InputApp
                  style={styles.modalInput}
                  placeholder={"Tìm kiếm"}
                  value={searchText}
                  onChangeText={text => {
                    setSearchText(text);
                    debounceSearch(text);
                  }}
                />
                <TouchableOpacity onPress={() => { }}>
                  <Search size={24} color="#64748b" />
                </TouchableOpacity>
              </View>
            }
            <FlatList
              data={filteredOptions}
              contentContainerStyle={styles.modalList}
              keyExtractor={(item, index) => item.id}
              renderItem={({ item }) => {
                const isSelected = modalConfig.keyForm && watch(modalConfig.keyForm)?.id === item?.id;
                return (
                  <TouchableOpacity
                    style={styles.modalItem}
                    onPress={() => onSelectOption(item)}
                  >
                    <Text
                      style={[
                        styles.modalItemText,
                        isSelected && styles.modalItemTextSelected,
                      ]}
                    >
                      {item?.label}
                    </Text>
                    {isSelected && <Check size={18} color="#2563eb" />}
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </Pressable>
      </Modal>
      <ModalFile
        onSelectFile={(file) => onSelectFile(file)}
        ref={sheetFileRef}
      />
    </Container>
  );
};
const Direction = View

const styles = StyleSheet.create({
  modalList: { paddingBottom: 100 },
  direction: { flexDirection: 'row' },
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    height: 60,
    backgroundColor: COLORS.primary,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#fff' },
  saveButton: {
    flexDirection: 'row',
    backgroundColor: '#EBBD25',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
    marginRight: 8,
    alignItems: 'center',
  },
  saveButtonText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  content: { flex: 1, padding: 12 },
  section: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  sectionIndicator: {
    width: 4,
    height: 16,
    backgroundColor: '#2563eb',
    borderRadius: 2,
  },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#334155' },
  inputGroup: { marginBottom: 12 },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748b',
    marginBottom: 6,
  },
  dateInputWrapper: { flexDirection: 'row', alignItems: 'center' },
  innerIcon: { position: 'absolute', right: 12 },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    color: '#1e293b',
    marginBottom: 12,
  },
  inputLine: {
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    paddingVertical: 8,
    fontSize: 15,
    color: '#1e293b',
  },
  labelLine: { fontSize: 12, color: '#94a3b8' },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    padding: 12,
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  row: { flexDirection: 'row', gap: 12, marginBottom: 4 },
  flex1: { flex: 1 },
  textValue: { flex: 1, color: '#1e293b', fontSize: 15, fontWeight: '500' },
  placeholderText: { color: '#cbd5e1' },
  inputError: { borderColor: '#ef4444' },
  errorText: { color: '#ef4444', fontSize: 12, marginVertical: 8 },
  costGrid: { marginTop: 8, gap: 10 },
  rowCost: { flexDirection: 'row', gap: 10 },
  inputNote: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    color: '#1e293b',
    marginBottom: 12,
    minHeight: 80,
  },
  inputCost: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
    textAlign: 'center',
    // backgroundColor: '#f8fafc',
    color: '#1e293b',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: '80%',
    paddingBottom: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  modalTitle: { fontSize: 18, fontWeight: '700', color: '#1e293b' },
  modalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 18,
    borderBottomWidth: 0.5,
    borderBottomColor: '#f1f5f9',
  },
  modalItemText: { fontSize: 16, color: '#475569' },
  modalItemTextSelected: { color: '#2563eb', fontWeight: '600' },
  modalInputHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    marginTop: 12
  },
  modalInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    color: '#1e293b',
    marginBottom: 12,
    marginRight: 16
  },
});

export default CreateDispatchScreen;
