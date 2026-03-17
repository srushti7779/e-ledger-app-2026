import {View, Text, Image, StyleSheet, Alert} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import Top from '../components/Top';
import {moderateScale, moderateScaleVertical} from '../styles/responsiveSize';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {useNavigation} from '@react-navigation/native';
import DocumentPicker from 'react-native-document-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RNFS from 'react-native-fs';
import {SettingContext} from '../context/SettingsContext';

const Setting = () => {
  const navigation = useNavigation();
  const [folderPath, setFolderPath] = useState('');
  const {tokenData, getUserDetails} = useContext(SettingContext);

  useEffect(() => {
    getUserDetails();
  }, []);

  const handleSavePath = async () => {
    if (!folderPath) {
      Alert.alert('Error', 'Please enter a folder path.');
      return;
    }
    try {
      const fullPath = `${RNFS.DocumentDirectoryPath}/${folderPath}`;
      const folderExists = await RNFS.exists(fullPath);
      if (!folderExists) {
        await RNFS.mkdir(fullPath);
      }
      await AsyncStorage.setItem('imageStoragePath', fullPath);
      Alert.alert('Path Saved', `Selected Path: ${fullPath}`);
    } catch (err) {
      console.error('Error saving path:', err);
      Alert.alert('Error', 'An error occurred while saving the path.');
    }
  };

  const handleSelectPath = async () => {
    try {
      const result = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles],
      });

      if (result && result[0] && result[0].uri) {
        await AsyncStorage.setItem('imageStoragePath', result[0].uri);
        console.log('Selected Path:', result[0].uri);
      }
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        console.log('User canceled the picker');
      } else {
        console.error('Unknown error:', err);
      }
    }
  };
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
            Settings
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
        {tokenData?.type === 'OFFICER' && (
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              flexDirection: 'row',
              gap: 180,
            }}>
            {tokenData?.user_permission?.includes('WRITE') && (
              <View style={styles.buttoncomponent}>
                <View>
                  <TouchableOpacity
                    onPress={() => {
                      navigation.navigate('NewUser');
                    }}
                    style={{alignItems: 'center'}}>
                    <Text
                      style={{
                        color: 'black',
                        paddingTop: moderateScaleVertical(8),
                      }}>
                      Create New User
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
            {tokenData?.user_permission?.includes('READ') && (
              <View style={styles.buttoncomponent}>
                <View>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('UserList')}
                    style={{alignItems: 'center'}}>
                    <Text
                      style={{
                        color: 'black',
                        paddingTop: moderateScaleVertical(8),
                      }}>
                      Change Existing User
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        )}
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'row',
            gap: 50,
          }}>
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Text
              style={{
                color: 'black',
                paddingTop: moderateScaleVertical(8),
              }}>
              Image Storage Path
            </Text>
            {/* <View style={{marginBottom: moderateScaleVertical(20)}}>
              <Text style={{fontSize: 18, marginBottom: 10}}>
                Enter Folder Name:
              </Text>
              <TextInput
                // style={styles.input}
                placeholder="Enter folder name"
                value={folderPath}
                onChangeText={setFolderPath}
              />
              <Button title="Save Path" onPress={handleSavePath} />
            </View> */}
            <View style={styles.buttoncomponent}>
              <View>
                <TouchableOpacity
                  onPress={handleSelectPath}
                  style={{alignItems: 'center'}}>
                  <Text
                    style={{
                      color: 'black',
                      paddingTop: moderateScaleVertical(8),
                    }}>
                    /data/user/0/com.demo/files/Images
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Text
              style={{
                color: 'black',
              }}>
              QR Code Storage Path
            </Text>
            <View style={styles.buttoncomponent}>
              <View>
                <TouchableOpacity
                  onPress={() => {
                    // setupdatemodal(false);
                  }}
                  style={{alignItems: 'center'}}>
                  <Text
                    style={{
                      color: 'black',
                      paddingTop: moderateScaleVertical(8),
                    }}>
                    /data/user/0/com.demo/files/QR Codes
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Setting;

const styles = StyleSheet.create({
  buttoncomponent: {
    marginTop: moderateScaleVertical(40),
    borderWidth: 1,
    height: moderateScaleVertical(40),
    width: moderateScale(150),
    borderRadius: 6,
    backgroundColor: '#D5D5D5',
    borderColor: '#D5D5D5',
  },
});
