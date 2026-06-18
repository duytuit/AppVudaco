import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CircleCheck, CircleAlert, Sun, Sunrise, Calendar } from 'lucide-react-native';
import dayjs from 'dayjs';
import { isArray } from 'underscore';

interface IRestDayItem {
  Date: string;
  IsPaidLeave: number; // 1: Có phép, 0: Không phép
  DurationLeave: number; // 1: Cả ngày, <1: Nửa ngày
}

interface RestDayProps {
  data: IRestDayItem[];
}

const RestDay = ({ data }: RestDayProps) => {
  if (!data || data.length === 0 || !isArray(data)) return null;
  return (
    <View style={styles.container}>
      {data.map((item, index) => {
        const isPaid = item.IsPaidLeave === 1;
        const isFullDay = item.DurationLeave === 1;
        const formattedDate = dayjs(item.Date).format('DD/MM/YYYY');

        return (
          <View key={index} style={styles.card}>
            {/* Cột ngày tháng */}
            <View style={styles.dateContainer}>
              {/* <Calendar size={14} color="#64748b" style={{ marginBottom: 2 }} /> */}
              <Text style={styles.dateText}>{formattedDate}</Text>
            </View>

            <View style={styles.content}>
              {/* Thuộc tính A: Phép */}
              <View style={styles.attribute}>
                <View style={[styles.iconWrapper, { backgroundColor: isPaid ? '#dcfce7' : '#fee2e2' }]}>
                  {isPaid ? (
                    <CircleCheck size={14} color="#16a34a" />
                  ) : (
                    <CircleAlert size={14} color="#dc2626" />
                  )}
                </View>
                <Text style={[styles.valueText, { color: isPaid ? '#16a34a' : '#dc2626' }]}>
                  {isPaid ? 'Có phép' : 'Không phép'}
                </Text>
              </View>

              <View style={styles.verticalDivider} />

              {/* Thuộc tính B: Thời gian */}
              <View style={styles.attribute}>
                <View style={[styles.iconWrapper, { backgroundColor: '#f1f5f9' }]}>
                  {isFullDay ? (
                    <Sun size={14} color="#475569" />
                  ) : (
                    <Sunrise size={14} color="#475569" />
                  )}
                </View>
                <Text style={styles.valueText}>
                  {isFullDay ? 'Cả ngày' : 'Nửa ngày'}
                </Text>
              </View>
            </View>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 8
  },
  card: {
    backgroundColor: '#fff',
    padding: 8,
    borderBottomWidth: 1,
    borderColor: '#e2e8f0',
    flexDirection: 'row',
    alignItems: 'center',
    // Đổ bóng nhẹ cho chuyên nghiệp
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  dateContainer: {
    paddingRight: 12,
    borderRightWidth: 1,
    borderRightColor: '#f1f5f9',
    alignItems: 'center',
    minWidth: 85,
  },
  dateText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1e293b',
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    paddingLeft: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRightWidth: 1,
    borderRightColor: '#f1f5f9',
  },
  attribute: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
    justifyContent: 'center',
  },
  iconWrapper: {
    padding: 4,
    borderRadius: 6,
  },
  valueText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  verticalDivider: {
    width: 1,
    height: 16,
    backgroundColor: '#f1f5f9',
  },
});

export default RestDay;