import {View, Text, Image} from 'react-native';
import React from 'react';
import {moderateScale, moderateScaleVertical} from '../styles/responsiveSize';
import Fontfamily from '../../assets/Styles/Fontfamily';

const Box = (props: any) => {
  return (
    <View
      style={{
        backgroundColor: '#fff',
        width: moderateScale(110),
        height: moderateScaleVertical(120),
        alignItems: 'center',
        borderRadius: 15,
        justifyContent: 'center',
      }}>
      <View
        style={{
          flexDirection: 'row',
          gap: 40,
        }}>
        <View>
          <Text
            style={{
              fontWeight: '400',
              fontSize: 16,
              color: '#202224',
              fontFamily: Fontfamily.regular,
            }}>
            {props.head}
          </Text>
          <Text
            style={{
              fontWeight: '600',
              fontSize: 26,
              color: '#202224',
              marginTop: moderateScaleVertical(10),
              fontFamily: Fontfamily.regular,
            }}>
            {props.count}
          </Text>
        </View>
        <View
          style={{
            backgroundColor: props.bgcolor,
            borderRadius: 20,
            width: moderateScale(26),
            height: moderateScaleVertical(60),
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Image
            source={props.urls}
            style={{height: moderateScale(15), width: moderateScale(15)}}
            tintColor={props.color}
          />
        </View>
      </View>
    </View>
  );
};

export default Box;
