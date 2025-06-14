import React from 'react';
import { InputField, Button, ModalContainer } from '..';
import { TStore } from '~/types/store.types';

type TProps = {
  visible: boolean;
  onClose?: () => void;
  fieldErrors: TStore | null;
  handleChange: (name: string, value: string) => void;
  handleStore: () => void;
  storeDetail: Partial<TStore>;
  title?: string;
};

const StoreModal = ({
  visible,
  onClose,
  fieldErrors,
  handleChange,
  handleStore,
  storeDetail,
  title = 'Add Store',
}: TProps) => {
  return (
    <ModalContainer visible={visible} onClose={onClose} title={title}>
      <InputField
        placeholder="Store SKU"
        value={storeDetail.storeName}
        onChange={e => handleChange('storeName', e)}
        errorMessage={fieldErrors?.storeName}
      />

      <Button text="Submit" onPress={handleStore} />
    </ModalContainer>
  );
};

export default StoreModal;
