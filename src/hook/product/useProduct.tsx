import { useMemo, useState } from 'react';
import { PRODUCTS_DATA } from '~/constants/tableData';
import { TProduct } from '~/types/product.types';

const useProduct = () => {
  const [searchProducts, setSearchProducts] = useState('');
  const [productDetail, setProductDetail] = useState<Partial<TProduct>>({});
  const [fieldErrors, setFieldErrors] = useState<TProduct | null>(null);
  const [modals, setModals] = useState({
    addProduct: false,
    editProduct: false,
    selectStatus: false,
  });

  const toggleModal = (key: keyof typeof modals, value: boolean) => {
    setModals(prev => ({ ...prev, [key]: value }));
  };

  const handleChange = (name: string, value: string) => {
    setProductDetail(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleProduct = async () => {
    try {
      setFieldErrors(null);

      if (modals.addProduct) console.log({ productDetail });
      else if (modals.editProduct) console.log({ productDetail });
    } catch (validationErrors) {
      setFieldErrors(validationErrors as TProduct);
    }
  };

  const filteredData = useMemo(() => {
    return PRODUCTS_DATA?.filter(item =>
      item.name.toLowerCase().includes(searchProducts!.toLowerCase()),
    );
  }, [searchProducts]);

  return {
    setSearchProducts,
    searchProducts,
    filteredData,
    toggleModal,
    modals,
    productDetail,
    fieldErrors,
    handleChange,
    handleProduct,
  };
};
export default useProduct;
