import {StyleSheet, View} from 'react-native';
import React, {useState} from 'react';
import AllUserList from '../components/Auth/AllUserList';
import LoginForm from '../components/Auth/LoginForm';

const Login = () => {
  const [selectedUser, setSelectedUser] = useState('');

  return (
    <View style={styles.container}>
      {selectedUser ? (
        <LoginForm selectedUser={selectedUser} />
      ) : (
        <AllUserList setSelectedUser={setSelectedUser} />
      )}
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    borderBlockColor: 'black',
    height: '100%',
    backgroundColor: '#FFFFFF80',
  },
});
