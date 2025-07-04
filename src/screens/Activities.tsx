import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import {
  ActivityCard,
  ActivityFilterModal,
  AppFooter,
  ContainerHeader,
} from '~/components';
import { FilterIcon } from '~/assets/svgs';
import { useActivity } from '~/hook';
import DatePicker from 'react-native-date-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, TYPOGRAPHY } from '~/constants';
import { ACCESS } from '~/constants/accessData';

const Activities = () => {
  const {
    toggleModal,
    modals,
    filterDate,
    setFilterDate,
    availableActivities,
    handlePageChange,
    handleApplyFilter,
    handleClearFilter,
    hasAccess,
  } = useActivity();
  const inset = useSafeAreaInsets();

  return (
    <ContainerHeader
      title="Activites"
      nonScrollableContainerStyle={styles.nonScrollableContainerStyle}
      footer={
        <AppFooter
          isbutton
          onPressButton={() => toggleModal('filter', true)}
          buttonText="Filter"
          icon={FilterIcon}
          containerStyle={{
            bottom: 40 + inset.bottom,
          }}
          isDisabled={!hasAccess(ACCESS.VIEW_ACTIVITIES)}
        />
      }>
      <FlatList
        data={
          hasAccess(ACCESS.VIEW_ACTIVITIES)
            ? availableActivities?.activities
            : undefined
        }
        keyExtractor={(item, index) => item?.date_time + index}
        renderItem={({ item, index }) => <ActivityCard {...item} key={index} />}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>
              {hasAccess(ACCESS.VIEW_ACTIVITIES)
                ? 'No activities found'
                : 'No access granted.'}
            </Text>
          </View>
        }
        onScrollEndDrag={handlePageChange}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainerStyle}
      />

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

          if (filterDate?.endDate && date > filterDate.endDate) {
            Alert.alert('Invalid Date', 'Start date cannot be after end date.');
            return;
          }

          setFilterDate(prev => ({ ...prev, startDate: date }));
        }}
        onCancel={() => toggleModal('startDate', false)}
      />

      <DatePicker
        modal
        open={modals?.endDate}
        date={
          filterDate?.endDate instanceof Date ? filterDate.endDate : new Date()
        }
        onConfirm={date => {
          toggleModal('endDate', false);

          if (filterDate?.startDate && date < filterDate.startDate) {
            Alert.alert(
              'Invalid Date',
              'End date cannot be before start date.',
            );
            return;
          }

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
        handleApplyFilter={handleApplyFilter}
        handleOpenEndDate={() => toggleModal('endDate', true)}
        handleOpenStartDate={() => toggleModal('startDate', true)}
        handleClearFilter={handleClearFilter}
      />
    </ContainerHeader>
  );
};

export default Activities;

const styles = StyleSheet.create({
  nonScrollableContainerStyle: {
    flexGrow: 1,
    marginTop: 14,
  },
  contentContainerStyle: {
    paddingBottom: 200,
  },
  emptyState: {
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    ...TYPOGRAPHY.subheading1,
    color: COLORS.black,
  },
});
