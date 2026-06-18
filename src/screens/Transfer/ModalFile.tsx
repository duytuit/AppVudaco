import React, { useState, useRef, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  ScrollView,
  FlatList,
  View,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  Modal,
} from 'react-native';
import moment from 'moment';
import { Block, Touch } from 'ui-rn';
import { IconApp, InputApp } from '@components';
import { Container } from '@components';
import { useFetchArray } from '@lib/useFetchArray';
import { api } from '@api/index';
import { Search } from 'lucide-react-native';
import { IFile } from '@api/ApiType';
import { debounce } from 'underscore';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const TABS = ['Chưa xử lý', 'Tất cả'];

const ItemFile = ({ item, onPress, isSelected }: any) => {
  return (
    <TouchableOpacity
      style={[styles.card, isSelected && styles.cardSelected]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Header: Mã số & Chi tiết */}
      <View style={styles.headerRow}>
        <Text style={styles.txtCode}>{item?.file_number}</Text>
        <Text style={styles.txtDetail}>Chi tiết</Text>
      </View>

      <View style={styles.bodyRow}>
        {/* Cột trái: Định danh */}
        <View style={styles.colLeft}>
          <View style={styles.infoLine}>
            <View style={styles.iconBox}>
              <IconApp size={16} name="person-outline" color="#94a3b8" />
            </View>
            <Text style={styles.txtInfo} numberOfLines={1}>{item?.abbreviation || '-'}</Text>
          </View>
          <View style={styles.infoLine}>
            <View style={styles.iconBox}>
              <IconApp size={16} name="document-outline" color="#94a3b8" />
            </View>
            <Text style={styles.txtInfo} numberOfLines={1}>{item?.declaration || '-'}</Text>
          </View>
        </View>

        {/* Cột phải: Thông số hàng hóa */}
        <View style={styles.colRight}>
          <View style={styles.infoLine}>
            <View style={styles.iconBox}>
              <IconApp size={16} name="layers-outline" color="#94a3b8" />
            </View>
            <Text style={styles.txtInfo} numberOfLines={2}>
              {item?.container_code ? `${item.container_code}\n` : ''}
              {item?.quantity || '0 kiện'}
            </Text>
          </View>
        </View>

        {/* Cột ngày tháng: Căn tuyệt đối để luôn thẳng hàng */}
        <View style={styles.dateBox}>
          <Text style={styles.txtDate}>
            {item.accounting_date ? moment(item.accounting_date).format('DD/MM/YYYY') : '--/--/----'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const ScreenTransferFile = React.forwardRef(({ onSelectFile }: { onSelectFile?: (item: IFile) => void }, ref) => {
  const [activeTab, setActiveTab] = useState(0);
  const scrollRef = useRef<ScrollView>(null);
  const {
    data: dataAll,
    onLoadMore: onLoadMoreAll,
    isLoading: isLoadingAll,
    onRefresh: onRefreshAll,
    isLoadingMore: isLoadingMoreAll,
    updateParams: updateParamsAll
  } = useFetchArray<IFile>(api.listFile2, { type: 1, limit: 300 }, {})
  const {
    data: dataProcess,
    onLoadMore: onLoadMoreProcess,
    isLoading: isLoadingProcess,
    onRefresh: onRefreshProcess,
    isLoadingMore: isLoadingMoreProcess,
    updateParams: updateParamsProcess
  } = useFetchArray<IFile>(api.listFile2, { type: 0, }, {})
  const [searchText, setSearchText] = useState('');
  const handleTabPress = (index: number) => {
    setActiveTab(index);
    onChangeText('');
    scrollRef.current?.scrollTo({ x: index * SCREEN_WIDTH, animated: true });
  };


  const filteredProcess = useMemo(() => {
    if (!searchText) return dataProcess;
    return dataProcess?.filter(item =>
      (item.file_number || '').toLowerCase().includes(searchText.toLowerCase()) ||
      (item.abbreviation || '').toLowerCase().includes(searchText.toLowerCase()) ||
      (item.declaration || '').toLowerCase().includes(searchText.toLowerCase())
    );
  }, [dataProcess, searchText]);

  const filteredAll = useMemo(() => {
    if (!searchText) return dataAll;
    return dataAll?.filter(item =>
      (item.file_number || '').toLowerCase().includes(searchText.toLowerCase()) ||
      (item.abbreviation || '').toLowerCase().includes(searchText.toLowerCase()) ||
      (item.declaration || '').toLowerCase().includes(searchText.toLowerCase())
    );
  }, [dataAll, searchText]);

  const debounceSearchAll = useMemo(() =>
    debounce((text: string) => {
      updateParamsAll({ KeySearch: text, page: 1 });
      onRefreshAll();
    }, 400),
    []
  );
  const debounceSearchProcess = useMemo(() =>
    debounce((text: string) => {
      updateParamsProcess({ KeySearch: text, page: 1 });
      onRefreshProcess();
    }, 400),
    []
  );
  const onChangeText = (text: string) => {
    setSearchText(text);
    if (activeTab === 0) debounceSearchProcess(text);
    else debounceSearchAll(text);
  }


  const renderHeader = () => {
    return (
      <View style={styles.modalInputHeader}>
        <InputApp
          style={styles.modalInput}
          placeholder={"Tìm kiếm"}
          value={searchText}
          onChangeText={onChangeText}
        />
      </View>
    )
  }
  const onPressFile = (item: IFile) => {
    onSelectFile && onSelectFile(item)
  }
  const [visible, setVisible] = useState(false);
  React.useImperativeHandle(ref, () => ({
    show: () => setVisible(true),
    hide: () => setVisible(false),
  }));
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      statusBarTranslucent={true}

    >
      <Container
        rightIcon='close'
        rightPress={() => setVisible(false)}
        title={'Chọn file đính kèm'}
      >
        <Block flex white>
          {/* Top Tab Navigation Style */}
          <View style={styles.tabHeader}>
            {TABS.map((tab, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleTabPress(index)}
                style={styles.tabBtn}
              >
                <Text style={[styles.tabLabel, activeTab === index && styles.tabLabelActive]}>
                  {tab}
                </Text>
                {activeTab === index && <View style={styles.indicator} />}
              </TouchableOpacity>
            ))}
          </View>
          {renderHeader()}
          <ScrollView
            ref={scrollRef}
            horizontal
            pagingEnabled
            onMomentumScrollEnd={(e) => setActiveTab(Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH))}
            showsHorizontalScrollIndicator={false}
          >
            <View style={{ width: SCREEN_WIDTH }}>
              <FlatList
                data={dataProcess}
                onRefresh={onRefreshProcess}
                refreshing={isLoadingProcess}
                onEndReached={onLoadMoreProcess}
                onEndReachedThreshold={0.5}
                keyExtractor={(_, index) => index.toString()}
                contentContainerStyle={styles.listPadding}
                renderItem={({ item }) => <ItemFile item={item} onPress={() => onPressFile(item)} />}
                ListFooterComponent={() => <Block mid height-250>{isLoadingMoreProcess && <ActivityIndicator size={40} />}</Block>}
              />
            </View>
            <View style={{ width: SCREEN_WIDTH }}>
              <FlatList
                data={dataAll}
                onRefresh={onRefreshAll}
                refreshing={isLoadingAll}
                onEndReached={onLoadMoreAll}
                onEndReachedThreshold={0.5}
                keyExtractor={(_, index) => index.toString()}
                contentContainerStyle={styles.listPadding}
                renderItem={({ item }) => <ItemFile item={item} onPress={() => onPressFile(item)} />}
                ListFooterComponent={() => <Block mid height-250>{isLoadingMoreAll && <ActivityIndicator size={40} />}</Block>}
              />
            </View>
          </ScrollView>
        </Block>
      </Container>
    </Modal>
  );
});

