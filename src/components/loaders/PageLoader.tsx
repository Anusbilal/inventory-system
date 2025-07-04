import React from 'react';
import {
  View,
  StyleSheet,
  ActivityIndicator,
  Modal,
  Dimensions,
  Image,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { COLORS, IMAGES } from '~/constants';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const Loading = () => {
  const { data: loading } = useQuery({
    queryKey: ['pageLoading'],
    initialData: false,
    queryFn: () => false,
  });

  return loading ? (
    <SafeAreaView style={styles.container}>
      <Modal animationType="fade" transparent={true} visible={true}>
        <View style={styles.centeredView}>
          <View style={styles.transparent} />
          <Image source={IMAGES.logo} />

          <ActivityIndicator size="large" color={COLORS.blue} />
        </View>
      </Modal>
    </SafeAreaView>
  ) : null;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'absolute',
    top: 0,
    height,
    width,
  },
  transparent: {
    width,
    height,
    backgroundColor: COLORS.backdrop,
    position: 'absolute',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
});

export default Loading;
