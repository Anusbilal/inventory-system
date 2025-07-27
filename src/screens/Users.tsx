import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {
  AppFooter,
  ConfirmationModal,
  ContainerHeader,
  UserAccessModal,
  UserModal,
} from '~/components';
import Table from '~/components/table/Table';
import { USER_HEAD } from '~/constants/tableData';
import { useUser } from '~/hook';
import { COLORS, TYPOGRAPHY } from '~/constants';
import { EditIcon, UserSheildIcon } from '~/assets/svgs';
import { ACCESS } from '~/constants/accessData';

const Users = () => {
  const {
    setSearchUsers,
    searchUsers,
    toggleModal,
    modals,
    userDetail,
    fieldErrors,
    handleChange,
    handleUser,
    setUserDetail,
    handlePermissions,
    handleRemoveUser,
    availableUsers,
    fetchNextPage,
    hasNextPage,
    handleResetFields,
    hasAccess,
  } = useUser();

  return (
    <ContainerHeader
      title="Users"
      nonScrollableContainerStyle={styles.nonScrollableContainerStyle}
      footer={
        <AppFooter
          placeholder="Search users by name"
          onChange={e => setSearchUsers(e)}
          value={searchUsers}
          isbutton
          onPressButton={() => toggleModal('addUser', true)}
          buttonText="User"
          isDisabled={!hasAccess(ACCESS.CREATE_USER)}
        />
      }>
      <Table headers={USER_HEAD}>
        <FlatList
          data={hasAccess(ACCESS.VIEW_USERS) ? availableUsers : undefined}
          keyExtractor={item => item?._id}
          renderItem={({ item, index }) => (
            <View style={styles.row} key={index}>
              <Text style={[styles.cell, styles.firstCell]}>
                {item.name || 'N/A'}
              </Text>
              <Text style={[styles.cell, styles.secondCell]}>
                {item.phone || 'N/A'}
              </Text>
              <Text style={[styles.cell]}>{item.role || 'N/A'}</Text>

              <View style={styles.iconContainer}>
                <TouchableOpacity
                  onPress={() => {
                    setUserDetail(item);
                    toggleModal('editUser', true);
                  }}
                  disabled={!hasAccess(ACCESS.UPDATE_USER)}>
                  <EditIcon
                    width={24}
                    height={24}
                    color={
                      hasAccess(ACCESS.UPDATE_USER)
                        ? COLORS.grey
                        : COLORS.disabledGrey
                    }
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    setUserDetail(item);
                    toggleModal('userAccessModal', true);
                  }}
                  disabled={!hasAccess(ACCESS.UPDATE_USER)}>
                  <UserSheildIcon
                    width={24}
                    height={24}
                    color={
                      hasAccess(ACCESS.UPDATE_USER)
                        ? COLORS.grey
                        : COLORS.disabledGrey
                    }
                  />
                </TouchableOpacity>
              </View>
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>
                {hasAccess(ACCESS.VIEW_USERS)
                  ? 'No users found'
                  : 'No access granted.'}
              </Text>
            </View>
          }
          onEndReached={() => {
            if (hasNextPage) fetchNextPage();
          }}
          onEndReachedThreshold={0.2}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentContainerStyle}
        />
      </Table>

      <UserAccessModal
        handlePermissions={handlePermissions}
        userDetail={userDetail}
        visible={modals?.userAccessModal}
        onClose={() => {
          toggleModal('userAccessModal', false);
          if (!modals?.addUser) {
            handleResetFields();
          }
        }}
      />

      <ConfirmationModal
        isVisible={modals.confirmationModal}
        onClose={() => {
          toggleModal('confirmationModal', false);
        }}
        onPressYes={handleRemoveUser}
        des={`Are you sure that you want to remove ${userDetail?.name}?`}
        heading={`Remove ${userDetail?.name}`}
      />

      <UserModal
        fieldErrors={fieldErrors}
        handleChange={handleChange}
        handleUser={handleUser}
        userDetail={userDetail}
        visible={modals?.addUser || modals?.editUser}
        onClose={() => {
          toggleModal('addUser', false);
          toggleModal('editUser', false);
          handleResetFields();
        }}
        isAddUserModal={modals?.addUser}
        handleOpenConfirmationModal={() =>
          toggleModal('confirmationModal', true)
        }
        isDisabledDelete={!hasAccess(ACCESS.DELETE_USER)}
      />
    </ContainerHeader>
  );
};

export default Users;

const styles = StyleSheet.create({
  contentContainerStyle: {
    paddingBottom: 200,
  },
  nonScrollableContainerStyle: {
    flexGrow: 1,
    marginTop: 14,
    paddingHorizontal: 0,
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 7,
    paddingHorizontal: 20,
    minHeight: 36,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderColor: COLORS.grey200,
    gap: 18,
  },
  cell: {
    flex: 1,
    ...TYPOGRAPHY.subheading1,
    textAlign: 'left',
    color: COLORS.black,
    textAlignVertical: 'center',
    includeFontPadding: false,
    justifyContent: 'center',
    alignItems: 'center',
  },
  firstCell: {
    flex: 1.5,
  },
  secondCell: {
    flex: 2,
  },
  textCenter: {
    textAlign: 'center',
  },
  emptyState: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderColor: COLORS.grey200,
  },
  emptyText: {
    ...TYPOGRAPHY.subheading1,
    color: COLORS.black,
  },
});
