import React, { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ride } from '../types/rides';

const statusColors: Record<Ride['status'], string> = {
  completed: '#2F8F4E',
  scheduled: '#256BA2',
  canceled: '#C23A2B',
  pending: '#D38700',
};

const ITEM_HEIGHT = 96; // approximate fixed height for getItemLayout

const StatusChip = ({
  value,
  active,
  onPress,
}: {
  value: 'all' | Ride['status'];
  active: boolean;
  onPress: (v: 'all' | Ride['status']) => void;
}) => (
  <Pressable
    onPress={() => onPress(value)}
    style={[styles.filterChip, active && styles.filterChipActive]}
  >
    <Text style={styles.filterChipText}>{value}</Text>
  </Pressable>
);

const RideList = () => {
  const [statusFilter, setStatusFilter] = useState<'all' | Ride['status']>(
    'all',
  );

  const getItemLayout = useCallback(
    (_data: ArrayLike<Ride> | null | undefined, index: number) => ({
      length: ITEM_HEIGHT,
      offset: ITEM_HEIGHT * index,
      index,
    }),
    [],
  );

  const renderItem = useCallback(({ item }: { item: Ride }) => {
    return (
      <View style={styles.card}>
        <View
          style={[
            styles.statusStripe,
            { backgroundColor: statusColors[item.status] },
          ]}
        />
        <View style={styles.cardContent}>
          <Text style={styles.facility} numberOfLines={1}>
            {item.pickup.facilityName} → {item.dropOff.facilityName}
          </Text>
          <Text style={styles.address} numberOfLines={2}>
            {item.pickup.address} → {item.dropOff.address}
          </Text>
          <Text style={styles.meta}>
            Appt: {new Date(item.appointmentTime).toLocaleString()} | Status:{' '}
            {item.status}
          </Text>
        </View>
      </View>
    );
  }, []);

  return <View style={styles.container}></View>;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  searchRow: { marginBottom: 8 },
  sectionLabel: { fontSize: 12, fontWeight: '600', marginBottom: 4 },
  searchInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  searchInput: {
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#ccc',
    marginRight: 8,
    minWidth: 180,
  },
  clearBtn: {
    backgroundColor: '#C23A2B',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
    marginRight: 8,
  },
  clearBtnText: { color: '#fff', fontSize: 11 },
  clearBtnReset: {
    backgroundColor: '#555',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
    marginRight: 8,
  },
  countsRow: { flexDirection: 'row', flexWrap: 'wrap' },
  countBadge: {
    backgroundColor: '#256BA2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 6,
    marginBottom: 6,
  },
  countBadgeText: { color: '#fff', fontSize: 11 },
  filtersRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  summaryCard: {
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },
  summaryLabel: { fontSize: 10, color: '#555' },
  summaryValue: { fontSize: 14, fontWeight: '600' },
  activeFiltersRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  activeFiltersText: { fontSize: 11, color: '#333' },
  filterChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#e0e0e0',
    borderRadius: 16,
    marginRight: 6,
    marginBottom: 6,
  },
  filterChipActive: {
    backgroundColor: '#256BA2',
  },
  filterChipText: {
    fontSize: 12,
    textTransform: 'uppercase',
    color: '#000',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginBottom: 10,
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    height: ITEM_HEIGHT,
  },
  statusStripe: {
    width: 8,
  },
  cardContent: {
    flex: 1,
    padding: 12,
  },
  facility: {
    fontWeight: '600',
    marginBottom: 4,
  },
  address: {
    fontSize: 12,
    color: '#555',
    marginBottom: 6,
  },
  meta: {
    fontSize: 11,
    color: '#333',
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 40,
  },
  emptyText: {
    color: '#666',
    fontSize: 14,
  },
  bannerLoading: {
    padding: 8,
    backgroundColor: '#256BA2',
    borderRadius: 6,
    marginBottom: 8,
  },
  bannerLoadingText: { color: '#fff' },
  bannerError: {
    padding: 8,
    backgroundColor: '#C23A2B',
    borderRadius: 6,
    marginBottom: 8,
  },
  bannerErrorText: { color: '#fff' },
  bannerButtonLight: {
    marginTop: 6,
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  bannerErrorButtonText: { color: '#C23A2B', fontWeight: '600' },
  bannerFresh: {
    padding: 8,
    backgroundColor: '#2F8F4E',
    borderRadius: 6,
    marginBottom: 8,
  },
  bannerFreshText: { color: '#fff' },
  bannerFreshButtonText: { color: '#2F8F4E', fontWeight: '600' },
  bannerStale: {
    padding: 8,
    backgroundColor: '#256BA2',
    borderRadius: 6,
    marginBottom: 8,
  },
  bannerStaleText: { color: '#fff' },
  bannerStaleButtonText: { color: '#256BA2', fontWeight: '600' },
});

export default RideList;
