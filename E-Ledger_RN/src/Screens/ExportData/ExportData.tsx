import {Modal, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import {DatabaseContext} from '../../context/DatabaseContext';
import {
  moderateScale,
  moderateScaleVertical,
} from '../../styles/responsiveSize';
import Top from '../../components/Top';
import {Image} from 'react-native';
import {ActivityIndicator, Card} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';

const ExportData = () => {
  const {exportDataToFile, exportDataToExcel, exportLoading} =
    useContext(DatabaseContext);
  const [loadingText, setLoadingText] = useState(
    'Exporting Data! Please wait.',
  );
  const navigation = useNavigation();

  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingText(prev => {
        switch (prev) {
          case 'Exporting Data! Please wait.':
            return 'Exporting Data! Please wait..';
          case 'Exporting Data! Please wait..':
            return 'Exporting Data! Please wait...';
          case 'Exporting Data! Please wait...':
            return 'Exporting Data! Please wait....';
          default:
            return 'Exporting Data! Please wait.';
        }
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);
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
              Export Data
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
          <TouchableOpacity onPress={exportDataToFile}>
            <Image
              source={require('../../../assets/Icons/Single/cloud-computing2.png')}
              style={{width: 200, height: 200}}
            />
            <Text
              style={{
                textAlign: 'center',
                fontSize: 24,
                color: 'black',
                fontWeight: '600',
              }}>
              Export to JSON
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
          <TouchableOpacity onPress={exportDataToExcel}>
            <Image
              source={require('../../../assets/Icons/Single/cloud-computing2.png')}
              style={{width: 200, height: 200}}
            />
            <Text
              style={{
                textAlign: 'center',
                fontSize: 24,
                color: 'black',
                fontWeight: '600',
              }}>
              Export to Excel
            </Text>
          </TouchableOpacity>
        </Card>
      </View>
      <Modal
        animationType="slide"
        transparent={true}
        visible={exportLoading}
        onRequestClose={() => {}}>
        <View style={styles.modalBackground}>
          <ActivityIndicator size="large" color={'#fff'} />
          <Text style={{fontSize: 18, marginTop: 30, color: 'white'}}>
            {loadingText}
          </Text>
        </View>
      </Modal>
    </View>
  );
};

export default ExportData;

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
});
