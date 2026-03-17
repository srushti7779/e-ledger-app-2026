import {
  ActivityIndicator,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import {ScrollView} from 'react-native';
import {
  moderateScale,
  moderateScaleVertical,
} from '../../styles/responsiveSize';
import Top from '../../components/Top';
import {TouchableOpacity} from 'react-native';
import {Image} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {BranchContext} from '../../context/BranchContext';
import {LedgerContext} from '../../context/LedgerContext';

const OfficeLedgerDetails = () => {
  const navigation = useNavigation();
  const router = useRoute();
  const {ledgerId, branchId} = router.params;
  const {handleAllLedgerProducts, loading, allLedgerSpecificProducts} =
    useContext(LedgerContext);
  const {handleLedgerDetails, ledgerDetails} = useContext(BranchContext);

  useEffect(() => {
    if (ledgerId && branchId) {
      handleAllLedgerProducts({ledgerId, branchId});
      handleLedgerDetails(ledgerId);
    }
  }, [ledgerId, branchId, navigation]);

  const handleLedgerPress = (productId: number) => {
    navigation.navigate('OfficeLedgerTable', {productId});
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
            <TouchableOpacity onPress={() => navigation.navigate('Offices')}>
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
              Office/{ledgerDetails?.name}/Office/
              {ledgerDetails?.ledgers && ledgerDetails.ledgers[0].name}
            </Text>
          </View>
        </View>
        <View
          style={{
            flex: 1,
            gap: 50,
            flexDirection: 'row',
            flexWrap: 'wrap',
            paddingHorizontal: 20,
            marginVertical: 20,
          }}>
          {loading ? (
            <ActivityIndicator />
          ) : allLedgerSpecificProducts?.length === 0 ? (
            <View
              style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
              <Text style={{fontSize: 20, marginTop: 20}}>
                No product Found
              </Text>
            </View>
          ) : (
            allLedgerSpecificProducts?.map(
              (
                item: {id: number; article: string; image: string},
                index: number,
              ) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleLedgerPress(item.id)}>
                  <View
                    style={{
                      width: 280,
                      height: 290,
                      borderRadius: 20,
                      overflow: 'hidden',
                    }}>
                    {item.image ? (
                      <Image
                        source={{uri: item.image}}
                        style={{width: 280, height: 250}}
                      />
                    ) : (
                      <Text></Text>
                    )}
                    <View
                      style={{
                        backgroundColor: 'white',
                        flex: 1,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                      <Text style={{fontSize: 18, color: 'black'}}>
                        {item.article}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ),
            )
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default OfficeLedgerDetails;

const styles = StyleSheet.create({
  buttoncomponent: {
    alignSelf: 'center',
    marginTop: moderateScaleVertical(40),
    borderWidth: 1,
    height: moderateScaleVertical(40),
    width: moderateScale(85),
    borderRadius: 6,
    backgroundColor: '#E83030',
    borderColor: '#E83030',
  },
});
