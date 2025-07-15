import React from 'react';
import { InputField, Button, ModalContainer } from '..';
import { ChevronDown } from '~/assets/svgs';
import { TActivityFilters } from '~/types/activity.types';
import { StyleSheet } from 'react-native';
import { COLORS } from '~/constants';
import { formatToCustomDate } from '~/utils/format-date';

type TProps = {
  visible: boolean;
  onClose?: () => void;
  handleApplyFilter: () => void;
  activityFilterDetail?: Partial<TActivityFilters>;
  handleOpenStartDate: () => void;
  handleOpenEndDate: () => void;
  handleClearFilter: () => void;
  handleOpenSelectProductModal: () => void;
  handleOpenSelectStoreModal: () => void;
};

const ActivityFilterModal = ({
  visible,
  onClose,
  handleApplyFilter,
  activityFilterDetail,
  handleOpenEndDate,
  handleOpenStartDate,
  handleClearFilter,
  handleOpenSelectProductModal,
  handleOpenSelectStoreModal,
}: TProps) => {
  return (
    <ModalContainer
      visible={visible}
      onClose={onClose}
      title="Filter Activities">
      <InputField
        placeholder="Start Date"
        value={formatToCustomDate(activityFilterDetail?.startDate!) || ''}
        isRightIcon={ChevronDown}
        editable={false}
        onPressRightIcon={handleOpenStartDate}
      />
      <InputField
        placeholder="End Date"
        value={formatToCustomDate(activityFilterDetail?.endDate!) || ''}
        isRightIcon={ChevronDown}
        editable={false}
        onPressRightIcon={handleOpenEndDate}
      />

      <InputField
        placeholder="Product"
        value={activityFilterDetail?.product_id?.sku}
        isRightIcon={ChevronDown}
        editable={false}
        onPressRightIcon={handleOpenSelectProductModal}
      />
      <InputField
        placeholder="Store"
        value={activityFilterDetail?.store?.name}
        isRightIcon={ChevronDown}
        editable={false}
        onPressRightIcon={handleOpenSelectStoreModal}
      />

      <Button text="Apply" onPress={handleApplyFilter} />
      <Button
        text="Clear"
        onPress={handleClearFilter}
        buttonTextstyle={styles.buttonTextstyle}
        buttonContainerstyle={styles.buttonContainerstyle}
      />
    </ModalContainer>
  );
};

export default ActivityFilterModal;

const styles = StyleSheet.create({
  buttonContainerstyle: {
    backgroundColor: COLORS.grey100,
  },
  buttonTextstyle: {
    color: COLORS.grey,
  },
});
