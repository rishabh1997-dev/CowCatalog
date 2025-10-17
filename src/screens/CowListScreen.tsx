import React, { useMemo, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@redux/store';
import { setFilters } from '@redux/cowSlice';
import CowCard from '@components/CowCard';
import FilterComponent from '@components/FilterComponent';
import Button from '@components/Button';
import Scroller from '@components/Scroller';
import Styles from '@theme/Styles';
import { Cow } from '../types/Cow';
import {moderateScale} from 'react-native-size-matters';

interface CowListScreenProps {
  navigation: any;
}

const CowListScreen: React.FC<CowListScreenProps> = ({ navigation }) => {
  const dispatch = useDispatch();
  const { cows, filters } = useSelector((state: RootState) => state.cows);

  const filteredCows = useMemo(() => {
    return cows.filter((cow: Cow) => {
      const matchesSearch = cow.earTag.toLowerCase().includes(filters.searchQuery.toLowerCase());
      const matchesStatus = !filters.statusFilter || cow.status === filters.statusFilter;
      const matchesPen = !filters.penFilter || cow.pen === filters.penFilter;
      
      return matchesSearch && matchesStatus && matchesPen;
    });
  }, [cows, filters]);

  const availablePens = useMemo(() => {
    const pens = [...new Set(cows.map(cow => cow.pen))];
    return pens.sort();
  }, [cows]);

  const handleCowPress = useCallback((cow: Cow) => {
    navigation.navigate('CowDetail', { cow });
  }, [navigation]);

  const handleAddCow = useCallback(() => {
    navigation.navigate('AddCow');
  }, [navigation]);

  const handleFiltersChange = useCallback((newFilters: Partial<typeof filters>) => {
    dispatch(setFilters(newFilters));
  }, [dispatch, filters]);

  const renderCowItem = useCallback(({ item }: { item: Cow }) => (
    <CowCard cow={item} onPress={() => handleCowPress(item)} />
  ), [handleCowPress]);

  const renderEmptyState = useCallback(() => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyTitle}>No cows found</Text>
      <Text style={styles.emptySubtitle}>
        {filters.searchQuery || filters.statusFilter || filters.penFilter
          ? 'Try adjusting your filters'
          : 'Add your first cow to get started'
        }
      </Text>
      {!filters.searchQuery && !filters.statusFilter && !filters.penFilter && (
        <Button
          title="Add Cow"
          onPress={handleAddCow}
          style={styles.addButton}
        />
      )}
    </View>
  ), [filters, handleAddCow]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Cow Catalog</Text>
        <TouchableOpacity onPress={handleAddCow} style={styles.addButtonContainer}>
          <Text style={styles.addButtonText}>+ Add Cow</Text>
        </TouchableOpacity>
      </View>
      <FilterComponent
          filters={filters}
          onFiltersChange={handleFiltersChange}
          availablePens={availablePens}
        />

      <Scroller style={styles.scrollContainer}>
      

        <View style={styles.content}>
          <FlatList
            data={filteredCows}
            renderItem={renderCowItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={renderEmptyState}
            scrollEnabled={false}
          />
        </View>
      </Scroller>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Styles.colors.appBackgroundColor,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: moderateScale(16),
    paddingVertical: moderateScale(16),
    backgroundColor: Styles.colors.background.primary,
    borderBottomWidth: moderateScale(1),
    borderBottomColor: Styles.colors.border.light,
  },
  title: {
    ...Styles.typography.fontBold,
    ...Styles.typography.fontSizes.heading_large,
    color: Styles.colors.text.primary,
  },
  addButtonContainer: {
    backgroundColor: Styles.colors.primary.blue,
    paddingHorizontal: moderateScale(16),
    paddingVertical: moderateScale(8),
    borderRadius: Styles.borderRadius.medium.borderRadius,
  },
  addButtonText: {
    ...Styles.typography.fontMedium,
    ...Styles.typography.fontSizes.medium,
    color: Styles.colors.text.white,
  },
  scrollContainer: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  listContainer: {
    padding: moderateScale(16),
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: moderateScale(32),
  },
  emptyTitle: {
    ...Styles.typography.fontSemiBold,
    ...Styles.typography.fontSizes.heading_medium,
    color: Styles.colors.text.secondary,
    marginBottom: moderateScale(8),
    textAlign: 'center',
  },
  emptySubtitle: {
    ...Styles.typography.fontRegular,
    ...Styles.typography.fontSizes.medium,
    color: Styles.colors.text.tertiary,
    textAlign: 'center',
    marginBottom: moderateScale(24),
  },
  addButton: {
    minWidth: moderateScale(120),
  },
});

export default CowListScreen;
