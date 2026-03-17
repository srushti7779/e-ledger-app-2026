import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import UserTypeInfoForm from '../../components/Auth/UserTypeForm';

const UserType = () => {
  return (
    <View style={styles.container}>
      <UserTypeInfoForm />
    </View>
  );
};

export default UserType;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
});
