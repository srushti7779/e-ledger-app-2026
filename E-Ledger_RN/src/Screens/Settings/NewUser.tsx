import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {
  moderateScale,
  moderateScaleVertical,
} from '../../styles/responsiveSize';
import Top from '../../components/Top';
import NewUserForm from '../../components/Settings/NewUserForm';
import {ScrollView} from 'react-native-gesture-handler';
import {useNavigation} from '@react-navigation/native';

const NewUser = () => {
  const navigation = useNavigation();
  return (
    <View style={{backgroundColor: '#f4f6fb', height: '100%'}}>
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
          <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
            <Image
              source={require('../../../assets/Icons/Form/Back.png')}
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
            <NewUserForm />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default NewUser;

const styles = StyleSheet.create({});
