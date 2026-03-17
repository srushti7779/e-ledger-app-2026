import {Button, ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import Top from '../../components/Top';
import {
  moderateScale,
  moderateScaleVertical,
} from '../../styles/responsiveSize';
import {TouchableOpacity} from 'react-native';
import {Image} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {FieldArray, Formik} from 'formik';
import {TextInput} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {OfficeContext} from '../../context/OfficeContext';
import {SettingContext} from '../../context/SettingsContext';

const AddNewOffices = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const {handleCraeteOffices} = useContext(OfficeContext);
  const {tokenData, getUserDetails} = useContext(SettingContext);

  useEffect(() => {
    getUserDetails();
  }, []);

  const handleSubmit = (values: any, {resetForm}) => {
    try {
      const appUserInfoId = tokenData.id;
      if (values.officeName) {
        const data = {
          app_user_info_id: appUserInfoId,
          name: values.officeName.toLowerCase().split(' ').join('_'),
          column_name: values.officeName,
        };
        handleCraeteOffices(data, () => {
          navigation.navigate('Regiment');
          resetForm();
        });
      }
    } catch (error) {
      console.log('error', error);
    }
  };

  return (
    <ScrollView>
      <View style={{backgroundColor: '#f4f6fb', height: '100%'}}>
        <View>
          <View
            style={{
              backgroundColor: '#fff',
              elevation: 5,
              height: moderateScaleVertical(65),
              borderBottomLeftRadius: 5,
              borderBottomRightRadius: 5,
              alignSelf: 'center',
              width: '100%',
            }}>
            <Top />
          </View>
        </View>
        <View
          style={{
            marginLeft: moderateScale(10),
            marginRight: moderateScale(10),
            marginTop: moderateScaleVertical(25),
          }}>
          <View
            style={{
              marginLeft: moderateScale(6),
              flexDirection: 'row',
              gap: 15,
            }}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Image
                source={require('../../../assets/Icons/Form/Back.png')}
                style={{
                  height: moderateScale(15),
                  width: moderateScale(15),
                  marginTop: moderateScaleVertical(5),
                }}
              />
            </TouchableOpacity>
            <Text
              style={{
                color: '#202224',
                fontSize: 32,
                fontWeight: '400',
                letterSpacing: 1,
              }}>
              Add New Section
            </Text>
          </View>
        </View>
        <View>
          <Formik
            initialValues={{
              officeName: '',
            }}
            onSubmit={handleSubmit}>
            {({handleChange, handleBlur, handleSubmit, values, resetForm}) => (
              <View style={{margin: 40}}>
                <View style={{width: 500}}>
                  <Text style={styles.labelText}>Section Name</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter a Name"
                    onChangeText={handleChange('officeName')}
                    onBlur={handleBlur('officeName')}
                    value={values.officeName}
                    mode="outlined"
                  />
                </View>
                {/* <FieldArray
                  name="offices"
                  render={arrayHelpers => (
                    <View>
                      {values.offices?.map((type, index) => (
                        <View key={index} style={{width: 510}}>
                          <View
                            style={{
                              flexDirection: 'row',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: 20,
                            }}>
                            <View style={{flex: 1, marginRight: 10}}>
                              <Text style={styles.labelText}>
                                Office {index + 1}
                              </Text>
                              <TextInput
                                style={[styles.input]}
                                placeholder={`Enter Name for Office ${
                                  index + 1
                                }`}
                                onChangeText={handleChange(
                                  `offices.${index}.name`,
                                )}
                                onBlur={handleBlur(`offices.${index}.name`)}
                                value={values.offices[index].name}
                                mode="outlined"
                              />
                            </View>
                            {index + 1 !== values.offices.length && (
                              <TouchableOpacity
                                onPress={() => arrayHelpers.remove(index)}>
                                <Text
                                  style={{
                                    fontSize: 30,
                                    color: 'red',
                                  }}>
                                  X
                                </Text>
                              </TouchableOpacity>
                            )}
                            {index + 1 === values.offices.length && (
                              <TouchableOpacity
                                onPress={() =>
                                  arrayHelpers.push({
                                    name: '',
                                  })
                                }>
                                <Text
                                  style={{
                                    fontSize: 40,
                                    color: 'green',
                                  }}>
                                  +
                                </Text>
                              </TouchableOpacity>
                            )}
                          </View>
                        </View>
                      ))}
                    </View>
                  )}
                /> */}
                <View style={{width: 200}}>
                  <TouchableOpacity
                    onPress={handleSubmit}
                    style={styles.button}>
                    <Text style={styles.buttonText}>Add Section</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </Formik>
        </View>
      </View>
    </ScrollView>
  );
};

export default AddNewOffices;

const styles = StyleSheet.create({
  labelText: {
    fontSize: 20,
    marginBottom: 10,
    color: '#202224',
  },
  input: {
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
