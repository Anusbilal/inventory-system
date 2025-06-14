import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AuthHeader, InputField, Button, Container } from '~/components';
import { useSignIn } from '~/hook';
import { Email, Lock } from '~/assets/svgs';
import { COLORS, TYPOGRAPHY } from '~/constants';

const SignIn = () => {
  const { signInDetail, handleChange, fieldErrors, handleSignIn } = useSignIn();

  return (
    <Container nonScrollableContainerStyle={styles.container}>
      <AuthHeader />

      <View style={styles.innerContainer}>
        <InputField
          icon={Email}
          placeholder="Enter your email"
          value={signInDetail.email}
          onChange={e => handleChange('email', e)}
          errorMessage={fieldErrors?.email}
          height={44}
          containerStyle={styles.inputContainer}
        />
        <InputField
          icon={Lock}
          placeholder="Enter your password"
          isPassword
          value={signInDetail.password}
          onChange={e => handleChange('password', e)}
          errorMessage={fieldErrors?.password}
          height={44}
          containerStyle={styles.inputContainer}
        />

        <Button
          text="Sign In"
          onPress={handleSignIn}
          buttonTextstyle={styles.buttonTextstyle}
          buttonContainerstyle={styles.buttonContainerStyle}
        />
      </View>
    </Container>
  );
};

export default SignIn;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 30,
    marginTop: 50,
    width: '100%',
  },
  inputContainer: {
    paddingHorizontal: 20,
  },
  buttonTextstyle: {
    ...TYPOGRAPHY.heading1,
    color: COLORS.white,
  },
  buttonContainerStyle: {
    height: 44,
  },
});
