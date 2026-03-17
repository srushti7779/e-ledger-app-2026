import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {
  moderateScale,
  moderateScaleVertical,
} from '../../styles/responsiveSize';
import {ScrollView} from 'react-native';
import FirstUserForm from '../../components/Auth/FirstUserForm';

const FirstUser = () => {
  return (
    <View style={{backgroundColor: '#f4f6fb', height: '100%'}}>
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
          <Text
            style={{
              color: '#202224',
              fontSize: 32,
              fontWeight: '400',
              letterSpacing: 1,
              marginHorizontal: 'auto',
            }}>
            Create New User
          </Text>
        </View>
      </View>
      <ScrollView>
        <View
          style={{
            flex: 1,
            margin: moderateScale(10),
            backgroundColor: 'white',
            borderRadius: moderateScale(10),
          }}>
          <View
            style={{
              padding: moderateScale(20),
            }}>
            <FirstUserForm />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default FirstUser;

const styles = StyleSheet.create({});
