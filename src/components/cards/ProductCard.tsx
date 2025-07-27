import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { InputField } from '..';
import { ChevronDown, TrashIcon } from '~/assets/svgs';
import { TInventoryProduct } from '~/types/manageInventory.types';
import { COLORS } from '~/constants';

const SWIPE_THRESHOLD = -100;
const MAX_SWIPE_DISTANCE = -64;

type TProps = {
  fieldErrors?: TInventoryProduct | null;
  manageInventoryDetail?: Partial<TInventoryProduct>;
  handleOpenSelectProductModal: () => void;
  onDelete: () => void;
  handleChange: (name: string, value: string) => void;
  index: number;
};

const ProductCard = ({
  manageInventoryDetail,
  fieldErrors,
  handleOpenSelectProductModal,
  onDelete,
  handleChange,
}: TProps) => {
  const { width: screenWidth } = useWindowDimensions();
  const swipeOffset = useSharedValue(0);
  const translateX = useSharedValue(0);
  const opacity = useSharedValue(1);
  const isOpen = useSharedValue(false);

  const panGesture = Gesture.Pan()
    .onUpdate(e => {
      if (isOpen.value) {
        swipeOffset.value = Math.max(
          MAX_SWIPE_DISTANCE,
          Math.min(0, swipeOffset.value + e.translationX),
        );
      } else if (e.translationX < 0) {
        swipeOffset.value = e.translationX;
      }
    })
    .onEnd(() => {
      if (swipeOffset.value < SWIPE_THRESHOLD) {
        swipeOffset.value = withSpring(MAX_SWIPE_DISTANCE);
        isOpen.value = true;
      } else {
        swipeOffset.value = withSpring(0);
        isOpen.value = false;
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    width: screenWidth + swipeOffset.value - 40,
    overflow: 'hidden',
  }));

  const animatedParent = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
    opacity: opacity.value,
  }));

  const handleDelete = () => {
    translateX.value = withSpring(-screenWidth, {
      stiffness: 300,
      damping: 20,
    });
    opacity.value = withSpring(0, { damping: 15 });
    isOpen.value = false;
    setTimeout(onDelete, 300);
  };

  const isCostActive = Boolean(
    manageInventoryDetail?.quantity &&
      Number(manageInventoryDetail?.quantity) >= 0,
  );

  return (
    <Animated.View style={[styles.swipeWrapper, animatedParent]}>
      <View style={styles.deleteBackground}>
        <TouchableOpacity onPress={handleDelete}>
          <TrashIcon />
        </TouchableOpacity>
      </View>

      <GestureDetector gesture={panGesture}>
        <Animated.View style={[styles.container, animatedStyle]}>
          <InputField
            placeholder="Select Product"
            isRightIcon={ChevronDown}
            editable={false}
            onChange={e => handleChange('sku', e)}
            onPressRightIcon={handleOpenSelectProductModal}
            value={manageInventoryDetail?.product_id?.sku || ''}
            errorMessage={
              typeof fieldErrors?.product_id === 'string'
                ? fieldErrors?.product_id
                : ''
            }
          />

          <View style={styles.innerContainer}>
            <InputField
              placeholder="Cost"
              keyboardType="number-pad"
              parentContainerStyle={styles.inputContainer}
              value={manageInventoryDetail?.cost || ''}
              errorMessage={fieldErrors?.cost || ''}
              onChange={e => handleChange('cost', e)}
              editable={isCostActive}
              containerStyle={!isCostActive && styles.disabledInput}
            />
            <InputField
              placeholder="Quantity"
              keyboardType="number-pad"
              parentContainerStyle={styles.inputContainer}
              value={manageInventoryDetail?.quantity || ''}
              errorMessage={fieldErrors?.quantity || ''}
              onChange={e => handleChange('quantity', e)}
            />
          </View>
        </Animated.View>
      </GestureDetector>
    </Animated.View>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  swipeWrapper: {
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
  },
  container: {
    minHeight: 124,
    borderWidth: 1,
    borderColor: COLORS.grey200,
    backgroundColor: COLORS.grey100,
    paddingHorizontal: 12,
    paddingVertical: 20,
    borderRadius: 4,
    gap: 12,
  },
  innerContainer: {
    gap: 20,
    flexDirection: 'row',
  },
  inputContainer: {
    flex: 1,
  },
  deleteBackground: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: '100%',
    backgroundColor: COLORS.red10,
    justifyContent: 'center',
    alignItems: 'flex-end',
    borderRadius: 4,
    paddingHorizontal: 20,
  },
  disabledInput: {
    opacity: 0.5,
  },
});
