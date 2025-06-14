import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { COLORS, TYPOGRAPHY } from '~/constants';
import { formatToCustomDate } from '~/utils/format-date';

type TProps = {
  content: string;
  date: string;
};

const ActivityCard = ({ date, content }: TProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.contentText}>{content}</Text>
      <Text style={styles.date}>{formatToCustomDate(date)}</Text>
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
