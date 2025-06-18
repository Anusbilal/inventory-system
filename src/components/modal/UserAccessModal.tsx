import React, { useEffect, useState } from 'react';
import { Button, ModalContainer, CheckBoxButton } from '..';
import { TAccountUser } from '~/types/user.types';
import { StyleSheet, View } from 'react-native';
import { TYPOGRAPHY } from '~/constants';
import { PERMISSION_DATA } from '~/constants/accessData';

type TProps = {
  visible: boolean;
  onClose?: () => void;
  handlePermissions: (handlePermissions: string[]) => void;
  userDetail: Partial<TAccountUser>;
};

const UserAccessModal = ({
  visible,
  onClose,
  handlePermissions,
  userDetail,
}: TProps) => {
  const [selectedChildren, setSelectedChildren] = useState<string[]>([]);
  const toggleChild = (key: string) => {
    setSelectedChildren(prev =>
      prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key],
    );
  };

  useEffect(() => {
    if (userDetail.access) {
      setSelectedChildren(userDetail.access || []);
    }
  }, [userDetail.access]);

  return (
    <ModalContainer
      visible={visible}
      onClose={() => {
        onClose?.();
        setSelectedChildren([]);
      }}
      title="Add Access">
      {PERMISSION_DATA.map(parent => (
        <View key={parent.key} style={styles.container}>
          <CheckBoxButton
            text={parent.title}
            isActive={parent.children.every(child =>
              selectedChildren.includes(child.key),
            )}
            onPress={() => {
              const allSelected = parent.children.every(child =>
                selectedChildren.includes(child.key),
              );
              if (allSelected) {
                setSelectedChildren(prev =>
                  prev.filter(
                    k => !parent.children.some(child => child.key === k),
                  ),
                );
              } else {
                setSelectedChildren(prev => [
                  ...prev,
                  ...parent.children
                    .filter(child => !prev.includes(child.key))
                    .map(child => child.key),
                ]);
              }
            }}
            textStyle={styles.parentText}
          />

          <View style={styles.childWrapper}>
            {parent.children.map(child => (
              <CheckBoxButton
                key={child.key}
                text={child.title}
                isActive={selectedChildren.includes(child.key)}
                onPress={() => toggleChild(child.key)}
              />
            ))}
          </View>
        </View>
      ))}

      <Button
        text="Submit"
        onPress={() => {
          handlePermissions(selectedChildren);
          setSelectedChildren([]);
        }}
      />
    </ModalContainer>
  );
};

export default UserAccessModal;

const styles = StyleSheet.create({
  parentText: {
    ...TYPOGRAPHY.heading5,
  },
  childWrapper: {
    flexDirection: 'row',
    rowGap: 20,
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  container: {
    gap: 20,
  },
});
