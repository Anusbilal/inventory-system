import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { COLORS, TYPOGRAPHY } from '~/constants';
import IMAGES from '~/constants/images';

type TProps = {
  text?: string;
  subText?: string;
};

const AuthHeader = ({
  text = 'Hi 👋 Welcome Back!',
  subText = 'Please sign-in to your account to manage inventory',
}: TProps) => {
  return (
    <View style={styles.header}>
      <Image source={IMAGES.logo} width={80} height={80} />
      <View style={styles.textContainer}>
        <Text style={styles.heading}>{text}</Text>
        {subText && <Text style={styles.subText}>{subText}</Text>}
      </View>
    </View>
  );
};

export default AuthHeader;

const styles = StyleSheet.create({
  header: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  textContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  heading: {
    ...TYPOGRAPHY.heading,
    color: COLORS.black,
  },
  subText: {
    ...TYPOGRAPHY.subheading,
    color: COLORS.grey,
  },
});
