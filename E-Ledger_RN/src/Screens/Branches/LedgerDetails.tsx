import {Alert, Modal, StyleSheet, Text, TextInput, View} from 'react-native';
import React, {useCallback, useContext, useEffect, useState} from 'react';
import {ScrollView} from 'react-native';
import {
  moderateScale,
  moderateScaleVertical,
} from '../../styles/responsiveSize';
import Top from '../../components/Top';
import {TouchableOpacity} from 'react-native';
import {Image} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {BranchContext} from '../../context/BranchContext';
import Datepicker from '../../components/Datepicker';
import ProductDataTable from './ProductDataTable';
import moment from 'moment';
import CustomQueryModal from '../../components/Modal/CustomQueryModal';
import {SettingContext} from '../../context/SettingsContext';
import XLSX from 'xlsx';
import RNFS from 'react-native-fs';
import {useToast} from 'react-native-toast-notifications';

// const databaseFilePath = RNFS.DocumentDirectoryPath + '/your_database.db';
// const externalPath = RNFS.ExternalDirectoryPath;

const conditionRows = [
  {label: '<', value: '<'},
  {label: '>', value: '>'},
  {label: '=', value: '='},
  {label: '!=', value: '<>'},
];

const LedgerDetails = () => {
  const navigation = useNavigation();
  const router = useRoute();
  const toast = useToast();
  const {ledgerId, branchId} = router.params;
  const [selectedDates, setSelectedDates] = useState<string[]>([]);
  const [dates, setDates] = useState<string[]>([]);
  const [selectedQuery, setSelectedQuery] = useState<any>('');
  const [fieldModal, setFieldModal] = useState({visible: false});
  const [conditionModal, setConditionModal] = useState({visible: false});
  const [queryValue, setQueryValue] = useState(0);
  const {handleLedgerDetails, ledgerDetails, totalItems} =
    useContext(BranchContext);
  const {tokenData, getUserDetails} = useContext(SettingContext);
  const [exportData, setExportData] = useState<any>();
  const [offset, setOffset] = useState(0);
  const [limit, setLimit] = useState(50);
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(totalItems / limit);

  const exportToExcel = async () => {
    if (
      exportData?.products?.length === 0 ||
      exportData?.columns?.length === 0
    ) {
      return Alert.alert('No List to export', 'Warning');
    }

    try {
      const data = exportData.products.map((item: any, index: number) => {
        const row: any = {
          'No.': (index + 1).toString(),
          Article: item.article || '-',
          'LP No.': item.lp_number || '-',
          'A/U': item.a_u || '-',
          Fund: item.fund || '-',
          Total: item.total || '-',
          UNSV: item.un_servicable || '-',
          Servicable: item.servicable || '-',
          Remark: item.remark || '-',
          'Procurement Price': item.cost_per_piece || '-',
          'Current Price': item.current_price || '-',
          'Procurement Date':
            moment(item.created_at).format('DD/MM/YYYY') || '-',
        };
        exportData.columns.forEach((column: any) => {
          const value = item[column.name];
          row[column.column_name] =
            value !== null && value !== undefined && value !== '' ? value : '-';
        });
        return row;
      });

      const workbook = XLSX.utils.book_new();
      const worksheet = XLSX.utils.json_to_sheet(data);
      XLSX.utils.book_append_sheet(workbook, worksheet, 'ProductData');

      const excelBuffer = XLSX.write(workbook, {
        type: 'binary',
        bookType: 'xlsx',
      });

      const downloadPath = `${RNFS.DownloadDirectoryPath}/ProductData-${
        ledgerDetails?.name
      }-${
        ledgerDetails?.ledgers && ledgerDetails.ledgers[0].name
      }-${moment().format('DD-MM-YYYY')}.xlsx`;

      await RNFS.writeFile(downloadPath, excelBuffer, 'ascii');
      Alert.alert('Success', `Excel file has been saved to ${downloadPath}`);
    } catch (error) {
      console.error('Error writing file:', error);
      Alert.alert('Error', 'Failed to export data to Excel. Please try again.');
    }
  };

  const handleNextPage = () => {
    if (page < totalPages) {
      const newOffset = offset + limit;
      setOffset(newOffset);
      setPage(page + 1);
    }
  };

  const handlePreviousPage = () => {
    if (page > 1) {
      const newOffset = offset - limit;
      setOffset(newOffset);
      setPage(page - 1);
    }
  };

  const handleLimit = val => {
    setLimit(val);
  };

  useEffect(() => {
    getUserDetails();
    if (ledgerId) {
      handleLedgerDetails(ledgerId);
    }
  }, [ledgerId, navigation]);

  const [date, setdate] = useState(false);
  const [updatemodal, setupdatemodal] = useState(false);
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
                  setFieldModal({
                    visible: true,
                    rows: exportData?.columns?.map((item: any) => ({
                      label: item.column_name,
                      value: item.name,
                    })),
                  })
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
                      setSelectedQuery(
                        ` AND ${fieldModal.value} ${conditionModal.value} ${queryValue} `,
                      );
                      setLimit(50);
                      setOffset(0);
                      setPage(1);
                    }
                    setupdatemodal(false);
                  }}
                  style={{alignItems: 'center'}}>
                  <Text
                    style={{
                      color: 'white',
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
                } else {
                  setDates(() => {
                    const [startDate, endDate] = selectedDates.sort(
                      (a, b) => new Date(a).getTime() - new Date(b).getTime(),
                    );
                    return [
                      moment.utc(startDate).format('YYYY-MM-DD'),
                      moment.utc(endDate).add(1, 'day').format('YYYY-MM-DD'),
                    ];
                  });
                  setLimit(50);
                  setOffset(0);
                  setPage(1);
                }
                setdate(false);
              }}
              style={{
                alignItems: 'center',
                paddingTop: moderateScaleVertical(8),
              }}>
              <Text
                style={{
                  color: '#fff',
                  fontWeight: '700',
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
                  width: moderateScale(50),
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
                <TouchableOpacity>
                  <Text
                    style={{color: '#202224', fontWeight: '700', fontSize: 14}}>
                    Filter
                  </Text>
                </TouchableOpacity>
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
              <TouchableOpacity
                onPress={() => {
                  exportToExcel();
                }}>
                <View
                  style={{
                    backgroundColor: '#fff',
                    height: moderateScaleVertical(65),
                    width: moderateScale(30),
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'row',
                    gap: 5,
                    borderTopRightRadius: 5,
                  }}>
                  <Image
                    source={require('../../../assets/Icons/Single/download.png')}
                    style={{height: moderateScale(8), width: moderateScale(8)}}
                  />
                </View>
              </TouchableOpacity>
            </View>
            {tokenData?.user_permission?.includes('WRITE') ? (
              <View style={styles.buttoncomponent}>
                <View>
                  <TouchableOpacity
                    style={{
                      alignItems: 'center',
                      paddingTop: moderateScaleVertical(8),
                    }}
                    onPress={() =>
                      navigation.navigate('AddLedgerDetails', {
                        ledgerId,
                        branchId,
                      })
                    }>
                    <Text
                      style={{
                        color: '#fff',
                        fontWeight: '700',
                      }}>
                      Add New
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <View
                style={{
                  height: moderateScaleVertical(40),
                  width: moderateScale(85),
                }}></View>
            )}
          </View>
          <View style={{marginTop: moderateScaleVertical(45)}}>
            {tokenData?.user_permission?.includes('READ') ? (
              <ProductDataTable
                branchId={branchId}
                ledgerId={ledgerId}
                selectedDates={dates}
                customQuery={selectedQuery}
                setExportData={setExportData}
                limit={limit}
                offset={offset}
                page={page}
              />
            ) : (
              <Text style={{fontSize: 20, color: '#333', marginTop: 20}}>
                No Records to show
              </Text>
            )}
          </View>
        </View>
        {updatemodalfn()}
        {datefn()}
      </ScrollView>
      <View
        style={{
          justifyContent: 'space-between',
          alignItems: 'center',
          height: 60,
          flexDirection: 'row',
          borderRadius: 10,
          marginHorizontal: 10,
          paddingHorizontal: 10,
          backgroundColor: 'white',
        }}>
        <View style={{width: 60}}>
          <TextInput
            placeholder="limit"
            onChangeText={val => handleLimit(val)}
            value={`${limit}`}
          />
        </View>

        <View style={styles.paginationButtons}>
          {page > 1 && (
            <TouchableOpacity
              onPress={handlePreviousPage}
              style={styles.pageButton}>
              <Text style={styles.pageButtonText}>&lt;</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity onPress={handleNextPage} style={styles.pageButton}>
            <Text style={styles.pageButtonText}>Next Page &gt;</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.pageInfo}>
          <Text style={styles.pageText}>Page</Text>
          <Text style={{...styles.pageInput, paddingTop: 3}}>{page}</Text>
          <Text style={styles.pageText}>of {totalPages}</Text>
        </View>
      </View>
    </View>
  );
};

export default LedgerDetails;

const styles = StyleSheet.create({
  buttoncomponent: {
    alignSelf: 'center',
    marginTop: moderateScaleVertical(40),
    borderWidth: 1,
    height: moderateScaleVertical(40),
    width: moderateScale(85),
    borderRadius: 6,
    backgroundColor: '#E83030',
    borderColor: '#E83030',
  },
  paginationButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pageButton: {
    backgroundColor: 'blue',
    padding: 10,
    marginHorizontal: 5,
    borderRadius: 5,
  },
  pageButtonText: {
    color: 'white',
    fontSize: 16,
  },
  pageInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 20,
  },
  pageText: {
    fontSize: 16,
    marginHorizontal: 5,
    color: 'black',
  },
  pageInput: {
    width: 30,
    height: 30,
    borderWidth: 1,
    textAlign: 'center',
    fontSize: 16,
    color: 'black',
    borderRadius: 100,
  },
});
