import {Alert, Modal, StyleSheet, Text, TextInput, View} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import {ScrollView} from 'react-native';
import {
  moderateScale,
  moderateScaleVertical,
} from '../../styles/responsiveSize';
import Top from '../../components/Top';
import {TouchableOpacity} from 'react-native';
import {Image} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import Datepicker from '../../components/Datepicker';
import OfficeData from '../../components/OfficeData';
import {OfficeContext} from '../../context/OfficeContext';
import moment from 'moment';
import CustomQueryModal from '../../components/Modal/CustomQueryModal';
import {SettingContext} from '../../context/SettingsContext';

const RegimentTable = () => {
  const navigation = useNavigation();
  const router = useRoute();
  const {cellId, officeId} = router.params;
  const [selectedDates, setSelectedDates] = useState<string[]>([]);
  const [dates, setDates] = useState<string[]>([]);
  const [selectedQuery, setSelectedQuery] = useState<any>('');
  const [fieldModal, setFieldModal] = useState({visible: false});
  const [conditionModal, setConditionModal] = useState({visible: false});
  const [queryValue, setQueryValue] = useState(0);

  const {officeDetails, getOfficeDetails} = useContext(OfficeContext);
  const {tokenData, getUserDetails} = useContext(SettingContext);

  const queryRows = cell => [
    {label: 'Article', value: 'article'},
    {label: 'Total Number', value: cell},
    {label: 'Servicable', value: 'servicable'},
    {label: 'Un-Servicable', value: 'un_servicable'},
  ];

  const conditionRows = [
    {label: '<', value: '<'},
    {label: '>', value: '>'},
    {label: '=', value: '='},
    {label: '!=', value: '<>'},
  ];

  useEffect(() => {
    getUserDetails();
    if (cellId && officeId) {
      getOfficeDetails(cellId, officeId);
    }
  }, [cellId, officeId]);

  const [updatemodal, setupdatemodal] = useState(false);
  const [date, setdate] = useState(false);
  const updatemodalfn = () => {
    return (
      <Modal
        visible={updatemodal}
        onRequestClose={() => {
          setupdatemodal(!setupdatemodal);
        }}
        transparent={true}>
        <View
          style={{
            backgroundColor: '#fff',
            height: moderateScaleVertical(296),
            width: moderateScale(173),
            alignSelf: 'center',
            marginTop: moderateScaleVertical(257),
            borderRadius: 20,
          }}>
          <View
            style={{
              marginLeft: moderateScale(10),
              marginRight: moderateScale(10),
              marginTop: moderateScaleVertical(20),
            }}>
            {/* Header */}
            <View>
              <Text style={{color: '#202224', fontWeight: '700', fontSize: 18}}>
                Select Filter
              </Text>
            </View>
            {/* Field */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                gap: 20,
                marginTop: moderateScaleVertical(25),
              }}>
              <View
                style={{
                  borderWidth: 1,
                  width: moderateScale(75),
                  height: moderateScaleVertical(30),
                  borderRadius: 20,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderColor: '#979696',
                }}>
                <Text style={{color: 'black'}}>Field</Text>
              </View>
              <TouchableOpacity
                onPress={() =>
                  setFieldModal({visible: true, rows: queryRows(cellId)})
                }>
                <View
                  style={{
                    borderWidth: 1,
                    width: moderateScale(75),
                    height: moderateScaleVertical(30),
                    borderRadius: 20,
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'row',
                    borderColor: '#979696',
                  }}>
                  <Text style={{color: 'black'}}>
                    {fieldModal.label || 'Select Field'}
                  </Text>
                </View>
              </TouchableOpacity>
              {fieldModal.visible && (
                <CustomQueryModal
                  setModalVisible={setFieldModal}
                  modalVisible={fieldModal}
                  closeModal={() => setFieldModal({visible: false})}
                />
              )}
            </View>
            {/* Condition */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                gap: 20,
                marginTop: moderateScaleVertical(18),
              }}>
              <View
                style={{
                  borderWidth: 1,
                  width: moderateScale(75),
                  height: moderateScaleVertical(30),
                  borderRadius: 20,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderColor: '#979696',
                }}>
                <Text style={{color: 'black'}}>Condition</Text>
              </View>
              <TouchableOpacity
                onPress={() =>
                  setConditionModal({visible: true, rows: conditionRows})
                }>
                <View
                  style={{
                    borderWidth: 1,
                    width: moderateScale(75),
                    height: moderateScaleVertical(30),
                    borderRadius: 20,
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'row',
                    borderColor: '#979696',
                  }}>
                  <Text style={{color: 'black'}}>
                    {conditionModal.value || 'Select Condition'}
                  </Text>
                </View>
              </TouchableOpacity>
              {conditionModal.visible && (
                <CustomQueryModal
                  setModalVisible={setConditionModal}
                  modalVisible={conditionModal}
                  closeModal={() => setConditionModal({visible: false})}
                />
              )}
            </View>
            {/* Value */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                gap: 20,
                marginTop: moderateScaleVertical(18),
              }}>
              <View
                style={{
                  borderWidth: 1,
                  width: moderateScale(75),
                  height: moderateScaleVertical(30),
                  borderRadius: 20,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderColor: '#979696',
                }}>
                <Text style={{color: 'black'}}>Value</Text>
              </View>
              <View
                style={{
                  borderWidth: 1,
                  width: moderateScale(75),
                  height: moderateScaleVertical(30),
                  borderRadius: 20,
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'row',
                  borderColor: '#979696',
                }}>
                <TextInput
                  placeholder="Enter Value"
                  placeholderTextColor="#000"
                  value={queryValue}
                  onChangeText={val => setQueryValue(val)}
                  style={{padding: moderateScaleVertical(5), color: 'black'}}
                />
              </View>
            </View>
            {/* Button */}
            <View style={styles.buttoncomponent}>
              <View>
                <TouchableOpacity
                  onPress={() => {
                    if (
                      queryValue &&
                      fieldModal.value &&
                      conditionModal.value
                    ) {
                      if (cellId === fieldModal.value) {
                        setSelectedQuery(
                          ` AND ${'app_product_info.' + fieldModal.value} ${
                            conditionModal.value
                          } ${queryValue}`,
                        );
                      } else {
                        setSelectedQuery(
                          ` ${'app_product_info.' + cellId} IS NOT NULL AND ${
                            'app_product_info.' + fieldModal.value
                          } ${conditionModal.value} ${queryValue}`,
                        );
                      }
                    }
                    setupdatemodal(false);
                  }}
                  style={{alignItems: 'center'}}>
                  <Text
                    style={{
                      color: 'red',
                      fontWeight: '700',
                      paddingTop: moderateScaleVertical(8),
                    }}>
                    Apply Filter
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    );
  };

  const datefn = () => {
    return (
      <Modal
        visible={date}
        onRequestClose={() => {
          setdate(!setdate);
        }}
        transparent={true}>
        <View
          style={{
            backgroundColor: '#fff',
            height: moderateScaleVertical(298),
            width: moderateScale(173),
            alignSelf: 'center',
            marginTop: moderateScaleVertical(252),
            borderRadius: 20,
          }}>
          <Datepicker setSelectedDate={setSelectedDates} />
        </View>
        <View
          style={{
            alignSelf: 'center',
            marginTop: moderateScaleVertical(100),
            borderWidth: 1,
            height: moderateScaleVertical(40),
            width: moderateScale(85),
            borderRadius: 6,
            backgroundColor: '#E83030',
            borderColor: '#E83030',
          }}>
          <View>
            <TouchableOpacity
              onPress={() => {
                if (selectedDates.length === 1) {
                  return Alert.alert('Please select one more date to continue');
                }
                setDates(() => {
                  const [startDate, endDate] = selectedDates.sort(
                    (a, b) => new Date(a).getTime() - new Date(b).getTime(),
                  );
                  return [
                    moment.utc(startDate).format('YYYY-MM-DD'),
                    moment.utc(endDate).add(1, 'day').format('YYYY-MM-DD'),
                  ];
                });
                setDates(selectedDates);
                setdate(false);
              }}
              style={{alignItems: 'center'}}>
              <Text
                style={{
                  color: '#fff',
                  fontWeight: '700',
                  paddingTop: moderateScaleVertical(8),
                }}>
                Add New
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    );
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
            <TouchableOpacity onPress={() => navigation.navigate('Sections')}>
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
              {officeDetails?.column_name}
            </Text>
          </View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              gap: 120,
              marginTop: moderateScaleVertical(20),
              alignItems: 'center',
            }}>
            <View
              style={{
                flexDirection: 'row',
                gap: 2,
                paddingTop: moderateScaleVertical(30),
              }}>
              <View
                style={{
                  backgroundColor: '#fff',
                  height: moderateScaleVertical(65),
                  width: moderateScale(35),
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderTopLeftRadius: 10,
                  borderColor: '#D5D5D5',
                }}>
                <Image
                  source={require('../../../assets/Icons/Single/Filter.png')}
                  style={{height: moderateScale(10), width: moderateScale(10)}}
                />
              </View>
              <View
                style={{
                  backgroundColor: '#fff',
                  height: moderateScaleVertical(65),
                  width: moderateScale(45),
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderColor: '#D5D5D5',
                }}>
                <Text
                  style={{color: '#202224', fontWeight: '700', fontSize: 14}}>
                  Filter
                </Text>
              </View>

              <View
                style={{
                  backgroundColor: '#fff',
                  height: moderateScaleVertical(65),
                  width: moderateScale(60),
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'row',
                }}>
                <TouchableOpacity
                  onPress={() => {
                    setdate(true);
                  }}
                  style={{flexDirection: 'row'}}>
                  <Text
                    style={{color: '#202224', fontWeight: '700', fontSize: 14}}>
                    Date
                  </Text>
                  <Image
                    source={require('../../../assets/Icons/Single/Dropdown.png')}
                    style={{height: moderateScale(8), width: moderateScale(8)}}
                  />
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                onPress={() => {
                  setupdatemodal(true);
                }}>
                <View
                  style={{
                    backgroundColor: '#fff',
                    height: moderateScaleVertical(65),
                    width: moderateScale(60),
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'row',
                    gap: 5,
                  }}>
                  <Text
                    style={{color: '#202224', fontWeight: '700', fontSize: 14}}>
                    Custom
                  </Text>
                  <Image
                    source={require('../../../assets/Icons/Single/Dropdown.png')}
                    style={{height: moderateScale(8), width: moderateScale(8)}}
                  />
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setDates([]);
                  setSelectedQuery('');
                }}>
                <View
                  style={{
                    backgroundColor: '#fff',
                    height: moderateScaleVertical(65),
                    width: moderateScale(60),
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'row',
                    gap: 5,
                    borderTopRightRadius: 5,
                  }}>
                  <Image
                    source={require('../../../assets/Icons/Single/Reset.png')}
                    style={{height: moderateScale(8), width: moderateScale(8)}}
                    tintColor="#EA0234"
                  />
                  <Text
                    style={{color: '#EA0234', fontWeight: '400', fontSize: 14}}>
                    Reset
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
            <View
              style={{
                ...styles.buttoncomponent,
                backgroundColor: 'transparent',
              }}></View>
          </View>
          <View style={{marginTop: moderateScaleVertical(45)}}>
            {tokenData?.user_permission?.includes('READ') && (
              <OfficeData
                cellId={cellId}
                selectedDates={dates}
                selectedQuery={selectedQuery}
              />
            )}
          </View>
        </View>
        {updatemodalfn()}
        {datefn()}
      </ScrollView>
    </View>
  );
};

export default RegimentTable;

const styles = StyleSheet.create({
  buttoncomponent: {
    alignSelf: 'center',
    marginTop: moderateScaleVertical(40),
    height: moderateScaleVertical(40),
    width: moderateScale(85),
  },
});