const styles = StyleSheet.create({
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
  },
  // Tab Bar
  tabHeader: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
    position: 'relative',
  },
  tabLabel: {
    fontSize: 15,
    color: '#64748b',
    fontWeight: '500',
  },
  tabLabelActive: {
    color: '#3b82f6', // Thay bằng COLORS.primary
    fontWeight: '700',
  },
  indicator: {
    position: 'absolute',
    bottom: 0,
    width: '60%',
    height: 3,
    backgroundColor: '#3b82f6',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },

  // List & Card
  listPadding: {
    padding: 16,
    paddingBottom: 300
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    // Hiệu ứng đổ bóng nhẹ
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardSelected: {
    borderColor: '#3b82f6',
    backgroundColor: '#f0f7ff',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    paddingBottom: 8,
  },
  txtCode: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1e293b',
  },
  txtDetail: {
    fontSize: 11,
    color: '#94a3b8',
    fontStyle: 'italic',
  },
  bodyRow: {
    flexDirection: 'row',
    position: 'relative', // Để dateBox căn theo body
    minHeight: 50,
  },
  colLeft: {
    flex: 1.2,
    paddingRight: 8,
  },
  colRight: {
    flex: 1,
  },
  infoLine: {
    flexDirection: 'row',
    alignItems: 'flex-start', // Icon luôn ở đầu dòng text
    marginBottom: 8,
  },
  iconBox: {
    width: 24, // Cố định chiều rộng icon để text luôn thẳng hàng trục dọc
    alignItems: 'flex-start',
    paddingTop: 2,
  },
  txtInfo: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 18,
    flex: 1,
  },
  dateBox: {
    position: 'absolute',
    right: 0,
    bottom: 0,
  },
  txtDate: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: '500',
  },
});

export default ScreenTransferFile;