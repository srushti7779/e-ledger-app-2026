import {View, Text, TouchableOpacity} from 'react-native';
import React, {useContext, useEffect} from 'react';
import Top from '../components/Top';
import {moderateScale, moderateScaleVertical} from '../styles/responsiveSize';
import {Image} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {SettingContext} from '../context/SettingsContext';

const QRscan = () => {
  const navigation = useNavigation();
  const {tokenData, getUserDetails} = useContext(SettingContext);

  useEffect(() => {
    getUserDetails();
  }, []);
  return (
    <View style={{backgroundColor: '#f4f6fb', height: '100%'}}>
      <View>
        {/* Header */}
        <View
          style={{
            backgroundColor: '#fff',
            elevation: 5,
            height: moderateScaleVertical(65),
            borderBottomLeftRadius: 5,
            borderBottomRightRadius: 5,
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
            QR Scan
          </Text>
        </View>
      </View>
      <View
        style={{
          flex: 1,
          flexDirection: 'row',
          gap: 20,
          marginVertical: 20,
          marginHorizontal: 30,
        }}>
        <TouchableOpacity
          onPress={() => navigation.navigate('QRCodeScannerComponent')}>
          <View
            style={{
              width: 250,
              height: 100,
              backgroundColor: 'white',
              borderRadius: 15,
            }}>
            <View
              style={{
                flex: 1,
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 30,
              }}>
              <Text style={{fontSize: 25, fontWeight: 600, color: 'black'}}>
                Scanner
              </Text>
              <Image source={require('../../assets/Icons/QR/Scanner.png')} />
            </View>
          </View>
        </TouchableOpacity>
        {tokenData?.user_permission?.includes('WRITE') && (
          <TouchableOpacity
            onPress={() => navigation.navigate('QRCodeGenerator')}>
            <View
              style={{
                width: 250,
                height: 100,
                backgroundColor: 'white',
                borderRadius: 15,
              }}>
              <View
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  gap: 30,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Text style={{fontSize: 25, fontWeight: 600, color: 'black'}}>
                  Generate QR
                </Text>
                <Image
                  source={require('../../assets/Icons/QR/Generator.png')}
                />
              </View>
            </View>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default QRscan;
