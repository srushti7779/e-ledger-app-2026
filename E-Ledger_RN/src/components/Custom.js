import {
  View,
  Text,
  TouchableNativeFeedback,
  LayoutAnimation,
  Image,
} from 'react-native';
import React, {useContext, useState} from 'react';
import {DrawerItem, DrawerItemList} from '@react-navigation/drawer';
import {moderateScale, moderateScaleVertical} from '../styles/responsiveSize';
import {drawerMenu} from '../Constants/Constants';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {useNavigation} from '@react-navigation/native';
import {AuthContext} from '../context/AuthContext';

const Custom = props => {
  const navigation = useNavigation();
  const {logOut} = useContext(AuthContext);
  return (
    <View>
      <View
        style={{flexDirection: 'row', alignSelf: 'center', marginTop: '8%'}}>
        <Text style={{fontWeight: '800', fontSize: 20, color: 'black'}}>E</Text>
        <Text style={{color: 'red', fontWeight: '800', fontSize: 20}}>
          -Ledger
        </Text>
      </View>
      <View style={{marginTop: moderateScaleVertical(30)}}>
        <DrawerItemList {...props} />
      </View>
      {drawerMenu.map((item, index) => {
        return (
          <View>
            <View style={{marginTop: moderateScaleVertical(12)}}>
              <TouchableOpacity
                onPress={() => {
                  logOut(() =>
                    navigation.reset({
                      index: 0,
                      routes: [{name: 'Login'}],
                    }),
                  );
                }}>
                <View
                  style={{
                    flexDirection: 'row',
                    gap: 15,
                    marginLeft: moderateScale(9),
                  }}>
                  <Image
                    source={require('../../assets/Icons/Drawer/Logout.png')}
                    style={{
                      height: moderateScale(12),
                      width: moderateScale(12),
                      marginTop: moderateScaleVertical(5),
                    }}
                  />
                  <Text
                    style={{
                      color: 'black',
                      fontSize: 14,
                      marginTop: moderateScaleVertical(8),
                      paddingLeft: moderateScale(6),
                    }}>
                    Logout
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        );
      })}
    </View>
  );
};

export default Custom;
