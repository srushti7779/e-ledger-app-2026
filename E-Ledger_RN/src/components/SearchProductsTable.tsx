import React, {useContext, useEffect, useState} from 'react';
import {Alert, ScrollView, StyleSheet, View} from 'react-native';
import {Table, Row} from 'react-native-table-component';
import {BranchContext} from '../context/BranchContext';
import {Text} from 'react-native-paper';
import {ActivityIndicator} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {OfficeContext} from '../context/OfficeContext';
import {TouchableOpacity} from 'react-native-gesture-handler';
import moment from 'moment';

const SearchProductsTable = () => {
  const navigation = useNavigation();
  const {searchProducts, searchLoading} = useContext(BranchContext);
  const {getAllOffices, officeList} = useContext(OfficeContext);

  const [tableHead, setTableHead] = useState<any>([]);
  const [tableValue, setTableValue] = useState<any>([]);
  const [widthArr, setWidthArr] = useState<any>([]);

  useEffect(() => {
    getAllOffices();
  }, []);

  useEffect(() => {
    if (officeList && officeList.length > 0) {
      const columns = officeList.map(office => office.column_name);
      setTableHead([
        'No.',
        'Branch',
        'Ledger',
        'Article',
        'LP Number',
        'Fund',
        'A/U',
        'Total',
        'UNSV',
        'Servicable',
        'Procurement Price',
      ]);

      const handleRowPress = (product: any) => {
        navigation.navigate('CatalogueProduct', {
          productId: product.id,
          branchId: product.branch_id,
        });
      };

      if (searchProducts && searchProducts.length > 0) {
        const newData = searchProducts.map((product, index) => {
          let rowData = [
            <TouchableOpacity
              key={index}
              onPress={() => handleRowPress(product)}
              style={styles.buttonContainer}>
              <Text style={styles.buttonText}>{index + 1}</Text>
            </TouchableOpacity>,
            product.branch_name || '',
            product.ledger_name || '',
            product.article || '',
            product.lp_number || '',
            product.fund || '-',
            product.a_u || '-',
            product.total || '-',
            product.un_servicable || '-',
            product.servicable || '-',
            product.cost_per_piece || '-',
          ];
          return rowData;
        });
        setTableValue(newData);
        setWidthArr(Array.from({length: tableHead.length}, () => 120));
      }
    }
  }, [searchProducts, officeList]);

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
          {searchLoading ? (
            <ActivityIndicator />
          ) : (
            <Table borderStyle={{borderWidth: 1, borderColor: '#B9B9B9'}}>
              {tableValue.length === 0 ? (
                <Text style={styles.noRecordsText}>No Records to display</Text>
              ) : (
                tableValue.map((rowData: any, index: number) => (
                  <Row
                    key={index}
                    data={rowData}
                    widthArr={widthArr}
                    style={[
                      styles.row,
                      {backgroundColor: index % 2 ? '#F7F6E7' : '#FFF'},
                    ]}
                    textStyle={styles.text}
                  />
                ))
              )}
            </Table>
          )}
        </Table>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 30,
    backgroundColor: '#fff',
    marginTop: 20,
  },
  head: {height: 50, backgroundColor: '#f1f8ff'},
  headtext: {
    textAlign: 'center',
    fontSize: 15,
    paddingHorizontal: 5, // Adjusted padding for better fit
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
  buttonContainer: {
    backgroundColor: '#78B7BB',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
    alignSelf: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  noRecordsText: {
    textAlign: 'center',
    fontSize: 20,
    margin: 10,
    color: '#888',
  },
});

export default SearchProductsTable;
