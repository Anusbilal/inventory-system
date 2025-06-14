import React from 'react';
import { InputField, Button, ModalContainer } from '..';
import { ChevronDown } from '~/assets/svgs';
import { TProduct } from '~/types/product.types';

type TProps = {
  visible: boolean;
  onClose?: () => void;
  fieldErrors: TProduct | null;
  handleChange: (name: string, value: string) => void;
  handleProduct: () => void;
  handleOpenSelectStatusModal: () => void;
  productDetail: Partial<TProduct>;
  title?: string;
};

const ProductModal = ({
  visible,
  onClose,
  fieldErrors,
  handleChange,
  handleProduct,
  productDetail,
  handleOpenSelectStatusModal,
  title = 'Add Product',
}: TProps) => {
  return (
    <ModalContainer visible={visible} onClose={onClose} title={title}>
      <InputField
        placeholder="Product SKU"
        value={productDetail.productSku}
        onChange={e => handleChange('productSku', e)}
        errorMessage={fieldErrors?.productSku}
      />

      <InputField
        placeholder="Select Status"
        value={productDetail.status}
        onChange={e => handleChange('status', e)}
        errorMessage={fieldErrors?.status}
        isRightIcon={ChevronDown}
        editable={false}
        onPressRightIcon={handleOpenSelectStatusModal}
      />

      <Button text="Submit" onPress={handleProduct} />
    </ModalContainer>
  );
};

export default ProductModal;
