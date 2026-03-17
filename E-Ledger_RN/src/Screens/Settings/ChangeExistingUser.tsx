import {ActivityIndicator, StyleSheet, Text, View} from 'react-native';
import React, {useContext, useEffect} from 'react';
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {ScrollView} from 'react-native';
import {
  moderateScale,
  moderateScaleVertical,
} from '../../styles/responsiveSize';
import Top from '../../components/Top';
import {TouchableOpacity} from 'react-native';
import {Image} from 'react-native';
import NewUserForm from '../../components/Settings/NewUserForm';
import {SettingContext} from '../../context/SettingsContext';

const ChangeExistingUser = () => {
  const router = useRoute();
  const navigation = useNavigation();
  const {userId} = router.params;
  const {getUserById, userData, loading} = useContext(SettingContext);

  useFocusEffect(
    React.useCallback(() => {
      if (userId) {
        getUserById(userId);
      }
    }, [userId]),
  );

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
            <TouchableOpacity onPress={() => navigation.navigate('UserList')}>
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
              Change User
            </Text>
          </View>
        </View>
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
            {loading ? (
              <ActivityIndicator />
            ) : (
              userData && <NewUserForm isEdit={true} userData={userData} />
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default ChangeExistingUser;

const styles = StyleSheet.create({});
