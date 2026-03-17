import {
  Alert,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
} from 'react-native';
import React, {useState, useCallback} from 'react';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import QRCodeScanner from 'react-native-qrcode-scanner';
import {RNCamera} from 'react-native-camera';

const QRCodeScannerComponent = () => {
  const navigation = useNavigation();
  const [isScannerActive, setIsScannerActive] = useState(true);

  const handleScan = e => {
    try {
      const data = JSON.parse(e.data);
      console.log('Scanned QR code data:', data);
      handleQRData(data);
    } catch (error) {
      Alert.alert('Error parsing QR code data' + `${error}`);
      console.error('Error parsing QR code data', error);
    }
  };

  const handleQRData = data => {
    if (data.id) {
      navigation.navigate('CatalogueProduct', {productId: data.id});
    } else {
      console.error('Invalid QR code data, missing product ID');
      Alert.alert('Invalid QR code data, missing product ID');
    }
  };

  useFocusEffect(
    useCallback(() => {
      setIsScannerActive(true);
    }, []),
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.navigate('QRScan')}
          style={styles.backButton}>
          <Image
            source={require('../../../assets/Icons/Form/Back.png')}
            style={styles.backIcon}
          />
        </TouchableOpacity>
        <Text style={styles.headerText}>QR Code Scanner</Text>
      </View>
      <View style={{marginTop: -400, marginLeft: -140}}>
        <QRCodeScanner
          onRead={handleScan}
          flashMode={RNCamera.Constants.FlashMode.on}
          showMarker={true}
          reactivate={true}
        />
      </View>
    </View>
  );
};

export default QRCodeScannerComponent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6fb',
  },
  header: {
    backgroundColor: '#fff',
    elevation: 5,
    height: 65,
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  backButton: {
    marginRight: 15,
  },
  backIcon: {
    height: 20,
    width: 20,
  },
  headerText: {
    color: '#202224',
    fontSize: 32,
    fontWeight: '400',
    letterSpacing: 1,
  },
  cameraStyle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -700,
    marginLeft: -140,
  },
  zeroContainer: {
    height: 0,
    flex: 0,
  },
  markerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  marker: {
    width: 300,
    height: 300,
    borderColor: 'green',
    borderWidth: 2,
    borderRadius: 10,
    overflow: 'hidden',
    position: 'relative',
  },
});
