import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import {Formik} from 'formik';
import {TextInput} from 'react-native-paper';
import {moderateScale} from '../../styles/responsiveSize';
import CustomSelect from '../Forms/CustomSelect';
import CustomMultiSelect from '../Forms/CustomMultiSelect';
import {USER_PERMISSION_OPTIONS} from '../../Constants/Constants';
import {AddUserValidations} from '../Validators';
import {SettingContext} from '../../context/SettingsContext';

const FirstUserForm = () => {
  const {addUser, loading, userTypes, userTypeList} =
    useContext(SettingContext);

  useEffect(() => {
    userTypeList();
  }, []);

  return (
    <View>
      <Formik
        initialValues={{
          name: '',
          username: '',
          userType: 0,
          userPermission: '',
          password: '',
          confirmPassword: '',
        }}
        validationSchema={AddUserValidations}
        onSubmit={values => {
          addUser(values);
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
                />
                {errors.userPermission && touched.userPermission && (
                  <Text style={styles.errorText}>{errors.userPermission}</Text>
                )}
              </View>
            </View>
            <View style={{...styles.innderContainer, marginTop: 40}}>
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
                  <Text style={styles.errorText}>{errors.confirmPassword}</Text>
                )}
              </View>
            </View>
            <View style={{alignItems: 'center'}}>
              <TouchableOpacity
                onPress={handleSubmit}
                style={styles.button}
                disabled={loading}>
                <Text style={styles.buttonText}>Add User</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </Formik>
    </View>
  );
};

export default FirstUserForm;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderBlockColor: 'black',
    height: '100%',
    backgroundColor: '#FFFFFF80',
  },
  innderContainer: {
    marginTop: 20,
    justifyContent: 'space-between',
    alignItems: 'center',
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
