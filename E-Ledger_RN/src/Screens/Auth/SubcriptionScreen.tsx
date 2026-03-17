import {
  Alert,
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import DeviceInfo from 'react-native-device-info';
import {AuthContext} from '../../context/AuthContext';
import {moderateScaleVertical} from '../../styles/responsiveSize';
import {Card} from 'react-native-paper';
import DocumentPicker from 'react-native-document-picker';
import RNFS from 'react-native-fs';
import CryptoJS from 'crypto-js';
import {SUBSCRIPTION_SECURITY_KEY} from '../../Constants/Constants';
import moment from 'moment';

const SubcriptionScreen = () => {
  const [deviceInfo, setDeviceInfo] = useState<any>({});
  const {
    subscriptionObj,
    createDeviceInfoData,
    isSubscribed,
    updateSubscription,
  } = useContext(AuthContext);

  useEffect(() => {
    isSubscribed();
    const getDeviceInfo = async () => {
      const brand = DeviceInfo.getBrand();
      const model = await DeviceInfo.getModel();
      const systemVersion = await DeviceInfo.getSystemVersion();
      const uniqueId = await DeviceInfo.getUniqueId();
      const batteryLevel = await DeviceInfo.getBatteryLevel();

      setDeviceInfo({
        brand,
        model,
        systemVersion,
        uniqueId,
        batteryLevel: batteryLevel * 100 + '%',
      });
    };

    getDeviceInfo();
  }, []);

  const handleGotIt = async () => {
    await createDeviceInfoData({
      uniqueId: deviceInfo?.uniqueId,
      model: deviceInfo?.model,
    });
  };

  async function decryptKey(encryptedKey: string) {
    const [ivHex, encrypted] = encryptedKey.split('-');
    const iv = CryptoJS.enc.Hex.parse(ivHex);

    const key = CryptoJS.enc.Utf8.parse('qwertyuioplkjhgfdsazxcvbnmqwerty');

    const decrypted = CryptoJS.AES.decrypt(
      {ciphertext: CryptoJS.enc.Hex.parse(encrypted)},
      key,
      {
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7,
      },
    );

    const jsonData = JSON.parse(decrypted.toString(CryptoJS.enc.Utf8));

    if (jsonData.uniqueId !== deviceInfo?.uniqueId) {
      return Alert.alert('Id not match');
    }
    return jsonData;
  }

  const subscribeUsingKey = async () => {
    try {
      const res = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles],
      });
      const filePath = res[0].uri;
      const fileContent = await RNFS.readFile(filePath, 'utf8');

      const jsonData = await decryptKey(fileContent);

      if (moment(jsonData.end_date).isBefore(moment())) {
        return Alert.alert('Error', 'Expired key used');
      }

      updateSubscription({
        start_date: jsonData.start_date,
        end_date: jsonData.end_date,
        uniqueId: jsonData.uniqueId,
      });

      isSubscribed();
    } catch (error) {
      if (DocumentPicker.isCancel(error)) {
        console.log('User canceled the picker');
      } else {
        console.error('Failed to upgrade plan:', error);
        Alert.alert('Error', 'Invalid key used');
      }
    }
  };

  return (
    <View>
      <Modal
        animationType="slide"
        transparent={true}
        visible={!subscriptionObj}>
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={{...styles.modalTitle, color: 'black'}}>
              Please provide this Device ID to the developers to continue
              further
            </Text>
            <View
              style={{
                flexDirection: 'row',
                gap: 30,
                justifyContent: 'center',
              }}>
              <Text
                style={{
                  ...styles.modalTitle,
                  fontSize: 30,
                  marginTop: 20,
                  letterSpacing: 10,
                  color: '#E83030',
                }}>
                {deviceInfo?.uniqueId}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.buttoncomponent}
              onPress={handleGotIt}>
              <Text style={{color: 'white', textAlign: 'center', fontSize: 20}}>
                Got IT
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      {subscriptionObj && (
        <View
          style={{
            height: '100%',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Card
            style={{
              width: 400,
              height: 400,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 400,
            }}>
            <TouchableOpacity onPress={subscribeUsingKey}>
              <Image
                source={require('../../../assets/Icons/Single/cloud-computing.png')}
                style={{width: 200, height: 200, marginLeft: 15}}
              />
              <Text
                style={{
                  textAlign: 'center',
                  fontSize: 24,
                  color: 'black',
                  fontWeight: '600',
                }}>
                Upload Key
              </Text>
            </TouchableOpacity>
          </Card>
        </View>
      )}
    </View>
  );
};

export default SubcriptionScreen;

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    width: '40%',
    padding: 20,
    backgroundColor: '#FFF',
    borderRadius: 10,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  labelText: {
    fontSize: 18,
    color: 'black',
    fontWeight: '600',
  },
  itemContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderWidth: 1,
    borderRadius: 5,
    margin: 5,
  },
  buttoncomponent: {
    alignSelf: 'center',
    marginTop: moderateScaleVertical(40),
    borderWidth: 1,
    paddingVertical: 15,
    paddingHorizontal: 60,
    borderRadius: 6,
    backgroundColor: '#E83030',
    borderColor: '#E83030',
  },
});
