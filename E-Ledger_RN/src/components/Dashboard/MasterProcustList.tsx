import {Modal, ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {useCallback, useContext, useEffect, useState} from 'react';
import {BranchContext} from '../../context/BranchContext';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {Row, Table} from 'react-native-table-component';
import {ActivityIndicator} from 'react-native-paper';
import moment from 'moment';
import {TouchableOpacity} from 'react-native';
import {Image} from 'react-native';
import {
  moderateScale,
  moderateScaleVertical,
} from '../../styles/responsiveSize';
import Top from '../Top';
import CustomQueryModal from '../Modal/CustomQueryModal';
import {TextInput} from 'react-native';
import {SettingContext} from '../../context/SettingsContext';
import { debounce } from '../../utils/safe-data-utils';

const filterOptions = [
  {label: 'Branch', value: 'mbi.name'},
  {label: 'Ledger', value: 'ali.name'},
  {label: 'Fund', value: 'fund'},
];

const MasterProcustList = () => {
  const navigation = useNavigation();
  const {fetchMasterProductList, masterProductList, loading, totalItems} =
    useContext(BranchContext);
  const [tableHead, setTableHead] = useState([
    'Sr No.',
    'Article',
    'Branch',
    'Ledger',
    'Procurement Date',
    'Fund',
  ]);
  const {tokenData, getUserDetails} = useContext(SettingContext);
  const [fieldModal, setFieldModal] = useState({visible: false});
  const [queryValue, setQueryValue] = useState(0);
  const [tableValue, setTableValue] = useState();
  const [widthArr, setWidthArr] = useState();
  const [selectedQuery, setSelectedQuery] = useState<any>('');
  const [offset, setOffset] = useState(0);
  const [limit, setLimit] = useState(50);
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(totalItems / limit);

  useFocusEffect(
    React.useCallback(() => {
      getUserDetails();
      fetchMasterProductList(null, limit, offset);
    }, []),
  );

  useEffect(() => {
    if (masterProductList && masterProductList.length > 0) {
      const startIndex = (page - 1) * limit;
      const mappedData = masterProductList.map((item: any, index: number) => [
        (startIndex + index + 1).toString(),
        item.article || '-',
        item.main_branch_name || '-',
        item.app_ledger_name || '-',
        moment(item.created_at).format('DD/MM/YYYY') || '',
        item.fund || '',
      ]);
      setTableValue(mappedData);
      const widths = tableHead.map(() => 160);
      setWidthArr(widths);
    } else {
      setTableValue([]);
    }
  }, [masterProductList]);

  useEffect(() => {
    if (selectedQuery) {
      fetchMasterProductList(selectedQuery, 50, 0);
      setPage(1);
      setOffset(0);
      setLimit(50);
    }
  }, [selectedQuery]);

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
            marginTop: moderateScaleVertical(150),
            borderRadius: 20,
            marginLeft: moderateScaleVertical(650),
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
                    rows: filterOptions,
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
                  if (queryValue && fieldModal.value) {
                    setSelectedQuery(
                      ` WHERE ${fieldModal.value} LIKE '%${queryValue}%' `,
                    );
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
      </Modal>
    );
  };

  const debouncedSearch = useCallback(
    debounce((value: number | undefined) => {
      fetchMasterProductList(selectedQuery, value, offset);
    }, 500),
    [],
  );

  useEffect(() => {
    if (limit > 0) {
      debouncedSearch(limit);
    }
  }, [limit]);

  const handleNextPage = () => {
    if (page < totalPages) {
      const newOffset = offset + limit;
      setOffset(newOffset);
      setPage(page + 1);
      fetchMasterProductList(selectedQuery, limit, newOffset);
    }
  };

  const handlePreviousPage = () => {
    if (page > 1) {
      const newOffset = offset - limit;
      setOffset(newOffset);
      setPage(page - 1);
      fetchMasterProductList(selectedQuery, limit, newOffset);
    }
  };

  const handleLimit = val => {
    setLimit(val);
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
            marginTop: moderateScale(10),
          }}>
          <View
            style={{
              marginLeft: moderateScale(6),
              flexDirection: 'row',
              gap: 15,
              alignItems: 'center',
            }}>
            <TouchableOpacity onPress={() => navigation.navigate('Dashboard')}>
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
              Master Table
            </Text>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                gap: 120,
                marginLeft: 'auto',
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  gap: 2,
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
                    style={{
                      height: moderateScale(10),
                      width: moderateScale(10),
                    }}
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
                      style={{
                        color: '#202224',
                        fontWeight: '700',
                        fontSize: 14,
                      }}>
                      Filter
                    </Text>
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
                      style={{
                        color: '#202224',
                        fontWeight: '700',
                        fontSize: 14,
                      }}>
                      Custom
                    </Text>
                    <Image
                      source={require('../../../assets/Icons/Single/Dropdown.png')}
                      style={{
                        height: moderateScale(8),
                        width: moderateScale(8),
                      }}
                    />
                  </View>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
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
                      style={{
                        height: moderateScale(8),
                        width: moderateScale(8),
                      }}
                      tintColor="#EA0234"
                    />
                    <Text
                      style={{
                        color: '#EA0234',
                        fontWeight: '400',
                        fontSize: 14,
                      }}>
                      Reset
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
        {updatemodalfn()}
        <View style={{marginLeft: 20, marginTop: 20}}>
          <ScrollView horizontal={true}>
            {tokenData?.user_permission?.includes('READ') ? (
              <View style={styles.container}>
                <Table borderStyle={{borderWidth: 1, borderColor: '#B9B9B9'}}>
                  <Row
                    data={tableHead}
                    widthArr={widthArr}
                    style={styles.head}
                    textStyle={styles.headtext}
                  />
                  <ScrollView style={styles.dataWrapper}>
                    {loading ? (
                      <ActivityIndicator />
                    ) : (
                      <Table
                        borderStyle={{borderWidth: 1, borderColor: '#B9B9B9'}}>
                        {tableValue?.length === 0 ? (
                          <Text style={{fontSize: 20, margin: 10}}>
                            No Recods to display
                          </Text>
                        ) : (
                          tableValue?.map((rowData: any, index: number) => (
                            <Row
                              key={index}
                              data={rowData}
                              widthArr={widthArr}
                              style={{
                                ...styles.row,
                                backgroundColor: index % 2 ? '#F7F6E7' : '',
                              }}
                              textStyle={styles.text}
                            />
                          ))
                        )}
                      </Table>
                    )}
                  </ScrollView>
                </Table>
              </View>
            ) : (
              <Text>No Records display</Text>
            )}
          </ScrollView>
        </View>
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

export default MasterProcustList;

const styles = StyleSheet.create({
  container: {flex: 1, padding: 16, paddingTop: 30, backgroundColor: '#fff'},
  head: {height: 50, backgroundColor: '#f1f8ff'},
  headtext: {
    textAlign: 'center',
    fontSize: 15,
    paddingHorizontal: 20,
    color: 'black',
  },
  text: {
    color: 'black',
    margin: 6,
    textAlign: 'center',
    fontSize: 15,
  },
  dataWrapper: {marginTop: -1},
  row: {height: 40, backgroundColor: '#E7E6E1'},
  btn: {
    width: 58,
    height: 20,
    marginHorizontal: 'auto',
    backgroundColor: '#78B7BB',
    borderRadius: 2,
  },
  btnText: {
    textAlign: 'center',
    color: '#fff',
  },
  exportButton: {
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    backgroundColor: '#E83030',
    width: 200,
    alignSelf: 'center',
    marginTop: 40,
  },
  exportButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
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
