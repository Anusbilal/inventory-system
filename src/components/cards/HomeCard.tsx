import { Dimensions, StyleSheet, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { COLORS, TYPOGRAPHY } from '~/constants';

type TProps = {
  title: string;
  qty: number;
  cardWidth?: number;
  onPress?: () => void;
};

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_GAP = 17;
const CARD_MIN_WIDTH = 100;

const HomeCard = ({ qty = 0, title = 'Products', onPress }: TProps) => {
  const numCardsInRow = Math.floor(
    (SCREEN_WIDTH + CARD_GAP) / (CARD_MIN_WIDTH + CARD_GAP),
  );

  const WIDTH = (SCREEN_WIDTH - CARD_GAP * (numCardsInRow + 1)) / numCardsInRow;

  return (
    <TouchableOpacity
      style={[styles.container, { width: WIDTH }]}
      onPress={onPress}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.qty}>{qty}</Text>
    </TouchableOpacity>
  );
};

export default HomeCard;

const styles = StyleSheet.create({
  container: {
    height: 100,
    borderRadius: 8,
    backgroundColor: COLORS.grey100,
    gap: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    ...TYPOGRAPHY.subheading1,
    color: COLORS.black,
    textTransform: 'capitalize',
  },
  qty: {
    ...TYPOGRAPHY.heading3,
    color: COLORS.black,
  },
});
