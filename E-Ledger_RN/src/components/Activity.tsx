import {View, Text, Image} from 'react-native';
import React from 'react';
import {moderateScale, moderateScaleVertical} from '../styles/responsiveSize';
import Fontfamily from '../../assets/Styles/Fontfamily';

const Activity = ({data}: {data: any}) => {
  return (
    <View>
      <View
        style={{
          backgroundColor: '#fff',
          width: moderateScale(260),
          height: moderateScaleVertical(160),
          borderRadius: 15,
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}>
        <View
          style={{
            marginLeft: moderateScale(10),
            marginTop: moderateScaleVertical(1),
          }}>
          <Text
            style={{
              color: '#67748E',
              fontSize: 18,
              fontWeight: '600',
              paddingTop: moderateScaleVertical(10),
              fontFamily: Fontfamily.regular,
            }}>
            Last Activity
          </Text>
          {data ? (
            <View>
              <Text
                style={{
                  color: '#252F40',
                  fontSize: 19,
                  paddingTop: moderateScaleVertical(12),
                  fontFamily: Fontfamily.regular,
                  fontWeight: '600',
                }}>
                {data.heading}
              </Text>
              <View style={{flexDirection: 'row'}}>
                <Text style={{fontSize: 21, fontWeight: '900'}}>.</Text>
                <Text
                  style={{
                    color: '#67748E',
                    fontSize: 16,
                    fontWeight: '400',
                    paddingLeft: moderateScale(6),
                    paddingTop: moderateScaleVertical(10),
                    fontFamily: Fontfamily.regular,
                  }}>
                  {data.module}
                </Text>
              </View>
              <View style={{flexDirection: 'row'}}>
                <Text style={{fontSize: 21, fontWeight: '900'}}>.</Text>
                <Text
                  style={{
                    color: '#67748E',
                    fontSize: 16,
                    fontWeight: '600',
                    paddingLeft: moderateScale(6),
                    paddingTop: moderateScaleVertical(10),
                    fontFamily: Fontfamily.regular,
                  }}>
                  {data.user_name} {data.description}
                </Text>
              </View>
            </View>
          ) : (
            <Text style={{fontSize: 18, marginTop: 10, color: '#333'}}>
              No Records yet
            </Text>
          )}
        </View>
        <View
          style={{
            backgroundColor: '#feded3',
            width: moderateScale(25),
            alignItems: 'center',
            height: moderateScaleVertical(60),
            borderRadius: 20,
            justifyContent: 'center',
            marginTop: moderateScaleVertical(30),
            marginHorizontal: moderateScaleVertical(30),
          }}>
          <Image
            source={require('../../assets/Icons/Dashboard/User.png')}
            style={{height: moderateScale(15), width: moderateScale(15)}}
            tintColor="#feab8d"
          />
        </View>
      </View>
    </View>
  );
};

export default Activity;
