import {ActivityIndicator, Modal, StyleSheet, Text, View} from 'react-native';
import React, {useContext, useEffect, useRef, useState} from 'react';
import XLSX from 'xlsx';
import RNFS from 'react-native-fs';

import DocumentPicker from 'react-native-document-picker';
import {TouchableOpacity} from 'react-native';
import {Image} from 'react-native';
import {
  moderateScale,
  moderateScaleVertical,
} from '../../styles/responsiveSize';
import Top from '../../components/Top';
import {useNavigation} from '@react-navigation/native';
import {BranchContext} from '../../context/BranchContext';
import QRCode from 'react-native-qrcode-svg';
import {captureRef} from 'react-native-view-shot';
import {LedgerContext} from '../../context/LedgerContext';
import {Card} from 'react-native-paper';
import {DatabaseContext} from '../../context/DatabaseContext';
const customDirectoryQRCodePath = '/data/user/0/com.demo/files/QR-Codes';

const ImportData = () => {
  const navigation = useNavigation();
  const {insertDataToDB, importLoading} = useContext(BranchContext);
  const {importDataFromFile, loading} = useContext(DatabaseContext);
  const {updateProductById} = useContext(LedgerContext);
  const qrRef: any = useRef();
  const [qrValue, setQrValue] = useState('');
  const [loadingText, setLoadingText] = useState(
    'Inserting Data! Please wait.',
  );

  const importExcelData = async filePath => {
    try {
      const data = await readExcelFile(filePath);
      await insertDataToDB(data, createQRCode);
    } catch (error) {
      console.error('Error importing data: ', error);
    }
  };

  // Function to read and parse the Excel file
  const readExcelFile = async filePath => {
    try {
      const fileData = await RNFS.readFile(filePath, 'base64');
      const workbook = XLSX.read(fileData, {type: 'base64'});
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const data = XLSX.utils.sheet_to_json(worksheet);
      return data;
    } catch (error) {
      console.error('Error reading Excel file: ', error);
    }
  };

  const pickExcelFile = async () => {
    try {
      const res = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles],
      });
      const filePath = res[0].uri;
      importExcelData(filePath);
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        console.log('User cancelled the picker');
      } else {
        console.error('Error picking document: ', err);
      }
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingText(prev => {
        switch (prev) {
          case 'Inserting Data! Please wait.':
            return 'Inserting Data! Please wait..';
          case 'Inserting Data! Please wait..':
            return 'Inserting Data! Please wait...';
          case 'Inserting Data! Please wait...':
            return 'Inserting Data! Please wait....';
          default:
            return 'Inserting Data! Please wait.';
        }
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  const createQRCode = async (allData: any) => {
    const qrData = JSON.stringify({...allData});
    await setQrValue(qrData);
    if (qrRef.current) {
      qrRef.current.toDataURL(async (data: any) => {
        const folderExists = await RNFS.exists(customDirectoryQRCodePath);
        if (!folderExists) {
          await RNFS.mkdir(customDirectoryQRCodePath);
        }
        const result = await captureRef(qrRef, {
          format: 'png',
          quality: 1,
          width: 350,
          height: 350,
        });
        const fileName = result.split('/').pop();
        const newPath = `${customDirectoryQRCodePath}/${fileName}-${allData.id}.png`;
        await RNFS.moveFile(result, newPath);
        const fileExists = await RNFS.exists(newPath);
        if (fileExists) {
          await updateProductById({
            qrImage: `file://${newPath}`,
            id: allData.id,
          });
          console.log('QR code image saved at: ', newPath);
          setQrValue('');
        } else {
          console.error('File not found after saving', newPath);
        }
      });
    } else {
      console.log('Cannot create QR code');
    }
  };

  return (
    <View>
      <View>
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
                source={require('../../../assets/Icons/Form/Back.png')}
                style={{
                  height: moderateScale(15),
                  width: moderateScale(15),
                  marginTop: moderateScaleVertical(5),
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
              Import Data From Excel
            </Text>
          </View>
        </View>
      </View>
      <View
        style={{
          marginTop: moderateScaleVertical(50),
          alignSelf: 'center',
          flexDirection: 'row',
          gap: 50,
        }}>
        <Card
          style={{
            width: 400,
            height: 400,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 400,
          }}>
          <TouchableOpacity onPress={pickExcelFile}>
            <Image
              source={require('../../../assets/Icons/Single/cloud-computing.png')}
              style={{width: 200, height: 200}}
            />
            <Text
              style={{
                textAlign: 'center',
                fontSize: 24,
                color: 'black',
                fontWeight: '600',
              }}>
              Upload from Excel
            </Text>
          </TouchableOpacity>
        </Card>
        <Card
          style={{
            width: 400,
            height: 400,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 400,
          }}>
          <TouchableOpacity onPress={importDataFromFile}>
            <Image
              source={require('../../../assets/Icons/Single/cloud-computing.png')}
              style={{width: 200, height: 200}}
            />
            <Text
              style={{
                textAlign: 'center',
                fontSize: 24,
                color: 'black',
                fontWeight: '600',
              }}>
              Upload from Backup
            </Text>
          </TouchableOpacity>
        </Card>
        <Modal
          animationType="slide"
          transparent={true}
          visible={importLoading || loading}
          onRequestClose={() => {}}>
          <View style={styles.modalBackground}>
            <ActivityIndicator size="large" color={'#fff'} />
            <Text style={{fontSize: 18, marginTop: 30, color: 'white'}}>
              {loadingText}
            </Text>
          </View>
        </Modal>
        {qrValue && (
          <View style={{position: 'absolute', zIndex: -10, top: 70, left: 50}}>
            <QRCode
              value={qrValue}
              size={200}
              getRef={c => (qrRef.current = c)}
            />
          </View>
        )}
      </View>
    </View>
  );
};

export default ImportData;

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
});
