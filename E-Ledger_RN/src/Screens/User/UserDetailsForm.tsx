import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import {Formik} from 'formik';
import {Card, TextInput} from 'react-native-paper';
import {moderateScale} from '../../styles/responsiveSize';
import CustomSelect from '../../components/Forms/CustomSelect';
import CustomMultiSelect from '../../components/Forms/CustomMultiSelect';
import {USER_PERMISSION_OPTIONS} from '../../Constants/Constants';
import {AddUserValidations} from './../../../src/components/Validators';
import {SettingContext} from '../../context/SettingsContext';
import {useNavigation, useRoute} from '@react-navigation/native';

const UserDetailsForm = ({isEdit = false}: {isEdit?: boolean}) => {
  const navigation = useNavigation();
  const router = useRoute();
  const {userId} = router.params;
  const {
    addUser,
    loading,
    userTypes,
    userTypeList,
    updateUser,
    getUserById,
    userData: userDataa,
  } = useContext(SettingContext);

  useEffect(() => {
    if (userId) {
      getUserById(userId);
    }
    userTypeList();
  }, []);

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Formik
          enableReinitialize
          initialValues={{
            name: userDataa?.name || '',
            username: userDataa?.user_name || '',
            userType: userDataa?.user_type || '',
            userPermission: userDataa?.user_permission || '',
            password: userDataa?.password || '',
            confirmPassword: userDataa?.password || '',
          }}
          validationSchema={AddUserValidations}
          onSubmit={values => {
            updateUser({...values, id: userDataa.id}, () => {
              navigation.navigate('Dashboard');
            });
          }}>
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            touched,
            setFieldValue,
          }) => (
            <>
              <View style={styles.innderContainer}>
                <View style={{width: moderateScale(200)}}>
                  <Text style={styles.labelText}>Name</Text>
                  <TextInput
                    mode="outlined"
                    style={styles.input}
                    placeholder="Enter Full Name"
                    onChangeText={handleChange('name')}
                    onBlur={handleBlur('name')}
                    value={values.name}
                    disabled={true}
                  />
                  {errors.name && touched.name && (
                    <Text style={styles.errorText}>{errors.name}</Text>
                  )}
                </View>
                <View style={{width: moderateScale(200)}}>
                  <Text style={styles.labelText}>User Name</Text>
                  <TextInput
                    mode="outlined"
                    style={styles.input}
                    placeholder="User Name"
                    onChangeText={handleChange('username')}
                    onBlur={handleBlur('username')}
                    value={values.username}
                    disabled={true}
                  />
                  {errors.username && touched.username && (
                    <Text style={styles.errorText}>{errors.username}</Text>
                  )}
                </View>
              </View>
              <View style={styles.innderContainer}>
                <View style={{width: moderateScale(200)}}>
                  <Text style={styles.labelText}>User Type</Text>
                  <CustomSelect
                    options={(userTypes || []).map(item => ({
                      label: item.title,
                      value: item.id,
                    }))}
                    onChange={(val: any) => setFieldValue('userType', val)}
                    fieldValue={values.userType}
                  />
                  {errors.userType && touched.userType && (
                    <Text style={styles.errorText}>{errors.userType}</Text>
                  )}
                </View>
                <View style={{width: moderateScale(200)}}>
                  <Text style={styles.labelText}>User Permission</Text>
                  <CustomMultiSelect
                    options={USER_PERMISSION_OPTIONS}
                    onChange={(val: any) =>
                      setFieldValue('userPermission', val.join(','))
                    }
                    fieldValue={values.userPermission.split(',')}
                  />
                  {errors.userPermission && touched.userPermission && (
                    <Text style={styles.errorText}>
                      {errors.userPermission}
                    </Text>
                  )}
                </View>
              </View>
              <View style={{...styles.innderContainer, marginTop: 20}}>
                <View style={{width: moderateScale(200)}}>
                  <Text style={styles.labelText}>Password:</Text>
                  <TextInput
                    mode="outlined"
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
                </View>
                <View style={{width: moderateScale(200)}}>
                  <Text style={styles.labelText}>Confirm Password:</Text>
                  <TextInput
                    mode="outlined"
                    style={styles.input}
                    placeholder="Confirm Password"
                    onChangeText={handleChange('confirmPassword')}
                    onBlur={handleBlur('confirmPassword')}
                    value={values.confirmPassword}
                  />
                  {errors.confirmPassword && touched.confirmPassword && (
                    <Text style={styles.errorText}>
                      {errors.confirmPassword}
                    </Text>
                  )}
                </View>
              </View>
              {userDataa?.user_permission?.includes('UPDATE') && (
                <View
                  style={{
                    alignItems: 'center',
                    flex: 1,
                    flexDirection: 'row',
                    justifyContent: 'center',
                    gap: 20,
                  }}>
                  <TouchableOpacity
                    onPress={handleSubmit}
                    style={{...styles.button, backgroundColor: 'lightgreen'}}
                    disabled={loading}>
                    <Text style={{...styles.buttonText, color: 'black'}}>
                      Edit User
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </>
          )}
        </Formik>
      </Card>
    </View>
  );
};

export default UserDetailsForm;

const styles = StyleSheet.create({
  container: {
    borderBlockColor: 'black',
    height: '100%',
  },
  innderContainer: {
    marginTop: 20,
    flex: 1,
    flexDirection: 'row',
    gap: 20,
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
    paddingTop: 20,
    marginTop: 20,
    paddingBottom: 150,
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
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
  },
  button: {
    marginTop: 15,
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    backgroundColor: '#E83030',
    width: 200,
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
