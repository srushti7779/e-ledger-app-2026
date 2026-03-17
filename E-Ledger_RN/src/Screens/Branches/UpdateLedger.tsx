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

const UpdateLedger = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const {branchId, ledgerId} = route.params;
  const [token, setToken] = useState<any>();
  const {
    handleBranchesDetails,
    branchDetails,
    updateNameOfLedger,
    getLedgerById,
    ledgerDetails,
  } = useContext(BranchContext);

  useEffect(() => {
    if (branchId) {
      handleBranchesDetails(branchId);
    }
    if (ledgerId) {
      getLedgerById(ledgerId);
    }
  }, [branchId, ledgerId]);

  const handleSubmit = (values: any, {resetForm}) => {
    try {
      const data = {
        id: ledgerId,
        name: values.ledgerName,
      };

      updateNameOfLedger(data, () => {
        resetForm();
        navigation.navigate('BranchDetails', {branchId});
        handleBranchesDetails(branchId);
      });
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
              Update Ledger
            </Text>
          </View>
        </View>
        <View>
          <Formik
            enableReinitialize
            initialValues={{
              branchName: branchDetails?.name || '',
              ledgerName: ledgerDetails?.name || '',
            }}
            onSubmit={handleSubmit}>
            {({handleChange, handleBlur, handleSubmit, values, resetForm}) => (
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
                    disabled={true}
                  />
                </View>
                <View style={{width: 500}}>
                  <Text style={styles.labelText}>Ledger name</Text>
                  <TextInput
                    style={[styles.input]}
                    placeholder={`Enter Name for Ledger`}
                    onChangeText={handleChange(`ledgerName`)}
                    onBlur={handleBlur(`ledgerName`)}
                    value={values.ledgerName}
                    mode="outlined"
                  />
                </View>
                <View style={{width: 200}}>
                  <TouchableOpacity
                    onPress={handleSubmit}
                    style={styles.button}>
                    <Text style={styles.buttonText}>Update Ledger</Text>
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

export default UpdateLedger;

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
