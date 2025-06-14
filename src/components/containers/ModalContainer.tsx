import React from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  View,
  ViewStyle,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from 'react-native';
import { CrossIcon } from '~/assets/svgs';
import { COLORS, TYPOGRAPHY } from '~/constants';

type TProps = {
  visible: boolean;
  onClose?: () => void;
  title?: string;
  children?: React.ReactNode;
  containerStyle?: ViewStyle;
  contentContainerStyle?: ViewStyle;
};

const ModalContainer = ({
  visible,
  onClose,
  title = '',
  children,
  containerStyle,
  contentContainerStyle,
}: TProps) => {
  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onClose}>
      <View style={styles.modalWrapper}>
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={styles.backdrop} />
        </TouchableWithoutFeedback>

        <View style={[styles.container, containerStyle]}>
          <TouchableOpacity
            onPress={onClose}
            hitSlop={15}
            activeOpacity={0.5}
            style={styles.icon}>
            <CrossIcon width={24} height={24} />
          </TouchableOpacity>

          <Text style={styles.title}>{title}</Text>
          <View style={[contentContainerStyle, styles.content]}>
            {children}
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ModalContainer;

const styles = StyleSheet.create({
  modalWrapper: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.backdrop,
  },
  container: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingBottom: 30,
    paddingTop: 14,
  },
  title: {
    ...TYPOGRAPHY.heading4,
    textAlign: 'center',
    marginBottom: 30,
    color: COLORS.black,
  },
  content: {
    gap: 20,
  },
  icon: {
    alignSelf: 'flex-end',
  },
});
