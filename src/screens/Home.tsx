import { StyleSheet, View } from 'react-native';
import React from 'react';
import { ContainerHeader, HomeCard, IconButton } from '~/components';
import { PlusIcon } from '~/assets/svgs';
import { useHome } from '~/hook';
import { HOME_DATA, titleToKeyMap } from '~/constants/dummyData';
import { THomeNavigationType } from '~/types/screen.types';

import { ACCESS } from '~/constants/accessData';

const Home = () => {
  const { navigation, analytics, hasAccess } = useHome();

  return (
    <ContainerHeader
      header
      title="Home"
      isBackButton={false}
      nonScrollableContainerStyle={styles.nonScrollableContainerStyle}>
      <View style={styles.grid}>
        {HOME_DATA.map((item, index) => (
          <HomeCard
            qty={analytics?.[titleToKeyMap[item.title]] || 0}
            title={item?.title}
            key={index}
            onPress={() =>
              navigation.navigate(item?.navigateTo as keyof THomeNavigationType)
            }
          />
        ))}
      </View>

      <IconButton
        icon={PlusIcon}
        iconProps={{ width: 20, height: 20 }}
        onPress={() => navigation.navigate('ManageInventory')}
        text="Manage Inventory"
        isDisabled={!hasAccess(ACCESS.CREATE_INVENTORY)}
      />

      {/* <ManageInventoryModal
        visible={modals.manageInventory}
        onClose={() => {
          toggleModal('manageInventory', false);
          setFieldErrors(null);
          setManageInventoryDetail({
            product_id: { _id: '' },
            store: { _id: '' },
            quantity: '',
          });
        }}
        fieldErrors={fieldErrors}
        handleChange={handleChange}
        handleManageInventory={handleManageInventory}
        manageInventoryDetail={manageInventoryDetail}
        handleOpenSelectProductModal={() => toggleModal('selectProduct', true)}
        handleOpenSelectStoreModal={() => toggleModal('selectStore', true)}
      /> */}
    </ContainerHeader>
  );
};

export default Home;

const styles = StyleSheet.create({
  nonScrollableContainerStyle: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 17,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 40,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 17,
  },
});
