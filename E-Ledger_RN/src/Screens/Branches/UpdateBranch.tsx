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
import {Formik} from 'formik';
import {TextInput} from 'react-native-paper';
import {BranchContext} from '../../context/BranchContext';

const UpdateBranch = () => {
  const navigation = useNavigation();
  const routes = useRoute();
  const {branchId} = routes.params;
  const {updateNameOfBranch, getBranchById, branchDetails} =
    useContext(BranchContext);

  const handleSubmit = (values: any, {resetForm}) => {
    try {
      updateNameOfBranch(
        {
          name: values.branchName,
          id: branchId,
        },
        () => {
          resetForm();
          navigation.navigate('Branches');
        },
      );
    } catch (error) {
      console.log('error');
    }
  };

  useEffect(() => {
    if (branchId) {
      getBranchById(branchId);
    }
  }, [branchId]);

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
            <TouchableOpacity onPress={() => navigation.navigate('Branches')}>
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
              Update Branch
            </Text>
          </View>
        </View>
        <View>
          <Formik
            enableReinitialize
            initialValues={{branchName: branchDetails?.name || ''}}
            onSubmit={handleSubmit}>
            {({
              handleChange,
              handleBlur,
              handleSubmit,
              values,
              touched,
              errors,
            }) => (
              <View style={{margin: 40}}>
                <View style={{width: 500}}>
                  <Text style={styles.labelText}>Branch Name</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter a Branch Name"
                    onChangeText={handleChange('branchName')}
                    onBlur={handleBlur('branchName')}
                    value={values.branchName}
                    mode="outlined"
                  />
                  {errors.branchName && touched.branchName && (
                    <Text style={styles.errorText}>{errors.branchName}</Text>
                  )}
                </View>
                <View style={{width: 200}}>
                  <TouchableOpacity
                    onPress={handleSubmit}
                    style={styles.button}>
                    <Text style={styles.buttonText}>Update Branch</Text>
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

export default UpdateBranch;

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
