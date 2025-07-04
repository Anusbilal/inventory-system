import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { COLORS, TYPOGRAPHY } from '~/constants';
import { TGetActivities } from '~/types/activity.types';

type TProps = TGetActivities & {};

const ActivityCard = ({ date_time, activity }: TProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.contentText}>{activity}</Text>
      <Text style={styles.date}>{date_time}</Text>
    </View>
  );
};

export default ActivityCard;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    paddingVertical: 8,
    gap: 2,
    borderBottomWidth: 1,
    borderColor: COLORS.grey200,
  },
  contentText: {
    color: COLORS.black,
    ...TYPOGRAPHY.subheading1,
  },
  date: {
    ...TYPOGRAPHY.subheading2,
    color: COLORS.grey,
    textAlign: 'right',
  },
});
