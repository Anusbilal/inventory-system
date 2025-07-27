import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { ContainerHeader } from '~/components';
import { COLORS, TYPOGRAPHY } from '~/constants';

type TProps = {};

const Account = ({}: TProps) => {
  return (
    <ContainerHeader
      title="Account"
      nonScrollableContainerStyle={styles.nonScrollableContainerStyle}>
      <View style={styles.container}>
        <Text>DEVELOPMENT IS IN PROGRESS...</Text>
      </View>
    </ContainerHeader>
  );
};

export default Account;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
  },
  nonScrollableContainerStyle: {
    flexGrow: 1,
    marginTop: 14,
    paddingHorizontal: 0,
  },

  text: {
    ...TYPOGRAPHY.subheading1,
    color: COLORS.black,
  },
});
