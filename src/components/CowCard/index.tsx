import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import Styles from '@theme/Styles';
import { Cow } from '../../types/Cow';

interface CowCardProps {
  cow: Cow;
  onPress: () => void;
  style?: ViewStyle;
}

const CowCard: React.FC<CowCardProps> = ({ cow, onPress, style }) => {
  const getStatusColor = useCallback((status: string) => {
    switch (status) {
      case 'Active':
        return Styles.colors.status.active;
      case 'In Treatment':
        return Styles.colors.status.inTreatment;
      case 'Deceased':
        return Styles.colors.status.deceased;
      default:
        return Styles.colors.grey_scale.grey_500;
    }
  }, []);

  const getSexIcon = useCallback((sex: string) => {
    return sex === 'Male' ? '♂' : '♀';
  }, []);

  return (
    <TouchableOpacity style={[styles.card, style]} onPress={onPress}>
      <View style={styles.header}>
        <View style={styles.tagContainer}>
          <Text style={styles.tagNumber}>{cow.earTag}</Text>
          <Text style={styles.sexIcon}>{getSexIcon(cow.sex)}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(cow.status) }]}>
          <Text style={styles.statusText}>{cow.status}</Text>
        </View>
      </View>
      
      <View style={styles.content}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Sex:</Text>
          <Text style={styles.value}>{cow.sex}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.label}>Pen:</Text>
          <Text style={styles.value}>{cow.pen}</Text>
        </View>
        
        {cow.weight && (
          <View style={styles.infoRow}>
            <Text style={styles.label}>Weight:</Text>
            <Text style={styles.value}>{cow.weight} kg</Text>
          </View>
        )}
        
        <View style={styles.infoRow}>
          <Text style={styles.label}>Last Event:</Text>
          <Text style={styles.value}>{cow.lastEventDate}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Styles.colors.background.primary,
    borderRadius: Styles.borderRadius.medium.borderRadius,
    padding: 16,
    marginBottom: 12,
    shadowColor: Styles.colors.black_scale.black_100,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  tagContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tagNumber: {
    ...Styles.typography.fontSemiBold,
    ...Styles.typography.fontSizes.large,
    color: Styles.colors.text.primary,
    marginRight: 8,
  },
  sexIcon: {
    ...Styles.typography.fontBold,
    ...Styles.typography.fontSizes.medium,
    color: Styles.colors.primary.blue,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: Styles.borderRadius.largest.borderRadius,
  },
  statusText: {
    ...Styles.typography.fontMedium,
    ...Styles.typography.fontSizes.small,
    color: Styles.colors.text.white,
  },
  content: {
    gap: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    ...Styles.typography.fontMedium,
    ...Styles.typography.fontSizes.small,
    color: Styles.colors.text.secondary,
  },
  value: {
    ...Styles.typography.fontRegular,
    ...Styles.typography.fontSizes.small,
    color: Styles.colors.text.primary,
  },
});

export default CowCard;
