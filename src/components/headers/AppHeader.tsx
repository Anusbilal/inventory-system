import React from 'react';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, TYPOGRAPHY } from '~/constants';
import { ChevronLeft, HumBurgerIcon } from '~/assets/svgs';

type NavigationProps = DrawerNavigationProp<Record<string, undefined>>;

type TProps = {
  title?: string;
  isBackButton?: boolean;
};

const AppHeader = ({ title, isBackButton = true }: TProps) => {
  const navigation = useNavigation<NavigationProps>();
  return (
    <View style={styles.header}>
      <View style={styles.container}>
        {isBackButton && (
          <TouchableOpacity
            style={styles.icon}
            onPress={() => navigation.goBack()}>
            <ChevronLeft color={COLORS.black} width={24} height={24} />
          </TouchableOpacity>
        )}

        <Text style={styles.heading}>{title || 'Home'}</Text>
      </View>

      <TouchableOpacity
        activeOpacity={0.5}
        hitSlop={20}
        onPress={() => navigation.toggleDrawer()}>
        <HumBurgerIcon width={24} height={24} />
      </TouchableOpacity>
    </View>
  );
};

export default AppHeader;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingTop: 22,
    paddingHorizontal: 20,
  },
  heading: {
    color: COLORS.black,
    ...TYPOGRAPHY.heading2,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  icon: {
    marginBottom: 4,
  },
});
