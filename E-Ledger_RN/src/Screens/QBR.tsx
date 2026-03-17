import {View, Text, Image} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import Top from '../components/Top';
import {moderateScale, moderateScaleVertical} from '../styles/responsiveSize';
import Lbox from '../components/Lbox';
import Fontfamily from '../../assets/Styles/Fontfamily';

const QBR = () => {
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
        {/* Start */}
        <View
          style={{
            marginLeft: moderateScale(10),
            marginRight: moderateScale(10),
            marginTop: moderateScaleVertical(41),
          }}>
          <View
            style={{
              marginLeft: moderateScale(10),
              flexDirection: 'row',
              gap: 15,
            }}>
            <Image
              source={require('../../assets/Icons/Form/Back.png')}
              style={{
                height: moderateScale(15),
                width: moderateScale(15),
                marginTop: moderateScaleVertical(5),
              }}
            />
            <Text
              style={{
                color: '#202224',
                fontSize: 32,
                fontWeight: '400',
                fontFamily: Fontfamily.regular,
              }}>
              Q Branch/Ledgers
            </Text>
          </View>
          {/* Boxes */}
          <View
            style={{
              flexDirection: 'row',
              gap: 14,
              marginTop: moderateScaleVertical(32),
              alignSelf: 'center',
            }}>
            <Lbox name="AMN" />
            <Lbox name="Ration" />
            <Lbox name="FQL" />
            <Lbox
              name="Add New"
              url={{
                uri: 'https://cdn-icons-png.flaticon.com/512/2997/2997933.png',
              }}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

export default QBR;
