import {StyleSheet, Text, View} from 'react-native';
import React, {useContext, useEffect, useRef, useState} from 'react';
import {
  moderateScale,
  moderateScaleVertical,
} from '../../styles/responsiveSize';
import Top from '../../components/Top';
import {TouchableOpacity} from 'react-native';
import {Image} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {ScrollView} from 'react-native';
import {Card, TextInput} from 'react-native-paper';
import {Formik} from 'formik';
import {launchCamera} from 'react-native-image-picker';
import RNFS from 'react-native-fs';
import {captureRef} from 'react-native-view-shot';
import {LedgerContext} from '../../context/LedgerContext';
import CustomSelect from '../../components/Forms/CustomSelect';
import {BranchContext} from '../../context/BranchContext';
import DatePicker from 'react-native-date-picker';
import moment from 'moment';
import QRCode from 'react-native-qrcode-svg';
import {SettingContext} from '../../context/SettingsContext';
import {FUND_TYPE_OPTIONS} from '../../Constants/Constants';

const customDirectoryPath = '/data/user/0/com.demo/files/Images From Demo';
const customDirectoryQRCodePath = '/data/user/0/com.demo/files/QR-Codes';

const QRCodeGenerator = () => {
  const navigation = useNavigation();
  const qrRef: any = useRef(null);
  const [imageUri, setImageUri] = useState(null);
  const [qrImageUri, setQRImageUri] = useState(null);
  const [qrValue, setQrValue] = useState('');
  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);
  const {handleAddProductFromQR, updateProductById} = useContext(LedgerContext);
  const {
    handleBranchesList,
    branchesList,
    handleBranchesDetails,
    branchDetails,
  } = useContext(BranchContext);
  const {tokenData, getUserDetails} = useContext(SettingContext);

  const handleCaptureImage = () => {
    launchCamera(
      {mediaType: 'photo', saveToPhotos: true},
      async (response: any) => {
        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response.error) {
          console.log('ImagePicker Error: ', response.error);
        } else if (response.assets && response.assets.length > 0) {
          const {uri} = response.assets[0];
          await saveImageLocally(uri);
        } else {
          console.log('No assets returned from image picker');
        }
      },
    );
  };

  const saveImageLocally = async (uri: any) => {
    try {
      const dirExists = await RNFS.exists(customDirectoryPath);
      if (!dirExists) {
        await RNFS.mkdir(customDirectoryPath);
      }
      const fileName = uri.split('/').pop();
      const newPath = `${customDirectoryPath}/${fileName}`;
      await RNFS.moveFile(uri, newPath);
      const fileExists = await RNFS.exists(newPath);
      if (fileExists) {
        setImageUri(`file://${newPath}` as any);
      } else {
        console.error('File not found after saving', newPath);
      }
    } catch (error) {
      console.error('Error saving image locally', error);
    }
  };

  useEffect(() => {
    getUserDetails();
    handleBranchesList();
  }, [navigation]);

  const handleSubmit = async (values: any, {resetForm}) => {
    const appUserInfoId = tokenData.id;
    const newvalues = {
      app_user_info_id: appUserInfoId,
      ...values,
    };

    const replaceEmptyWithNull = obj => {
      for (const key in obj) {
        if (obj.hasOwnProperty(key) && obj[key] === '') {
          obj[key] = null;
        }
      }
      return obj;
    };

    const updatedValues = replaceEmptyWithNull(newvalues);
    const newId = await handleAddProductFromQR(updatedValues);
    const qrData = JSON.stringify({id: newId});
    setQrValue(qrData);
    if (newId) {
      await saveQRCode(newId, values, resetForm);
      setImageUri('');
    }
  };

  const saveQRCode = async (id: number, values: any, resetForm: any) => {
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
        const newPath = `${customDirectoryQRCodePath}/${fileName + '-' + id}`;
        await RNFS.moveFile(result, newPath);
        const fileExists = await RNFS.exists(newPath);
        if (fileExists) {
          await updateProductById({
            qrImage: `file://${newPath}`,
            id: id,
          });
          setQRImageUri(`file://${newPath}` as any);
          navigation.navigate('CatalogueLedgerDetails', {
            ledgerId: values.app_ledgers_info_id,
            branchId: values.main_branches_info_id,
          });
          setQRImageUri('');
          resetForm();
          navigation.navigate('CatalogueProduct', {productId: id});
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
          {/* Header */}
          <View
            style={{
              backgroundColor: '#fff',
              elevation: 5,
              height: moderateScaleVertical(65),
              borderBottomLeftRadius: 5,
              borderBottomRightRadius: 5,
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
            <TouchableOpacity onPress={() => navigation.goBack()}>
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
              QR Code Generator
            </Text>
          </View>
        </View>
        <View style={{position: 'absolute', top: 200, left: 200, zIndex: -1}}>
          {qrValue && (
            <QRCode
              value={qrValue}
              size={200}
              getRef={c => (qrRef.current = c)}
            />
          )}
        </View>
        <View style={{margin: 20}}>
          <Card style={{backgroundColor: 'white'}}>
            <Formik
              enableReinitialize
              initialValues={{
                main_branches_info_id: '',
                app_ledgers_info_id: '',
                article: '',
                lp_number: '',
                created_at: '',
                fund: '',
                qr_code: '',
                image: imageUri || '',
              }}
              onSubmit={handleSubmit}>
              {({
                handleChange,
                handleBlur,
                handleSubmit,
                values,
                touched,
                errors,
                setFieldValue,
              }) => (
                <View style={{margin: 40}}>
                  <View style={{flex: 1, alignItems: 'center'}}>
                    {imageUri ? (
                      <Image source={{uri: imageUri}} style={styles.image} />
                    ) : (
                      <TouchableOpacity
                        onPress={handleCaptureImage}
                        style={{
                          width: 100,
                          height: 100,
                          backgroundColor: '#00000010',
                          borderRadius: 100,
                          flex: 1,
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}>
                        <Text>Capture Image</Text>
                      </TouchableOpacity>
                    )}
                    {(values.image || imageUri) && (
                      <TouchableOpacity
                        onPress={handleCaptureImage}
                        style={{
                          backgroundColor: '#00000010',
                          borderRadius: 20,
                          flex: 1,
                          justifyContent: 'center',
                          alignItems: 'center',
                          padding: 10,
                        }}>
                        <Text>Take Again</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                  <View
                    style={{
                      flex: 1,
                      flexDirection: 'row',
                      gap: 20,
                      width: '100%',
                    }}>
                    <View style={{width: '50%', marginTop: 20}}>
                      <View style={{width: moderateScale(200)}}>
                        <Text style={styles.labelText}>Select Branch</Text>
                        <CustomSelect
                          options={(branchesList || []).map(item => ({
                            label: item.name,
                            value: item.id,
                          }))}
                          onChange={(val: any) => {
                            setFieldValue('main_branches_info_id', val);
                            handleBranchesDetails(val as number);
                          }}
                        />
                        {errors.main_branches_info_id &&
                          touched.main_branches_info_id && (
                            <Text style={styles.errorText}>
                              {errors.main_branches_info_id}
                            </Text>
                          )}
                      </View>
                    </View>
                    <View style={{width: '50%', marginTop: 20}}>
                      <View style={{width: moderateScale(200)}}>
                        <Text style={styles.labelText}>Select Ledger</Text>
                        <CustomSelect
                          options={(branchDetails?.ledgers || []).map(item => ({
                            label: item.name,
                            value: item.id,
                          }))}
                          onChange={(val: any) =>
                            setFieldValue('app_ledgers_info_id', val)
                          }
                        />
                        {errors.app_ledgers_info_id &&
                          touched.app_ledgers_info_id && (
                            <Text style={styles.errorText}>
                              {errors.app_ledgers_info_id}
                            </Text>
                          )}
                      </View>
                    </View>
                  </View>
                  <View
                    style={{
                      flex: 1,
                      flexDirection: 'row',
                      gap: 20,
                      width: '100%',
                    }}>
                    <View style={{width: '50%', marginTop: 20}}>
                      <Text style={styles.labelText}>Product Name</Text>
                      <TextInput
                        style={styles.input}
                        placeholder="Enter a Name"
                        onChangeText={handleChange('article')}
                        onBlur={handleBlur('article')}
                        value={values.article}
                        mode="outlined"
                      />
                      {errors.article && touched.article && (
                        <Text style={styles.errorText}>{errors.article}</Text>
                      )}
                    </View>
                    <View style={{width: '50%', marginTop: 20}}>
                      <Text style={styles.labelText}>Procure Date</Text>
                      <TouchableOpacity onPress={() => setOpen(true)}>
                        <Text style={styles.textInput}>
                          {values.created_at
                            ? moment(values.created_at).format('DD/MM/YYYY')
                            : 'Select a Date'}
                        </Text>
                      </TouchableOpacity>
                      <DatePicker
                        modal
                        mode="date"
                        open={open}
                        date={date}
                        onConfirm={date => {
                          setOpen(false);
                          setDate(date);
                          setFieldValue('created_at', new Date(date));
                        }}
                        onCancel={() => {
                          setOpen(false);
                        }}
                      />
                    </View>
                  </View>
                  <View
                    style={{
                      flex: 1,
                      flexDirection: 'row',
                      gap: 20,
                      width: '100%',
                    }}>
                    <View style={{width: '50%', marginTop: 20}}>
                      <Text style={styles.labelText}>LP Number</Text>
                      <TextInput
                        style={styles.input}
                        placeholder="Enter a LP Number"
                        onChangeText={handleChange('lp_number')}
                        onBlur={handleBlur('lp_number')}
                        value={values.lp_number}
                        mode="outlined"
                      />
                      {errors.lp_number && touched.lp_number && (
                        <Text style={styles.errorText}>{errors.lp_number}</Text>
                      )}
                    </View>
                    <View style={{width: '50%', marginTop: 20}}>
                      <Text style={styles.labelText}>Fund</Text>
                      <CustomSelect
                        options={FUND_TYPE_OPTIONS}
                        onChange={(val: any) => setFieldValue('fund', val)}
                      />
                      {errors.fund && touched.fund && (
                        <Text style={styles.errorText}>{errors.fund}</Text>
                      )}
                    </View>
                  </View>
                  {tokenData?.user_permission?.includes('WRITE') && (
                    <View
                      style={{width: 200, alignSelf: 'center', marginTop: 20}}>
                      <TouchableOpacity
                        onPress={handleSubmit}
                        style={styles.button}>
                        <Text style={styles.buttonText}>Add New</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              )}
            </Formik>
          </Card>
        </View>
      </ScrollView>
    </View>
  );
};

export default QRCodeGenerator;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderBlockColor: 'black',
    height: '100%',
    backgroundColor: '#FFFFFF80',
  },
  image: {
    width: 200,
    height: 200,
    marginVertical: 10,
  },
  innderContainer: {
    marginTop: 20,
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    gap: 20,
  },
  innerDiv: {
    height: 600,
    marginVertical: 'auto',
  },
  card: {
    marginHorizontal: 'auto',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 50,
    paddingRight: 50,
    paddingTop: 100,
    paddingBottom: 100,
    margin: 'auto',
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
  },
  titleText: {
    fontSize: 32,
    color: 'black',
    fontWeight: '700',
    textShadowColor: 'black',
    textShadowOffset: {width: 10, height: 10},
    fontFamily: 'NunitoSans-Regular',
    textAlign: 'center',
  },
  subTitleText: {
    fontSize: 18,
    marginTop: 5,
    marginBottom: 30,
    color: '#202224AA',
  },
  labelText: {
    fontSize: 20,
    marginBottom: 10,
    color: '#202224',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    width: '100%',
  },
  textInput: {
    color: '#000',
    fontSize: 15,
    paddingVertical: 15,
    paddingLeft: 10,
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#00000080',
    borderRadius: 5,
    width: '100%',
    height: 55,
  },
  button: {
    marginTop: 15,
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    backgroundColor: '#E83030',
    width: 200,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  errorText: {
    color: 'red',
    marginBottom: 5,
  },
});
