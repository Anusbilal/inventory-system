import React from 'react';
import {
  View,
  StyleSheet,
  ActivityIndicator,
  Modal,
  Dimensions,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { COLORS } from '~/constants';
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
          <View style={styles.modalView}>
            <ActivityIndicator size="large" color={COLORS.blue} />
          </View>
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
  },
  modalView: {
    margin: 20,
    borderRadius: 20,
    backgroundColor: 'white',
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});

export default Loading;
