import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

type TProps = {};

const Account = ({}: TProps) => {
  return (
    <View style={styles.container}>
      <Text>Account</Text>
    </View>
  );
};

export default Account;

const styles = StyleSheet.create({
  container: {},
});
