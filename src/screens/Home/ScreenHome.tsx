import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Modal,
  Pressable,
  FlatList,
} from 'react-native';
import { useServer } from '@stores/server';
import { useUser } from '@stores/user';
import { IconApp } from '@components';
import { Storage } from '@api/ApiType';
import { Permission } from '@services/Permission';
import { navigate } from '@navigation/rootNavigation';
import { services } from './services';
import { Container, } from '@components';
import { COLORS } from '@assets/colors';
import { init } from '@api/init';
import { onChangeLocal } from './onChangeLocal';

const DashboardScreen = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const { storages, storage } = useServer();
  const { user, fullName } = useUser();
  const nextService = services.filter(e => Permission.isService(e.permission));

  const handleSelect = (item: Storage) => {
    onChangeLocal(item)
    setIsModalVisible(false);
  };
  function getGreeting() {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 12) {
      return "Chào buổi sáng 👋";
    } else if (hour >= 12 && hour < 18) {
      return "Chào buổi chiều ☀️";
    } else {
      return "Chào buổi tối 🌙";
    }
  }

  return (
    <Container visible={false} >
      <View style={styles.headerBackground}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <Text style={styles.welcomeText}>{getGreeting()}</Text>
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={styles.userName}>{fullName}</Text>
          </View>
          <View style={styles.headerIcons}>
            <TouchableOpacity onPress={() => init()} style={styles.iconCircle}>
              <IconApp name="cloud-download-outline" size={24} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigate('ScreenNotification')}
              style={styles.iconCircle}
            >
              <IconApp name="notifications-outline" size={24} color="#fff" />
              <View style={styles.notificationDot} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View      >
        {/* --- SELECTOR CARD (Floating effect) --- */}
        <TouchableOpacity
          style={styles.selectorCard}
          onPress={() => setIsModalVisible(true)}
          activeOpacity={0.9}
        >
          <View style={styles.selectorLeft}>
            <View style={styles.dataIconContainer}>
              <IconApp name="menu-outline" size={18} color="#2563eb" />
            </View>
            <Text style={styles.selectorLabel}>Dữ liệu</Text>
          </View>
          <View style={styles.selectorRight}>
            <Text style={styles.storageName} numberOfLines={1}>
              {storage?.name || 'Chọn đơn vị'}
            </Text>
            <IconApp name="chevron-down" size={18} color="#94a3b8" />
          </View>
        </TouchableOpacity>

        {/* --- WORK SECTION --- */}
        <View style={styles.workSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Công việc của tôi</Text>
            {/* <TouchableOpacity>
              <Text style={styles.seeAllText}>Xem tất cả</Text>
            </TouchableOpacity> */}
          </View>

          <View style={styles.gridContainer}>
            {nextService.map(item => (
              <TouchableOpacity
                onPress={item.onPress}
                key={item.id}
                style={styles.menuItem}
              >
                <View style={[styles.iconCircleLarge, { backgroundColor: item.bgColor }]}>
                  <IconApp
                    type={item.iconProps.type as any}
                    name={item.iconProps.name}
                    size={item.iconProps.size}
                    color={item.iconProps.color}
                  />
                </View>
                <Text style={styles.menuLabel} numberOfLines={2}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      {/* --- BOTTOM SHEET MODAL --- */}
      <Modal visible={isModalVisible} transparent={true} animationType="fade">
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setIsModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View style={styles.modalKnob} />
              <Text style={styles.modalTitle}>Chọn đơn vị dữ liệu</Text>
            </View>
            <FlatList
              data={storages}
              keyExtractor={(item, index) => `index`}
              contentContainerStyle={{ paddingBottom: 20 }}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.optionItem,
                    storage?.id === item.id && styles.selectedOptionItem
                  ]}
                  onPress={() => handleSelect(item)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      storage?.id === item.id && styles.selectedOptionText,
                    ]}
                  >
                    {item.name}
                  </Text>
                  {storage?.id === item.id && (
                    <IconApp name="checkmark-circle" size={22} color="#2563eb" />
                  )}
                </TouchableOpacity>
              )}
            />
          </View>
        </Pressable>
      </Modal>
    </Container>
  );
};

const styles = StyleSheet.create({
  headerLeft: {
    flex: 1,
    paddingRight: 110, // chừa chỗ cho icon
  },
  headerBackground: {
    backgroundColor: COLORS.primary,
    height: 100,
    paddingTop: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,

  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcomeText: {
    color: '#bfdbfe',
    fontSize: 14,
    fontWeight: '500',
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 2,
    flexShrink: 1,
  },
  headerIcons: {
    position: 'absolute',
    right: 20,
    top: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  notificationDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 9,
    height: 9,
    backgroundColor: '#ef4444',
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#2563eb',
  },

  // Scroll Content
  scrollContainer: {
    paddingHorizontal: 16,
    paddingTop: 140, // Để chừa chỗ cho header tuyệt đối
    paddingBottom: 30,
  },

  // Selector Card
  selectorCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 18,
    height: 64,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 8,
    overflow: 'hidden',
    borderBottomWidth: 1,
    borderColor: '#eee',
    margin: 16

  },
  selectorLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: '#f1f5f9',
    height: '100%',
    width: '35%',
  },
  dataIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  selectorLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
  },
  selectorRight: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  storageName: {
    fontSize: 15,
    color: '#1e293b',
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },

  // Work Section
  workSection: {
    borderRadius: 24,
    paddingHorizontal: 16,

  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  seeAllText: {
    color: '#2563eb',
    fontSize: 13,
    fontWeight: '600',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  menuItem: {
    alignItems: 'center',
    width: '25%',
    marginBottom: 20,
  },
  iconCircleLarge: {
    width: 58,
    height: 58,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  menuLabel: {
    fontSize: 12,
    color: '#475569',
    textAlign: 'center',
    fontWeight: '600',
    paddingHorizontal: 2,
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    minHeight: '50%',
  },
  modalHeader: {
    padding: 16,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  modalKnob: {
    width: 45,
    height: 5,
    backgroundColor: '#e2e8f0',
    borderRadius: 10,
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  optionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 18,
    marginHorizontal: 16,
    marginVertical: 4,
    borderRadius: 12,
  },
  selectedOptionItem: {
    backgroundColor: '#eff6ff',
  },
  optionText: {
    fontSize: 16,
    color: '#475569',
  },
  selectedOptionText: {
    color: '#2563eb',
    fontWeight: 'bold',
  },
});

export default DashboardScreen;