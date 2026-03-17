import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useContext} from 'react';
import {Card, TextInput} from 'react-native-paper';
import {Formik} from 'formik';
import {useToast} from 'react-native-toast-notifications';
import {AuthContext} from '../../context/AuthContext';
import * as yup from 'yup';

const validationSchema = yup.object().shape({
  username: yup.string().required('Username is required'),
  password: yup.string().required('Password is required'),
});

const LoginForm = ({selectedUser}: {selectedUser: string}) => {
  const toast = useToast();
  const {logIn} = useContext(AuthContext);

  const handleSubmit = async (values: {username: string; password: string}) => {
    try {
      await logIn({username: values.username, password: values.password});
      toast.show('Login Success', {type: 'success'});
    } catch (error: any) {
      toast.show(error, {type: 'warning'});
    }
  };
  return (
    <View style={styles.container}>
      <View style={styles.innerDiv}>
        <Card style={styles.card}>
          <Text style={styles.titleText}>Login to Account</Text>
          <Text style={styles.subTitleText}>
            Please enter your username and password to continue
          </Text>
          <Formik
            initialValues={{username: selectedUser || '', password: ''}}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}>
            {({
              handleChange,
              handleBlur,
              handleSubmit,
              values,
              errors,
              touched,
            }) => (
              <>
                <Text style={styles.labelText}>Username:</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Username"
                  onChangeText={handleChange('username')}
                  onBlur={handleBlur('username')}
                  value={values.username}
                />
                {errors.username && touched.username && (
                  <Text style={styles.errorText}>{errors.username}</Text>
                )}
                <Text style={styles.labelText}>Password:</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  onChangeText={handleChange('password')}
                  onBlur={handleBlur('password')}
                  value={values.password}
                  secureTextEntry
                />
                {errors.password && touched.password && (
                  <Text style={styles.errorText}>{errors.password}</Text>
                )}
                <TouchableOpacity onPress={handleSubmit} style={styles.button}>
                  <Text style={styles.buttonText}>Login</Text>
                </TouchableOpacity>
              </>
            )}
          </Formik>
        </Card>
      </View>
    </View>
  );
};

export default LoginForm;

const styles = StyleSheet.create({
  container: {
    borderBlockColor: 'black',
    height: '100%',
    backgroundColor: '#FFFFFF80',
  },
  innerDiv: {
    height: 600,
    marginVertical: 'auto',
  },
  card: {
    marginHorizontal: 'auto',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 50,
    paddingRight: 50,
    paddingTop: 100,
    paddingBottom: 100,
    margin: 'auto',
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
  },
  titleText: {
    fontSize: 32,
    color: 'black',
    fontWeight: '700',
    textShadowColor: 'black',
    textShadowOffset: {width: 10, height: 10},
    fontFamily: 'NunitoSans-Regular',
    textAlign: 'center',
  },
  subTitleText: {
    fontSize: 18,
    marginTop: 5,
    marginBottom: 30,
    color: '#202224AA',
  },
  labelText: {
    fontSize: 20,
    marginBottom: 10,
    color: '#202224',
  },
  input: {
    maxHeight: 56,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 5,
    marginBottom: 20,
  },
  button: {
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    backgroundColor: '#E83030',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  errorText: {
    color: 'red',
    marginBottom: 5,
  },
});
