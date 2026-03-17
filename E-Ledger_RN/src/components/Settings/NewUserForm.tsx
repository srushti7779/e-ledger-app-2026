import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useContext, useEffect} from 'react';
import {Formik} from 'formik';
import {TextInput} from 'react-native-paper';
import {moderateScale} from '../../styles/responsiveSize';
import CustomSelect from '../Forms/CustomSelect';
import CustomMultiSelect from '../Forms/CustomMultiSelect';
import {USER_PERMISSION_OPTIONS} from '../../Constants/Constants';
import {AddUserValidations} from '../Validators';
import {SettingContext} from '../../context/SettingsContext';
import {useNavigation} from '@react-navigation/native';

const NewUserForm = ({
  isEdit = false,
  userData,
}: {
  isEdit?: boolean;
  userData?: any;
}) => {
  const navigation = useNavigation();
  const {addUser, loading, userTypes, userTypeList, deleteUser, updateUser} =
    useContext(SettingContext);

  useEffect(() => {
    userTypeList();
  }, []);

  const handleDeleteUser = (userId: number) => {
    deleteUser(userId, () => navigation.navigate('UserList'));
  };

  return (
    <View>
      <Formik
        enableReinitialize
        initialValues={{
          name: userData?.name || '',
          username: userData?.user_name || '',
          userType: userData?.user_type || '',
          userPermission: userData?.user_permission || '',
          password: userData?.password || '',
          confirmPassword: userData?.password || '',
        }}
        validationSchema={AddUserValidations}
        onSubmit={(values, {resetForm}) => {
          if (isEdit) {
            console.log('object');
            updateUser({...values, id: userData.id}, () => {
              navigation.navigate('UserList');
            });
          } else {
            addUser(values);
          }
          resetForm();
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
                  disabled={isEdit}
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
                  disabled={isEdit}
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
            {isEdit ? (
              <View
                style={{
                  alignItems: 'center',
                  flex: 1,
                  flexDirection: 'row',
                  justifyContent: 'center',
                  gap: 20,
                  marginTop: 20,
                }}>
                {userData?.user_permission?.includes('UPDATE') && (
                  <TouchableOpacity
                    onPress={handleSubmit}
                    style={{...styles.button, backgroundColor: 'lightgreen'}}
                    disabled={loading}>
                    <Text style={{...styles.buttonText, color: 'black'}}>
                      Edit User
                    </Text>
                  </TouchableOpacity>
                )}
                {userData?.user_permission?.includes('DELETE') && (
                  <TouchableOpacity
                    onPress={() => handleDeleteUser(userData.id)}
                    style={styles.button}
                    disabled={loading}>
                    <Text style={styles.buttonText}>Delete User</Text>
                  </TouchableOpacity>
                )}
              </View>
            ) : (
              <View style={{alignItems: 'center'}}>
                <TouchableOpacity
                  onPress={handleSubmit}
                  style={styles.button}
                  disabled={loading}>
                  <Text style={styles.buttonText}>Add User</Text>
                </TouchableOpacity>
              </View>
            )}
          </>
        )}
      </Formik>
    </View>
  );
};

export default NewUserForm;

const styles = StyleSheet.create({
  container: {
    borderBlockColor: 'black',
    height: '100%',
    backgroundColor: '#FFFFFF80',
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
