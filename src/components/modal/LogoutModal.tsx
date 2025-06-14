import { useQuery } from '@tanstack/react-query';
import React from 'react';
import {
  Dimensions,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, FONTS } from '~/constants';
import useAuth from '~/hook/auth/useAuth';
import useLogout from '~/hook/auth/useLogout';

const { width } = Dimensions.get('window');

const LogoutModal = () => {
  const { data: isVisible } = useQuery({
    queryKey: ['isLogout'],
    initialData: false,
    queryFn: () => false,
  });

  const { logoutHide } = useLogout();
  const { logout } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <Modal
        animationType="fade"
        transparent={true}
        visible={isVisible}
        onRequestClose={() => logoutHide()}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.heading}>Logout</Text>
            <Text style={styles.desc}>
              Are you sure that you want to logout?
            </Text>

            <View style={styles.row}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => logoutHide()}>
                <Text style={styles.noBtn}>No</Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  logoutHide();
                  logout();
                }}>
                <Text style={styles.yesBtn}>Yes</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default LogoutModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'absolute',
    top: 0,
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.backdrop,
  },
  modalView: {
    width: width - 40,
    backgroundColor: 'white',
    borderRadius: 4,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  heading: {
    fontSize: 14,
    fontFamily: FONTS.medium,
    fontWeight: '500',
    marginBottom: 12,
    color: COLORS.black,
    textAlign: 'center',
  },
  desc: {
    fontSize: 14,
    fontFamily: FONTS.normal,
    fontWeight: '400',
    marginBottom: 20,
    textAlign: 'center',
    color: COLORS.black,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 60,
  },
  noBtn: {
    color: COLORS.grey,
    fontSize: 14,
    fontFamily: FONTS.bold,
    fontWeight: '600',
  },
  yesBtn: {
    color: COLORS.error,
    fontSize: 14,
    fontFamily: FONTS.bold,
    fontWeight: '600',
  },
});
