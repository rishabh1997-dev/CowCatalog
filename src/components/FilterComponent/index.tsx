import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { ScrollView } from 'react-native';
import Styles from '@theme/Styles';
import { CowFilters } from '../../types/Cow';

interface FilterComponentProps {
  filters: CowFilters;
  onFiltersChange: (filters: Partial<CowFilters>) => void;
  availablePens: string[];
}

const FilterComponent: React.FC<FilterComponentProps> = ({
  filters,
  onFiltersChange,
  availablePens,
}) => {
  const [showFilters, setShowFilters] = useState(false);

  const statusOptions = useMemo(() => ['Active', 'In Treatment', 'Deceased'], []);

  const handleSearchChange = useCallback((text: string) => {
    onFiltersChange({ searchQuery: text });
  }, [onFiltersChange]);

  const handleStatusFilter = useCallback((status: string | null) => {
    onFiltersChange({ statusFilter: status });
  }, [onFiltersChange]);

  const handlePenFilter = useCallback((pen: string | null) => {
    onFiltersChange({ penFilter: pen });
  }, [onFiltersChange]);

  const clearAllFilters = useCallback(() => {
    onFiltersChange({
      searchQuery: '',
      statusFilter: null,
      penFilter: null,
    });
  }, [onFiltersChange]);

  const hasActiveFilters = useMemo(() => 
    filters.searchQuery || filters.statusFilter || filters.penFilter,
    [filters.searchQuery, filters.statusFilter, filters.penFilter]
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search by ear tag..."
          value={filters.searchQuery}
          onChangeText={handleSearchChange}
          placeholderTextColor={Styles.colors.grey_scale.grey_400}
        />
        <TouchableOpacity
          style={[styles.filterButton, hasActiveFilters && styles.filterButtonActive]}
          onPress={() => setShowFilters(!showFilters)}
        >
          <Text style={[styles.filterButtonText, hasActiveFilters && styles.filterButtonTextActive]}>
            Filters
          </Text>
        </TouchableOpacity>
      </View>

      {showFilters && (
        <View style={styles.filtersContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.filterRow}>
              <Text style={styles.filterLabel}>Status:</Text>
              <TouchableOpacity
                style={[
                  styles.filterChip,
                  !filters.statusFilter && styles.filterChipActive,
                ]}
                onPress={() => handleStatusFilter(null)}
              >
                <Text style={[
                  styles.filterChipText,
                  !filters.statusFilter && styles.filterChipTextActive,
                ]}>
                  All
                </Text>
              </TouchableOpacity>
              {statusOptions.map((status) => (
                <TouchableOpacity
                  key={status}
                  style={[
                    styles.filterChip,
                    filters.statusFilter === status && styles.filterChipActive,
                  ]}
                  onPress={() => handleStatusFilter(status)}
                >
                  <Text style={[
                    styles.filterChipText,
                    filters.statusFilter === status && styles.filterChipTextActive,
                  ]}>
                    {status}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.filterRow}>
              <Text style={styles.filterLabel}>Pen:</Text>
              <TouchableOpacity
                style={[
                  styles.filterChip,
                  !filters.penFilter && styles.filterChipActive,
                ]}
                onPress={() => handlePenFilter(null)}
              >
                <Text style={[
                  styles.filterChipText,
                  !filters.penFilter && styles.filterChipTextActive,
                ]}>
                  All
                </Text>
              </TouchableOpacity>
              {availablePens.map((pen) => (
                <TouchableOpacity
                  key={pen}
                  style={[
                    styles.filterChip,
                    filters.penFilter === pen && styles.filterChipActive,
                  ]}
                  onPress={() => handlePenFilter(pen)}
                >
                  <Text style={[
                    styles.filterChipText,
                    filters.penFilter === pen && styles.filterChipTextActive,
                  ]}>
                    {pen}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          {hasActiveFilters && (
            <TouchableOpacity style={styles.clearButton} onPress={clearAllFilters}>
              <Text style={styles.clearButtonText}>Clear All Filters</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Styles.colors.background.primary,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Styles.colors.border.light,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  searchInput: {
    flex: 1,
    ...Styles.typography.fontRegular,
    ...Styles.typography.fontSizes.medium,
    backgroundColor: Styles.colors.background.secondary,
    borderRadius: Styles.borderRadius.medium.borderRadius,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: Styles.colors.text.primary,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: Styles.borderRadius.medium.borderRadius,
    backgroundColor: Styles.colors.grey_scale.grey_200,
  },
  filterButtonActive: {
    backgroundColor: Styles.colors.primary.blue,
  },
  filterButtonText: {
    ...Styles.typography.fontMedium,
    ...Styles.typography.fontSizes.medium,
    color: Styles.colors.text.secondary,
  },
  filterButtonTextActive: {
    color: Styles.colors.text.white,
  },
  filtersContainer: {
    marginTop: 12,
    gap: 12,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  filterLabel: {
    ...Styles.typography.fontMedium,
    ...Styles.typography.fontSizes.small,
    color: Styles.colors.text.secondary,
    marginRight: 8,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Styles.borderRadius.largest.borderRadius,
    backgroundColor: Styles.colors.grey_scale.grey_200,
    borderWidth: 1,
    borderColor: Styles.colors.grey_scale.grey_300,
  },
  filterChipActive: {
    backgroundColor: Styles.colors.primary.blue,
    borderColor: Styles.colors.primary.blue,
  },
  filterChipText: {
    ...Styles.typography.fontMedium,
    ...Styles.typography.fontSizes.small,
    color: Styles.colors.text.secondary,
  },
  filterChipTextActive: {
    color: Styles.colors.text.white,
  },
  clearButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: Styles.borderRadius.medium.borderRadius,
    backgroundColor: Styles.colors.status.error,
  },
  clearButtonText: {
    ...Styles.typography.fontMedium,
    ...Styles.typography.fontSizes.small,
    color: Styles.colors.text.white,
  },
});

export default FilterComponent;
