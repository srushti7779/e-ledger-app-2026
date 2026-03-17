import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useContext, useEffect, useRef, useState} from 'react';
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
import RNFS from 'react-native-fs';
import Top from '../../components/Top';
import {Image} from 'react-native';
import {LedgerContext} from '../../context/LedgerContext';
import {Card} from 'react-native-paper';
import moment from 'moment';
import RNPrint from 'react-native-print';
import {captureRef} from 'react-native-view-shot';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import {SettingContext} from '../../context/SettingsContext';
import {OfficeContext} from '../../context/OfficeContext';
import ConfirmModal from '../../components/Modal/ConfirmModal';
import QRCode from 'react-native-qrcode-svg';
const customDirectoryQRCodePath = '/data/user/0/com.demo/files/QR-Codes';

const CatalogueProduct = () => {
  const router = useRoute();
  const {productId} = router.params;
  const navigation = useNavigation();
  const imageRef = useRef(null);
  const qrRef: any = useRef(null);
  const [qrValue, setQrValue] = useState('');
  const {handleProductById, productDetails, loading, updateProductById} =
    useContext(LedgerContext);
  const {getAllOffices, officeList} = useContext(OfficeContext);
  const {tokenData, getUserDetails} = useContext(SettingContext);

  const [modalVisible, setModalVisible] = useState<any>({visible: false});

  const openModal = () => {
    setModalVisible({visible: true, fn: {onSuccess: () => handleSubmit()}});
  };

  const closeModal = () => {
    setModalVisible({visible: false});
  };

  const printImage = async () => {
    if (imageRef.current) {
      try {
        const uri = await captureRef(imageRef.current, {
          format: 'jpg',
          quality: 1,
          result: 'tmpfile',
        });

        const pdfOptions = {
          html: `
                <html>
                  <body style="padding:0;margin:0;">
                    <img src="${uri}" style="width: 100%; height: auto;" />
                    <div style="width: 100%;display: flex;justify-content: center; align-items: center;gap:20px;flex-wrap:wrap;">
                      <p style="font-size: 30px;">Article - ${
                        productDetails?.article
                      } / </p>
                      <p style="font-size: 30px;">Fund - ${
                        productDetails?.fund
                      } / </p>
                      <p style="font-size: 30px;">Date - ${moment(
                        productDetails?.created_at,
                      ).format('DD/MM/YYYY')}</p>
                    </div>
                  </body>
                </html>

          `,
          fileName: 'catalogue_product',
          base64: false,
        };

        const pdf = await RNHTMLtoPDF.convert(pdfOptions);

        await RNPrint.print({filePath: pdf.filePath});
      } catch (error) {
        Alert.alert('Error', 'Failed to print image. Please try again.');
      }
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      getAllOffices();
      getUserDetails();
      if (productId) {
        handleProductById(productId);
      }
    }, [productId]),
  );

  function handleData(data: any) {
    if (!data) {
      return {};
    }
    return Object.fromEntries(
      Object.entries(data).filter(([key, value]) => !!value),
    );
  }

  const refactorDetails = productDetails && handleData(productDetails);

  const handleSubmit = async () => {
    const qrData = JSON.stringify({id: productDetails.id});
    setQrValue(qrData);
    await saveQRCode();
  };

  const saveQRCode = async () => {
    if (productDetails && qrRef.current) {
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
        const newPath = `${customDirectoryQRCodePath}/${
          fileName + '-' + productDetails.id
        }`;
        await RNFS.moveFile(result, newPath);
        const fileExists = await RNFS.exists(newPath);
        if (fileExists) {
          await updateProductById({
            qrImage: `file://${newPath}`,
            id: productDetails.id,
          });
          await handleProductById(productId);
          setModalVisible({visible: false});
        } else {
          console.error('File not found after saving', newPath);
        }
      });
    }
  };

  return (
    <View style={{backgroundColor: '#f4f6fb', height: '100%'}}>
      <ScrollView>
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
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('CatalogueLedgerDetails', {
                  branchId: productDetails?.main_branches_info_id,
                  ledgerId: productDetails?.app_ledgers_info_id,
                })
              }>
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
              {refactorDetails?.ledger_name}/{refactorDetails?.article}
            </Text>
          </View>
        </View>

        <View
          style={{
            position: 'absolute',
            top: 200,
            left: 200,
            zIndex: -10,
          }}>
          {qrValue && (
            <QRCode
              value={qrValue}
              size={200}
              getRef={c => (qrRef.current = c)}
            />
          )}
        </View>
        {loading ? (
          <ActivityIndicator />
        ) : (
          <Card
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: 'white',
              marginHorizontal: 35,
              marginVertical: 20,
              paddingVertical: 20,
            }}>
            {loading ? (
              <ActivityIndicator />
            ) : tokenData?.user_permission?.includes('READ') ? (
              <>
                <View
                  style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: 30,
                  }}>
                  {productDetails?.image && (
                    <Image
                      source={{
                        uri: productDetails.image,
                      }}
                      style={{
                        height: 300,
                        width: 400,
                        marginTop: moderateScaleVertical(5),
                      }}
                    />
                  )}
                  {productDetails?.qr_code && (
                    <View>
                      <Image
                        ref={imageRef}
                        source={{
                          uri: productDetails.qr_code,
                        }}
                        style={{
                          height: 100,
                          width: 100,
                          marginTop: moderateScaleVertical(5),
                        }}
                      />
                    </View>
                  )}
                  {productDetails && (
                    <View style={{...styles.container, position: 'relative'}}>
                      {productDetails.created_at && (
                        <View style={styles.row}>
                          <Text style={styles.cell}>1</Text>
                          <Text style={styles.cell}>Date of Procurement</Text>
                          <Text style={styles.cell}>
                            {moment(productDetails.created_at).format(
                              'DD/MM/YYYY',
                            )}
                          </Text>
                        </View>
                      )}
                      {productDetails.article && (
                        <View style={styles.row}>
                          <Text style={styles.cell}>2</Text>
                          <Text style={styles.cell}>Article</Text>
                          <Text style={styles.cell}>
                            {productDetails.article || '-'}
                          </Text>
                        </View>
                      )}
                      {productDetails.lp_number && (
                        <View style={styles.row}>
                          <Text style={styles.cell}>3</Text>
                          <Text style={styles.cell}>LP Number</Text>
                          <Text style={styles.cell}>
                            {productDetails.lp_number || '-'}
                          </Text>
                        </View>
                      )}
                      {productDetails.a_u && (
                        <View style={styles.row}>
                          <Text style={styles.cell}>4</Text>
                          <Text style={styles.cell}>A/U</Text>
                          <Text style={styles.cell}>
                            {productDetails.a_u || 0}
                          </Text>
                        </View>
                      )}
                      {productDetails.total && (
                        <View style={styles.row}>
                          <Text style={styles.cell}>5</Text>
                          <Text style={styles.cell}>Total</Text>
                          <Text style={styles.cell}>
                            {productDetails.total || 0}
                          </Text>
                        </View>
                      )}
                      {productDetails.un_servicable && (
                        <View style={styles.row}>
                          <Text style={styles.cell}>6</Text>
                          <Text style={styles.cell}>UnServicable</Text>
                          <Text style={styles.cell}>
                            {productDetails.un_servicable || 0}
                          </Text>
                        </View>
                      )}
                      {productDetails.servicable && (
                        <View style={styles.row}>
                          <Text style={styles.cell}>7</Text>
                          <Text style={styles.cell}>Servicable</Text>
                          <Text style={styles.cell}>
                            {productDetails.servicable || 0}
                          </Text>
                        </View>
                      )}
                      {productDetails.cost_per_piece && (
                        <View style={styles.row}>
                          <Text style={styles.cell}>8</Text>
                          <Text style={styles.cell}>Procument Price</Text>
                          <Text style={styles.cell}>
                            {productDetails.cost_per_piece || 0}
                          </Text>
                        </View>
                      )}
                      {productDetails.current_price && (
                        <View style={styles.row}>
                          <Text style={styles.cell}>9</Text>
                          <Text style={styles.cell}>Current Price</Text>
                          <Text style={styles.cell}>
                            {productDetails.current_price || 0}
                          </Text>
                        </View>
                      )}
                      {officeList
                        ?.filter(
                          column =>
                            productDetails.hasOwnProperty(column.name) &&
                            productDetails[column.name],
                        )
                        .map((column, index) => {
                          const {name, column_name} = column;
                          let value = productDetails[name];

                          if (name === 'total_cost') {
                            const total =
                              parseFloat(productDetails['total']) || 0;
                            const costPerPiece =
                              parseFloat(productDetails['cost_per_piece']) || 0;
                            value = (total * costPerPiece).toFixed(2);
                          }

                          const displayIndex = index + 10;

                          return (
                            <View style={styles.row} key={name}>
                              <Text style={styles.cell}>{displayIndex}</Text>
                              <Text style={styles.cell}>{column_name}</Text>
                              <Text style={styles.cell}>{value || '-'}</Text>
                            </View>
                          );
                        })}
                    </View>
                  )}
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    gap: 10,
                  }}>
                  {
                    tokenData?.user_permission?.includes('WRITE') && (
                      // !productDetails?.qr_code && (
                      <TouchableOpacity
                        style={styles.button}
                        onPress={() => openModal()}>
                        <Text style={styles.buttonText}>Generate QR</Text>
                      </TouchableOpacity>
                    )
                    // )
                  }
                  {productDetails?.qr_code && (
                    <TouchableOpacity
                      onPress={printImage}
                      style={styles.button}>
                      <Text style={styles.buttonText}>Print QR</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </>
            ) : (
              <Text style={{fontSize: 20, color: '#333', marginTop: 20}}>
                No Records
              </Text>
            )}
          </Card>
        )}
        {modalVisible && (
          <ConfirmModal modalVisible={modalVisible} closeModal={closeModal} />
        )}
      </ScrollView>
    </View>
  );
};

export default CatalogueProduct;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    width: 800,
  },
  cell: {
    flex: 1,
    fontWeight: '700',
    fontSize: 20,
    color: 'black',
    textAlign: 'center',
  },
  button: {
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    backgroundColor: '#E83030',
    width: 200,
    alignSelf: 'center',
    marginTop: 40,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
