import { StyleSheet } from 'react-native';
import React from 'react';
import {
  ActivityCard,
  ActivityFilterModal,
  AppFooter,
  ContainerHeader,
} from '~/components';
import { FilterIcon } from '~/assets/svgs';
import { ACTIVITY_DATA } from '~/constants/dummyData';
import { useActivity } from '~/hook';
import DatePicker from 'react-native-date-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Activities = () => {
  const { toggleModal, modals, filterDate, setFilterDate } = useActivity();
  const inset = useSafeAreaInsets();

  return (
    <ContainerHeader
      title="Activites"
      scrollable
      scrollableContainerStyle={styles.scrollableContainerStyle}
      contentContainerStyle={styles.contentContainerStyle}
      footer={
        <AppFooter
          isbutton
          onPressButton={() => toggleModal('filter', true)}
          buttonText="Filter"
          icon={FilterIcon}
          containerStyle={{
            bottom: 40 + inset.bottom,
          }}
        />
      }>
      {ACTIVITY_DATA.map((item, index) => {
        return <ActivityCard {...item} key={index} />;
      })}

      <DatePicker
        modal
        open={modals?.startDate}
        date={
          filterDate?.startDate instanceof Date
            ? filterDate.startDate
            : new Date()
        }
        onConfirm={date => {
          toggleModal('startDate', false);
          setFilterDate(prev => ({ ...prev, startDate: date }));
        }}
        onCancel={() => {
          toggleModal('startDate', false);
        }}
      />

      <DatePicker
        modal
        open={modals?.endDate}
        date={
          filterDate?.endDate instanceof Date ? filterDate.endDate : new Date()
        }
        onConfirm={date => {
          toggleModal('endDate', false);
          setFilterDate(prev => ({ ...prev, endDate: date }));
        }}
        onCancel={() => toggleModal('endDate', false)}
      />

      <ActivityFilterModal
        visible={modals?.filter}
        onClose={() => {
          toggleModal('filter', false);
        }}
        activityFilterDetail={filterDate}
        handleActivityFilter={() => toggleModal('filter', false)}
        handleOpenEndDate={() => toggleModal('endDate', true)}
        handleOpenStartDate={() => toggleModal('startDate', true)}
        handleClearFilter={() => {
          setFilterDate({
            endDate: undefined,
            startDate: undefined,
          });
        }}
      />
    </ContainerHeader>
  );
};

export default Activities;

const styles = StyleSheet.create({
  scrollableContainerStyle: {
    flexGrow: 1,
    marginTop: 14,
  },
  contentContainerStyle: {
    paddingBottom: 100,
  },
});
