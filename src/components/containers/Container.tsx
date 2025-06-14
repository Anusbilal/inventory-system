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

type TProps = {
  children: React.ReactNode;
  scrollable?: boolean;
  scrollableContainerStyle?: StyleProp<ViewStyle>;
  nonScrollableContainerStyle?: StyleProp<ViewStyle>;
};

const Container = ({
  children,
  scrollable,
  scrollableContainerStyle,
  nonScrollableContainerStyle,
}: TProps) => {
  return scrollable ? (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={[styles.container, scrollableContainerStyle]}>
        {children}
      </View>
    </ScrollView>
  ) : (
    <SafeAreaView style={[styles.container, nonScrollableContainerStyle]}>
      {children}
    </SafeAreaView>
  );
};

export default Container;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    padding: 20,
    flex: 1,
  },
});
