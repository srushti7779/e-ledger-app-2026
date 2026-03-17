import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useContext, useEffect} from 'react';
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {Image} from 'react-native';
import {
  moderateScale,
  moderateScaleVertical,
} from '../../styles/responsiveSize';
import Top from '../../components/Top';
import {BranchContext} from '../../context/BranchContext';
import {ActivityIndicator} from 'react-native';
import {SettingContext} from '../../context/SettingsContext';

const CatalogueDetails = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const {branchId} = route.params;

  const {handleBranchesDetails, loading, branchDetails} =
    useContext(BranchContext);
  const {tokenData, getUserDetails} = useContext(SettingContext);

  useFocusEffect(
    React.useCallback(() => {
      getUserDetails();
      if (branchId) {
        handleBranchesDetails(branchId);
      }
    }, [branchId, navigation]),
  );

  const handleLedgerPress = (ledgerId: number) => {
    navigation.navigate('CatalogueLedgerDetails', {ledgerId, branchId});
  };

  return (
    <View style={{backgroundColor: '#f4f6fb', height: '100%'}}>
      <ScrollView>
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
            <TouchableOpacity onPress={() => navigation.navigate('Catalogue')}>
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
              Catalogue/{branchDetails?.name}
            </Text>
          </View>
          <View
            style={{
              marginTop: moderateScaleVertical(15),
              flexDirection: 'row',
              gap: 20,
              flexWrap: 'wrap',
            }}>
            {loading ? (
              <ActivityIndicator size="large" color="#0000ff" />
            ) : tokenData?.user_permission?.includes('READ') ? (
              branchDetails &&
              branchDetails.ledgers?.map((item: any, index: number) => (
                <TouchableOpacity
                  onPress={() => handleLedgerPress(item.id)}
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
                        fontSize: 28,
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
                      Total Items :- {item.product_count || '0'}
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
                onPress={() =>
                  navigation.navigate('AddNewLedgers', {branchId})
                }>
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
        </View>
      </ScrollView>
    </View>
  );
};

export default CatalogueDetails;

const styles = StyleSheet.create({});
