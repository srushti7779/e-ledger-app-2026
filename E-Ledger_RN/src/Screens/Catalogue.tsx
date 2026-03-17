import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import React, {useContext} from 'react';
import {moderateScale, moderateScaleVertical} from '../styles/responsiveSize';
import {Image} from 'react-native';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import Top from '../components/Top';
import {BranchContext} from '../context/BranchContext';
import {SettingContext} from '../context/SettingsContext';

const Catalogue = () => {
  const navigation = useNavigation();

  const {branchesList, handleBranchesList, loading} = useContext(BranchContext);
  const {tokenData, getUserDetails} = useContext(SettingContext);

  useFocusEffect(
    React.useCallback(() => {
      getUserDetails();
      handleBranchesList();
    }, []),
  );

  const handleBranchPress = (branchId: number) => {
    navigation.navigate('CatalogueDetails', {branchId});
  };

  return (
    <View style={{backgroundColor: '#f4f6fb', height: '100%'}}>
      <ScrollView>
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
                source={require('../../assets/Icons/Form/Back.png')}
                style={{
                  height: moderateScale(12),
                  width: moderateScale(12),
                  marginTop: moderateScaleVertical(10),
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
              Catalogue
            </Text>
          </View>
        </View>
        <View
          style={{
            marginTop: moderateScaleVertical(15),
            flexDirection: 'row',
            gap: 20,
            flexWrap: 'wrap',
            paddingLeft: 30,
          }}>
          {loading ? (
            <ActivityIndicator size="large" color="#0000ff" />
          ) : tokenData?.user_permission?.includes('READ') ? (
            branchesList &&
            branchesList?.map((item: any, index: number) => (
              <TouchableOpacity
                onPress={() => handleBranchPress(item.id)}
                key={index}>
                <View
                  key={index}
                  style={{
                    paddingHorizontal: 10,
                    backgroundColor: 'white',
                    width: 210,
                    height: 150,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 10,
                    marginBottom: moderateScaleVertical(10),
                    shadowColor: '#000',
                    shadowOffset: {width: 0, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 6.27,
                    elevation: 5,
                  }}>
                  <Text
                    style={{
                      color: '#202224',
                      fontSize: 32,
                      fontWeight: '400',
                      letterSpacing: 1,
                    }}>
                    {item.name}
                  </Text>
                  <Text
                    style={{
                      color: '#202224',
                      fontSize: 20,
                      fontWeight: '400',
                      letterSpacing: 1,
                      marginTop: 20,
                    }}>
                    Total Ledgers :- {item.ledger_count || '0'}
                  </Text>
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <Text style={{fontSize: 20, color: '#333', marginTop: 20}}>
              No Records
            </Text>
          )}

          {tokenData?.user_permission?.includes('WRITE') && (
            <TouchableOpacity
              onPress={() => navigation.navigate('AddNewBranch')}>
              <View
                style={{
                  backgroundColor: 'white',
                  width: 210,
                  height: 150,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: 10,
                  shadowColor: '#000',
                  shadowOffset: {width: 0, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 6.27,
                  elevation: 5,
                }}>
                <Text
                  style={{
                    color: '#202224',
                    fontSize: 25,
                    fontWeight: '400',
                    letterSpacing: 1,
                  }}>
                  + Add New
                </Text>
              </View>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default Catalogue;
