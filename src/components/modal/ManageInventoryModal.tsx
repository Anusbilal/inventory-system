import React from 'react';
import { TManageInventory } from '~/types/manageInventory.types';
import { InputField, Button, ModalContainer } from '..';
import { ChevronDown } from '~/assets/svgs';

type TProps = {
  visible: boolean;
  onClose?: () => void;
  fieldErrors: TManageInventory | null;
  handleChange: (name: string, value: string) => void;
  handleManageInventory: () => void;
  handleOpenSelectProductModal: () => void;
  handleOpenSelectStoreModal: () => void;
  manageInventoryDetail: Partial<TManageInventory>;
};

const ManageInventoryModal = ({
  visible,
  onClose,
  fieldErrors,
  handleChange,
  handleManageInventory,
  manageInventoryDetail,
  handleOpenSelectProductModal,
  handleOpenSelectStoreModal,
}: TProps) => {
  return (
    <ModalContainer
      visible={visible}
      onClose={onClose}
      title="Manage Inventory">
      <InputField
        placeholder="Reason (optional)"
        value={manageInventoryDetail?.reason}
        onChange={e => handleChange('reason', e)}
        errorMessage={fieldErrors?.reason}
      />
      <InputField
        placeholder="Select Product"
        value={manageInventoryDetail?.product_id?.sku}
        onChange={e => handleChange('product_id', e)}
        errorMessage={
          typeof fieldErrors?.product_id === 'string'
            ? fieldErrors?.product_id
            : ''
        }
        isRightIcon={ChevronDown}
        editable={false}
        onPressRightIcon={handleOpenSelectProductModal}
      />
      <InputField
        placeholder="Select Store"
        value={manageInventoryDetail?.store?.name}
        onChange={e => handleChange('store', e)}
        errorMessage={
          typeof fieldErrors?.store === 'string' ? fieldErrors?.store : ''
        }
        isRightIcon={ChevronDown}
        editable={false}
        onPressRightIcon={handleOpenSelectStoreModal}
      />
      <InputField
        placeholder="Quantity"
        value={manageInventoryDetail?.quantity}
        onChange={e => handleChange('quantity', e)}
        errorMessage={fieldErrors?.quantity}
        keyboardType="number-pad"
      />

      <Button text="Submit" onPress={handleManageInventory} />
    </ModalContainer>
  );
};

export default ManageInventoryModal;
