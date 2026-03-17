import React, {useContext, useState} from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {Table, Row} from 'react-native-table-component';
import {BranchContext} from '../../context/BranchContext';
import {Text} from 'react-native-paper';
import {ActivityIndicator} from 'react-native';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {Image} from 'react-native';
import DeleteModal from '../../components/Modal/DeleteModal';
import {LedgerContext} from '../../context/LedgerContext';
import {OfficeContext} from '../../context/OfficeContext';
import moment from 'moment';

const ProductDataTable = ({
  branchId,
  ledgerId,
  selectedDates,
  setExportData,
  customQuery,
  limit,
  offset,
  page,
}: {
  branchId: number;
  ledgerId: number;
  selectedDates: any;
  setExportData: any;
  customQuery: string;
  limit: number;
  offset: any;
  page: number;
}) => {
  const navigation = useNavigation();
  const {getProductList, productList, loading} = useContext(BranchContext);
  const {deleteProduct} = useContext(LedgerContext);
  const {getAllOffices, officeList} = useContext(OfficeContext);
  const [modalVisible, setModalVisible] = useState<any>({visible: false});

  useFocusEffect(
    React.useCallback(() => {
      getAllOffices();
      if (branchId && ledgerId) {
        getProductList(
          branchId,
          ledgerId,
          selectedDates,
          customQuery,
          limit,
          offset,
        );
      }
    }, [branchId, ledgerId, selectedDates, customQuery, limit, offset]),
  );

  const [tableHead, setTableHead] = useState();
  const [tableValue, setTableValue] = useState();
  const [widthArr, setWidthArr] = useState([]);

  const handleAction = (productId: number) => {
    navigation.navigate('EditLedgerDetails', {ledgerId, branchId, productId});
  };

  useFocusEffect(
    React.useCallback(() => {
      setTableHead(null);
      setTableValue(null);
      if (officeList && productList) {
        const dynamicHeaders = officeList.map(column => column.column_name);
        const datum = [
          'Sr No.',
          'Article',
          'LP No.',
          'Fund',
          'A/U',
          'Total',
          'Procurement Price',
          'Current Price',
          'Procurement Date',
          'UNSV',
          'Servicable',
        ];
        const head = [...datum, ...dynamicHeaders, 'Remarks', 'Actions'];
        setTableHead(head);
        const startIndex = (page - 1) * limit;
        const values = productList.map((item, index) => {
          const row = [
            startIndex + index + 1,
            item.article || '-',
            item.lp_number || '-',
            item.fund || '-',
            item.a_u || '-',
            item.total || '-',
            item.cost_per_piece || '-',
            item.current_price || '-',
            moment(item.created_at).format('DD/MM/YYYY') || '-',
            item.unsv || '-',
            item.servicable || '-',
            ...officeList.map(column =>
              item[column.name] !== null ? item[column.name] : '-',
            ),
          ];

          row.push(item.remarks || '-');
          row.push(
            <View
              style={{
                flex: 1,
                flexDirection: 'row',
                gap: 20,
                marginHorizontal: 'auto',
                alignItems: 'center',
              }}>
              <TouchableOpacity onPress={() => handleAction(item.id)}>
                <Image
                  source={require('../../../assets/Icons/Single/pencil.png')}
                  style={{width: 30, height: 30}}
                />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  setModalVisible({
                    visible: true,
                    fn: {
                      onSuccess: () =>
                        deleteProduct(item.id, () => {
                          getProductList(
                            branchId,
                            ledgerId,
                            selectedDates,
                            customQuery,
                          );
                          closeModal();
                        }),
                    },
                  })
                }>
                <Image
                  source={require('../../../assets/Icons/Single/bin.png')}
                  style={{width: 30, height: 30}}
                />
              </TouchableOpacity>
            </View>,
          );
          return row;
        });
        setTableValue(values);

        const widths = head.map(() => 150);
        setWidthArr(widths);
        setExportData({columns: officeList, products: productList});
      }
    }, [productList, officeList]),
  );

  const closeModal = () => setModalVisible({visible: false});

  return (
    <ScrollView horizontal={true}>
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
              <Table borderStyle={{borderWidth: 1, borderColor: '#B9B9B9'}}>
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
        <DeleteModal
          modalVisible={modalVisible}
          closeModal={closeModal}
          setModalVisible={setModalVisible}
        />
      </View>
    </ScrollView>
  );
};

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
  row: {height: 50, backgroundColor: '#E7E6E1'},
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
});

export default ProductDataTable;
