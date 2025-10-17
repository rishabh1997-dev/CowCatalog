import React, { useMemo, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import Scroller from '@components/Scroller';
import Styles from '@theme/Styles';
import { Cow, CowEvent } from '../types/Cow';
import {moderateScale} from 'react-native-size-matters';

interface CowDetailScreenProps {
  navigation: any;
  route: {
    params: {
      cow: Cow;
    };
  };
}

const CowDetailScreen: React.FC<CowDetailScreenProps> = ({ navigation, route }) => {
  const { cow } = route.params;
  const { events } = useSelector((state: RootState) => state.cows);

  const cowEvents = useMemo(() => {
    return events
      .filter(event => event.cowId === cow.id)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [events, cow.id]);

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

  const getEventIcon = useCallback((type: string) => {
    switch (type) {
      case 'Weight Check':
        return '⚖️';
      case 'Treatment':
        return '💊';
      case 'Pen Move':
        return '🚚';
      case 'Death':
        return '💀';
      case 'Birth':
        return '🐄';
      default:
        return '📝';
    }
  }, []);

  const calculateDailyWeightGain = useCallback(() => {
    const weightEvents = cowEvents.filter(event => event.type === 'Weight Check' && event.weight);
    if (weightEvents.length < 2) return null;

    const sortedEvents = weightEvents.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const latest = sortedEvents[sortedEvents.length - 1];
    const previous = sortedEvents[sortedEvents.length - 2];

    if (!latest.weight || !previous.weight) return null;

    const daysDiff = (new Date(latest.date).getTime() - new Date(previous.date).getTime()) / (1000 * 60 * 60 * 24);
    if (daysDiff === 0) return null;

    return ((latest.weight - previous.weight) / daysDiff).toFixed(2);
  }, [cowEvents]);

  const dailyWeightGain = useMemo(() => calculateDailyWeightGain(), [calculateDailyWeightGain]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Cow Details</Text>
        <View style={styles.placeholder} />
      </View>

      <Scroller style={styles.content}>
        <View style={styles.card}>
          <View style={styles.headerSection}>
            <View style={styles.tagContainer}>
              <Text style={styles.tagNumber}>{cow.earTag}</Text>
              <Text style={styles.sexIcon}>{getSexIcon(cow.sex)}</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(cow.status) }]}>
              <Text style={styles.statusText}>{cow.status}</Text>
            </View>
          </View>

          <View style={styles.infoSection}>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Sex:</Text>
              <Text style={styles.value}>{cow.sex}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Pen:</Text>
              <Text style={styles.value}>{cow.pen}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Added:</Text>
              <Text style={styles.value}>{cow.createdAt}</Text>
            </View>
            {cow.weight && (
              <View style={styles.infoRow}>
                <Text style={styles.label}>Current Weight:</Text>
                <Text style={styles.value}>{cow.weight} kg</Text>
              </View>
            )}
            {dailyWeightGain && (
              <View style={styles.infoRow}>
                <Text style={styles.label}>Daily Weight Gain:</Text>
                <Text style={[styles.value, Number(dailyWeightGain) > 0 ? styles.positiveGain : styles.negativeGain]}>
                  {Number(dailyWeightGain) > 0 ? '+' : ''}{dailyWeightGain} kg/day
                </Text>
              </View>
            )}
          </View>
        </View>

        <View style={styles.timelineSection}>
          <Text style={styles.sectionTitle}>Recent Events</Text>
          {cowEvents.length > 0 ? (
            <View style={styles.timeline}>
              {cowEvents.map((event, index) => (
                <View key={event.id} style={styles.timelineItem}>
                  <View style={styles.timelineIcon}>
                    <Text style={styles.timelineIconText}>{getEventIcon(event.type)}</Text>
                  </View>
                  <View style={styles.timelineContent}>
                    <View style={styles.timelineHeader}>
                      <Text style={styles.timelineType}>{event.type}</Text>
                      <Text style={styles.timelineDate}>{event.date}</Text>
                    </View>
                    <Text style={styles.timelineDescription}>{event.description}</Text>
                    {event.weight && (
                      <Text style={styles.timelineWeight}>Weight: {event.weight} kg</Text>
                    )}
                    {event.previousPen && event.newPen && (
                      <Text style={styles.timelineMove}>
                        Moved from {event.previousPen} to {event.newPen}
                      </Text>
                    )}
                  </View>
                </View>
              ))}
            </View>
          ) : (
            <View style={styles.emptyTimeline}>
              <Text style={styles.emptyTimelineText}>No events recorded yet</Text>
            </View>
          )}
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
    paddingVertical: 16,
    backgroundColor: Styles.colors.background.primary,
    borderBottomWidth: moderateScale(1),
    borderBottomColor: Styles.colors.border.light,
  },
  backButton: {
    paddingVertical: moderateScale(8),
  },
  backButtonText: {
    ...Styles.typography.fontMedium,
    ...Styles.typography.fontSizes.medium,
    color: Styles.colors.primary.blue,
  },
  title: {
    ...Styles.typography.fontBold,
    ...Styles.typography.fontSizes.heading_medium,
    color: Styles.colors.text.primary,
  },
  placeholder: {
    width: moderateScale(60),
  },
  content: {
    flex: 1,
  },
  card: {
    backgroundColor: Styles.colors.background.primary,
    margin: moderateScale(16),
    borderRadius: Styles.borderRadius.medium.borderRadius,
    padding: moderateScale(20),
    shadowColor: Styles.colors.black_scale.black_100,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: moderateScale(20),
  },
  tagContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tagNumber: {
    ...Styles.typography.fontBold,
    ...Styles.typography.fontSizes.heading_large,
    color: Styles.colors.text.primary,
    marginRight: moderateScale(12),
  },
  sexIcon: {
    ...Styles.typography.fontBold,
    ...Styles.typography.fontSizes.large,
    color: Styles.colors.primary.blue,
  },
  statusBadge: {
    paddingHorizontal: moderateScale(16),
    paddingVertical: moderateScale(6),
    borderRadius: Styles.borderRadius.largest.borderRadius,
  },
  statusText: {
    ...Styles.typography.fontMedium,
    ...Styles.typography.fontSizes.medium,
    color: Styles.colors.text.white,
  },
  infoSection: {
    gap: moderateScale(12),
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    ...Styles.typography.fontMedium,
    ...Styles.typography.fontSizes.medium,
    color: Styles.colors.text.secondary,
  },
  value: {
    ...Styles.typography.fontRegular,
    ...Styles.typography.fontSizes.medium,
    color: Styles.colors.text.primary,
  },
  positiveGain: {
    color: Styles.colors.status.success,
  },
  negativeGain: {
    color: Styles.colors.status.error,
  },
  timelineSection: {
    margin: moderateScale(16),
    marginTop: 0,
  },
  sectionTitle: {
    ...Styles.typography.fontSemiBold,
    ...Styles.typography.fontSizes.heading_small,
    color: Styles.colors.text.primary,
    marginBottom: moderateScale(16),
  },
  timeline: {
    backgroundColor: Styles.colors.background.primary,
    borderRadius: Styles.borderRadius.medium.borderRadius,
    padding: moderateScale(16),
    shadowColor: Styles.colors.black_scale.black_100,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: moderateScale(16),
  },
  timelineIcon: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    backgroundColor: Styles.colors.background.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: moderateScale(12),
  },
  timelineIconText: {
    fontSize: 18,
  },
  timelineContent: {
    flex: 1,
  },
  timelineHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: moderateScale(4),
  },
  timelineType: {
    ...Styles.typography.fontSemiBold,
    ...Styles.typography.fontSizes.medium,
    color: Styles.colors.text.primary,
  },
  timelineDate: {
    ...Styles.typography.fontRegular,
    ...Styles.typography.fontSizes.small,
    color: Styles.colors.text.tertiary,
  },
  timelineDescription: {
    ...Styles.typography.fontRegular,
    ...Styles.typography.fontSizes.small,
    color: Styles.colors.text.secondary,
    marginBottom: moderateScale(4),
  },
  timelineWeight: {
    ...Styles.typography.fontMedium,
    ...Styles.typography.fontSizes.small,
    color: Styles.colors.primary.blue,
  },
  timelineMove: {
    ...Styles.typography.fontMedium,
    ...Styles.typography.fontSizes.small,
    color: Styles.colors.status.warning,
  },
  emptyTimeline: {
    backgroundColor: Styles.colors.background.primary,
    borderRadius: Styles.borderRadius.medium.borderRadius,
    padding: moderateScale(32),
    alignItems: 'center',
    shadowColor: Styles.colors.black_scale.black_100,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  emptyTimelineText: {
    ...Styles.typography.fontRegular,
    ...Styles.typography.fontSizes.medium,
    color: Styles.colors.text.tertiary,
    textAlign: 'center',
  },
});

export default CowDetailScreen;
