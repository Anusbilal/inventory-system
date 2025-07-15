import React from 'react';
import {
  ScrollView,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { COLORS } from '~/constants';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppHeader from '../headers/AppHeader';

type TProps = {
  children: React.ReactNode;
  scrollable?: boolean;
  scrollableContainerStyle?: StyleProp<ViewStyle>;
  nonScrollableContainerStyle?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  backgroundColor?: string;
  footer?: React.ReactNode;
  title?: string;
  header?: boolean;
  isBackButton?: boolean;
};

const ContainerHeader = ({
  children,
  scrollable,
  scrollableContainerStyle,
  nonScrollableContainerStyle,
  contentContainerStyle,
  backgroundColor,
  footer,
  title,
  header = true,
  isBackButton = true,
}: TProps) => {
  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: backgroundColor || COLORS.white },
      ]}>
      {!header ? null : <AppHeader title={title} isBackButton={isBackButton} />}

      {scrollable ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={[styles.wrapper, scrollableContainerStyle]}
          contentContainerStyle={contentContainerStyle}>
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.wrapper, nonScrollableContainerStyle]}>
          {children}
        </View>
      )}

      {!footer ? null : footer}
    </SafeAreaView>
  );
};

export default ContainerHeader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  wrapper: {
    paddingHorizontal: 20,
  },
});
