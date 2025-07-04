import React from 'react';
import { InputField, Button, ModalContainer } from '..';
import { TAccountUser } from '~/types/user.types';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { RemoveUser } from '~/assets/svgs';
import { COLORS } from '~/constants';

type TProps = {
  visible: boolean;
  isAddUserModal: boolean;
  onClose?: () => void;
  fieldErrors: TAccountUser | null;
  handleChange: (name: string, value: string) => void;
  handleUser: () => void;
  handleOpenConfirmationModal: () => void;
  userDetail: Partial<TAccountUser>;
  isDisabledDelete?: boolean;
};

const UserModal = ({
  visible,
  onClose,
  fieldErrors,
  handleChange,
  handleUser,
  userDetail,
  isAddUserModal,
  handleOpenConfirmationModal,
  isDisabledDelete,
}: TProps) => {
  return (
    <ModalContainer
      visible={visible}
      onClose={onClose}
      title={isAddUserModal ? 'Add User' : 'Edit User'}>
      <InputField
        placeholder="Name"
        value={userDetail.name}
        onChange={e => handleChange('name', e)}
        errorMessage={fieldErrors?.name}
      />
      <InputField
        placeholder="Email"
        value={userDetail.email}
        onChange={e => handleChange('email', e)}
        errorMessage={fieldErrors?.email}
      />
      <InputField
        placeholder="Phone"
        value={userDetail.phone}
        onChange={e => handleChange('phone', e)}
        errorMessage={fieldErrors?.phone}
        keyboardType="number-pad"
      />
      <InputField
        placeholder="Role"
        value={userDetail.role}
        onChange={e => handleChange('role', e)}
        errorMessage={fieldErrors?.role}
      />

      <InputField
        placeholder={isAddUserModal ? 'Password' : 'Write password to change'}
        isPassword
        value={userDetail.password}
        onChange={e => handleChange('password', e)}
        errorMessage={fieldErrors?.password}
      />

      {isAddUserModal ? null : (
        <TouchableOpacity
          onPress={handleOpenConfirmationModal}
          style={styles.removeUserIcon}>
          <RemoveUser
            color={isDisabledDelete ? COLORS.disabledRed : COLORS.red}
          />
        </TouchableOpacity>
      )}

      <Button text={isAddUserModal ? 'Next' : 'Submit'} onPress={handleUser} />
    </ModalContainer>
  );
};

export default UserModal;

const styles = StyleSheet.create({
  removeUserIcon: {
    position: 'absolute',
    top: -80,
    left: 0,
  },
});
