import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
} from '@react-navigation/drawer';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, IMAGES, TYPOGRAPHY } from '~/constants';
import useLogout from '~/hook/auth/useLogout';

export default function CustomDrawer({
  navigation,
  ...props
}: DrawerContentComponentProps) {
  const { logoutShow } = useLogout();

  return (
    <DrawerContentScrollView
      contentContainerStyle={styles.scrollContainer}
      {...props}>
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.imageContainer}
          activeOpacity={1}
          onPress={() => {
            navigation.closeDrawer();
            navigation.navigate('Stack', {
              screen: 'Home',
            });
          }}>
          <Image source={IMAGES.logo} width={80} height={80} />
          <Text style={styles.heading}>Wide Inventory</Text>
        </TouchableOpacity>

        <View style={styles.bottomContainer}>
          <TouchableOpacity
            style={styles.drawerItem}
            onPress={() => {
              navigation.closeDrawer();
              navigation.navigate('Account');
            }}>
            <Text style={styles.drawerItemText}>Account</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.drawerItem, styles.border]}
            onPress={() => {
              navigation.closeDrawer();
              logoutShow();
            }}>
            <Text style={styles.drawerItemText}>Logout</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.drawerItem}>
            <Text style={styles.drawerItemText}>Version 1.0</Text>
          </TouchableOpacity>
        </View>
      </View>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    paddingTop: 0,
    paddingBottom: 0,
    paddingStart: 0,
    paddingEnd: 0,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    justifyContent: 'space-between', // this pushes top and bottom apart
    alignItems: 'center',
    paddingTop: 60,
  },
  imageContainer: {
    gap: 14,
    alignItems: 'center',
  },
  heading: {
    ...TYPOGRAPHY.heading4,
    color: COLORS.black,
  },
  bottomContainer: {
    alignItems: 'flex-start',

    width: '100%',
  },
  drawerItem: {
    paddingHorizontal: 12,
    height: 41,
    justifyContent: 'center',
  },
  drawerItemText: {
    ...TYPOGRAPHY.subheading1,
    color: COLORS.black,
  },
  border: {
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5,
    borderColor: COLORS.grey200,
    width: '100%',
  },
});
