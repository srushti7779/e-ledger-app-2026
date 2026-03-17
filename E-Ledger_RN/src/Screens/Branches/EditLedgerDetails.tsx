import {ActivityIndicator, StyleSheet, Text, View} from 'react-native';
import React, {useContext, useEffect, useRef, useState} from 'react';
import {ScrollView} from 'react-native';
import {
  moderateScale,
  moderateScaleVertical,
} from '../../styles/responsiveSize';
import Top from '../../components/Top';
import {TouchableOpacity} from 'react-native';
import {Image} from 'react-native';
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {BranchContext} from '../../context/BranchContext';
import {Card, TextInput} from 'react-native-paper';
import {Formik} from 'formik';
import {launchCamera} from 'react-native-image-picker';
import RNFS from 'react-native-fs';
import {LedgerContext} from '../../context/LedgerContext';
import AddFieldModal from '../../components/Modal/AddFieldModal';
import {SettingContext} from '../../context/SettingsContext';
import CustomSelect from '../../components/Forms/CustomSelect';
import {FUND_TYPE_OPTIONS} from '../../Constants/Constants';
import DatePicker from 'react-native-date-picker';
import {OfficeContext} from '../../context/OfficeContext';
import CustomMultiSelect from '../../components/Forms/CustomMultiSelect';
import moment from 'moment';

const customDirectoryPath = '/data/user/0/com.demo/files/Images From Demo';
const customDirectoryQRCodePath = '/data/user/0/com.demo/files/QR-Codes';

const EditLedgerDetails = () => {
  const navigation = useNavigation();
  const router = useRoute();
  const {ledgerId, branchId, productId} = router.params;
  const [modalVisible, setModalVisible] = useState<any>({visibel: false});
  const {tokenData, getUserDetails} = useContext(SettingContext);
  const {getAllOffices, officeList} = useContext(OfficeContext);
  const [addedFields, setAddedFields] = useState<any>();
  const [fieldsData, setFieldsData] = useState<any>({});
  const [matchedOfficeNames, setMatchOfficeName] = useState<any>([]);
  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);

  const [imageUri, setImageUri] = useState(null);
  const {
    handleLedgerDetails,
    ledgerDetails,
    loading,
    getProductById,
    productDetails,
  } = useContext(BranchContext);
  const {handleUpdateProduct} = useContext(LedgerContext);

  const [totalValue, setTotalValue] = useState<number>(productDetails?.total);

  const handleCaptureImage = () => {
    launchCamera(
      {mediaType: 'photo', saveToPhotos: true},
      async (response: any) => {
        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response.error) {
          console.log('ImagePicker Error: ', response.error);
        } else {
          const {uri} = response.assets[0];
          await saveImageLocally(uri);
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
        console.log('File successfully saved to', newPath);
        setImageUri(`file://${newPath}` as any);
      } else {
        console.error('File not found after saving', newPath);
      }
    } catch (error) {
      console.error('Error saving image locally', error);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      getUserDetails();
      getAllOffices();
      if (ledgerId) {
        handleLedgerDetails(ledgerId);
      }
      if (productId && branchId && ledgerId) {
        getProductById({id: productId, branchId, ledgerId});
      }
    }, [ledgerId, branchId, productId, navigation]),
  );

  const handleSubmit = async (values: any, {resetForm}) => {
    const newvalues = {
      id: productId,
      app_user_info_id: tokenData.id,
      main_branches_info_id: branchId,
      app_ledgers_info_id: ledgerId,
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
    await handleUpdateProduct(updatedValues);
    resetForm();
    setImageUri(null);
    navigation.navigate('LedgerDetails', {ledgerId, branchId});
  };

  const fieldValues =
    productDetails &&
    addedFields?.reduce((acc: any, item: any) => {
      acc[item.name] = fieldsData[item.name] || productDetails[item.name] || '';
      return acc;
    }, {});

  useEffect(() => {
    if (productDetails) {
      setAddedFields(
        (officeList || [])?.filter(
          column =>
            productDetails?.hasOwnProperty(column.name) &&
            productDetails[column.name],
        ),
      );
    }

    if (productDetails && officeList) {
      const list = officeList
        .filter(
          column =>
            productDetails?.hasOwnProperty(column.name) &&
            productDetails[column.name],
        )
        .map(column => column.name);
      setMatchOfficeName(list);
    }
  }, [productDetails, officeList]);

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
            <TouchableOpacity onPress={() => navigation.navigate('Branches')}>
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
              Branch/{ledgerDetails?.name}/Ledger/
              {ledgerDetails?.ledgers && ledgerDetails.ledgers[0].name}
            </Text>
          </View>
        </View>
        <View style={{margin: 20}}>
          {loading ? (
            <ActivityIndicator />
          ) : (
            <Card style={{backgroundColor: 'white'}}>
              <Formik
                enableReinitialize
                initialValues={{
                  article: productDetails?.article || '',
                  lp_number: productDetails?.lp_number || '',
                  fund: productDetails?.fund || '',
                  a_u: productDetails?.a_u || '',
                  total: productDetails?.total || '',
                  un_servicable: productDetails?.un_servicable || '',
                  servicable: productDetails?.servicable || '',
                  remark: productDetails?.remark || '',
                  qr_code: productDetails?.qr_code || '',
                  image: productDetails?.image || imageUri || '',
                  cost_per_piece: productDetails?.cost_per_piece || '',
                  current_price: productDetails?.current_price || '',
                  created_at: productDetails?.created_at || date || '',
                  ...fieldValues,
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
                }) => {
                  const calculateTotalValue = fields => {
                    return Object.keys(fieldValues || {}).reduce(
                      (total, key) => {
                        const val = fields[key];
                        const num = parseFloat(val);
                        return total + (isNaN(num) ? 0 : num);
                      },
                      0,
                    );
                  };

                  const handleFieldChange = (name, val) => {
                    setFieldsData(oldValue => {
                      const newFieldData = {
                        ...oldValue,
                        [name]: val,
                      };
                      const newTotalValue = calculateTotalValue(newFieldData);
                      setTotalValue(newTotalValue);
                      setFieldValue('total', `${newTotalValue}`);
                      return newFieldData;
                    });
                    handleChange(name)(val);
                  };

                  return (
                    <View style={{margin: 40}}>
                      <View style={{flex: 1, alignItems: 'center'}}>
                        {values.image || imageUri ? (
                          <Image
                            source={{uri: values.image || imageUri}}
                            style={styles.image}
                          />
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
                            <Text>Replace Image</Text>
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
                          <Text style={styles.labelText}>Article</Text>
                          <TextInput
                            style={styles.input}
                            placeholder="Enter a Article Name"
                            onChangeText={val =>
                              handleFieldChange('article', val)
                            }
                            onBlur={handleBlur('article')}
                            value={values.article}
                            mode="outlined"
                          />
                          {errors.article && touched.article && (
                            <Text style={styles.errorText}>
                              {errors.article}
                            </Text>
                          )}
                        </View>
                        <View style={{width: '50%', marginTop: 20}}>
                          <Text style={styles.labelText}>LP Number</Text>
                          <TextInput
                            style={styles.input}
                            placeholder="Enter a LP Number"
                            onChangeText={val =>
                              handleFieldChange('lp_number', val)
                            }
                            onBlur={handleBlur('lp_number')}
                            value={values.lp_number}
                            mode="outlined"
                          />
                          {errors.lp_number && touched.lp_number && (
                            <Text style={styles.errorText}>
                              {errors.lp_number}
                            </Text>
                          )}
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
                          <Text style={styles.labelText}>Procument Price</Text>
                          <TextInput
                            style={styles.input}
                            placeholder="Enter a value"
                            onChangeText={val =>
                              handleFieldChange('cost_per_piece', val)
                            }
                            onBlur={handleBlur('cost_per_piece')}
                            value={values.cost_per_piece}
                            mode="outlined"
                          />
                          {errors.cost_per_piece && touched.cost_per_piece && (
                            <Text style={styles.errorText}>
                              {errors.cost_per_piece}
                            </Text>
                          )}
                        </View>
                        <View style={{width: '50%', marginTop: 20}}>
                          <Text style={styles.labelText}>Current Price</Text>
                          <TextInput
                            style={styles.input}
                            placeholder="Enter a value"
                            onChangeText={val =>
                              handleFieldChange('current_price', val)
                            }
                            onBlur={handleBlur('current_price')}
                            value={values.current_price}
                            mode="outlined"
                          />
                          {errors.current_price && touched.current_price && (
                            <Text style={styles.errorText}>
                              {errors.current_price}
                            </Text>
                          )}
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
                          <Text style={styles.labelText}>A/U</Text>
                          <TextInput
                            style={styles.input}
                            placeholder="Enter a value"
                            onChangeText={val => handleFieldChange('a_u', val)}
                            onBlur={handleBlur('a_u')}
                            value={values.a_u}
                            mode="outlined"
                          />
                          {errors.a_u && touched.a_u && (
                            <Text style={styles.errorText}>{errors.a_u}</Text>
                          )}
                        </View>
                        <View style={{width: '50%', marginTop: 20}}>
                          <Text style={styles.labelText}>Fund</Text>
                          <CustomSelect
                            options={FUND_TYPE_OPTIONS}
                            onChange={val => setFieldValue('fund', val)}
                            fieldValue={values.fund}
                          />
                          {errors.fund && touched.fund && (
                            <Text style={styles.errorText}>{errors.fund}</Text>
                          )}
                        </View>
                      </View>
                      <View
                        style={{
                          marginTop: 20,
                        }}>
                        <Text style={styles.labelText}>Select Sections</Text>
                        <CustomMultiSelect
                          options={(officeList || [])?.map(item => ({
                            label: item.column_name,
                            value: item.name,
                          }))}
                          onChange={val => {
                            setFieldValue('offices', val.join(','));
                            const selectedItems = val.map(v =>
                              officeList.find(item => item.name === v),
                            );
                            setAddedFields(selectedItems);
                          }}
                          fieldValue={matchedOfficeNames}
                        />
                      </View>
                      <View
                        style={{
                          flex: 1,
                          flexDirection: 'row',
                          flexWrap: 'wrap',
                          gap: 18,
                          width: '100%',
                          marginTop: 20,
                        }}>
                        {addedFields?.map(item => (
                          <View key={item.name} style={{width: '48%'}}>
                            <Text style={styles.labelText}>
                              {item.column_name}
                            </Text>
                            <TextInput
                              style={styles.input}
                              placeholder="Enter a Value"
                              onChangeText={val =>
                                handleFieldChange(item.name, val)
                              }
                              onBlur={handleBlur(item.name)}
                              value={values[item.name]}
                              mode="outlined"
                            />
                          </View>
                        ))}
                      </View>
                      <View
                        style={{
                          flex: 1,
                          flexDirection: 'row',
                          gap: 20,
                          width: '100%',
                        }}>
                        <View style={{width: '50%', marginTop: 20}}>
                          <Text style={styles.labelText}>Total</Text>
                          <TextInput
                            style={styles.input}
                            placeholder="Enter a value"
                            onChangeText={val =>
                              handleFieldChange('total', val)
                            }
                            onBlur={handleBlur('total')}
                            value={values.total}
                            mode="outlined"
                          />
                          {errors.total && touched.total && (
                            <Text style={styles.errorText}>{errors.total}</Text>
                          )}
                        </View>
                        <View style={{width: '50%', marginTop: 20}}>
                          <Text style={styles.labelText}>UNSV</Text>
                          <TextInput
                            style={styles.input}
                            placeholder="Enter a value"
                            onChangeText={val =>
                              handleFieldChange('un_servicable', val)
                            }
                            onBlur={handleBlur('un_servicable')}
                            value={values.un_servicable}
                            mode="outlined"
                          />
                          {errors.un_servicable && touched.un_servicable && (
                            <Text style={styles.errorText}>
                              {errors.un_servicable}
                            </Text>
                          )}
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
                          <Text style={styles.labelText}>Servicable</Text>
                          <TextInput
                            style={styles.input}
                            placeholder="Enter a value"
                            onChangeText={val =>
                              handleFieldChange('servicable', val)
                            }
                            onBlur={handleBlur('servicable')}
                            value={values.servicable}
                            mode="outlined"
                          />
                          {errors.servicable && touched.servicable && (
                            <Text style={styles.errorText}>
                              {errors.servicable}
                            </Text>
                          )}
                        </View>
                        <View style={{width: '50%', marginTop: 20}}>
                          <Text style={styles.labelText}>Remark</Text>
                          <TextInput
                            style={styles.input}
                            placeholder="Enter a value"
                            onChangeText={val =>
                              handleFieldChange('remark', val)
                            }
                            onBlur={handleBlur('remark')}
                            value={values.remark}
                            mode="outlined"
                          />
                          {errors.remark && touched.remark && (
                            <Text style={styles.errorText}>
                              {errors.remark}
                            </Text>
                          )}
                        </View>
                      </View>
                      {tokenData?.user_permission?.includes('UPDATE') && (
                        <View
                          style={{
                            width: 200,
                            alignSelf: 'center',
                            marginTop: 20,
                          }}>
                          <TouchableOpacity
                            onPress={handleSubmit}
                            style={styles.button}
                            type="submit">
                            <Text style={styles.buttonText}>Update</Text>
                          </TouchableOpacity>
                        </View>
                      )}
                    </View>
                  );
                }}
              </Formik>
            </Card>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default EditLedgerDetails;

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
});
