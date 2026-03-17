import React, {Component, useContext, useEffect, useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {
  Table,
  TableWrapper,
  Row,
  Rows,
  Col,
} from 'react-native-table-component';
import {moderateScaleVertical} from '../styles/responsiveSize';
import moment from 'moment';
import {Text} from 'react-native-paper';
import {OfficeContext} from '../context/OfficeContext';

const OfficeData = ({
  cellId,
  selectedDates,
  selectedQuery,
}: {
  cellId: string;
  selectedDates: any;
  selectedQuery: string;
}) => {
  const {regimentDetailsList, getAllProductList} = useContext(OfficeContext);
  const [tableHead, setTableHead] = useState([
    'Sr No.',
    'Branch',
    'Ledger',
    'Article',
    'Total Number',
    'In-Charge',
    'Procure Date',
    'Servicable',
    'Un-Servicable',
  ]);
  const [tableValue, setTableValue] = useState([]);

  useEffect(() => {
    if (cellId) {
      getAllProductList(cellId, selectedQuery, selectedDates);
    }
  }, [cellId, selectedDates, selectedQuery]);

  useEffect(() => {
    if (regimentDetailsList && regimentDetailsList.length > 0) {
      const mappedData = regimentDetailsList.map((item: any, index: number) => [
        (index + 1).toString(),
        item.branch_name,
        item.ledger_name,
        item.article || '',
        item[cellId] || '0',
        item.assigned_to || '-',
        moment(item.created_at).format('DD/MM/YYYY') || '',
        item.servicable || '',
        item.un_servicable || '',
      ]);
      setTableValue(mappedData);
    } else {
      setTableValue([]);
    }
  }, [regimentDetailsList]);

  return (
    <View style={{backgroundColor: '#fff'}}>
      <ScrollView>
        <Table borderStyle={styles.head}>
          <Row
            data={tableHead}
            flexArr={tableHead?.map(() => 120)}
            textStyle={styles.text}
          />

          {tableValue.length === 0 ? (
            <Text
              style={{
                margin: 10,
                color: '#333',
                fontSize: 18,
                fontWeight: 700,
              }}>
              No Records to display
            </Text>
          ) : (
            <TableWrapper style={styles.wrapper}>
              <Rows
                data={tableValue}
                flexArr={tableHead?.map(() => 120)}
                style={styles.row}
                textStyle={styles.text}
              />
            </TableWrapper>
          )}
        </Table>
      </ScrollView>
    </View>
  );
};

export default OfficeData;

const styles = StyleSheet.create({
  container: {padding: 16, paddingTop: 30, backgroundColor: '#fff', flex: 1},
  head: {
    height: 50,
    backgroundColor: '#fff',
    color: 'black',
    borderWidth: 1.2,
    borderRadius: 10,
    borderColor: '#B9B9B9',
  },
  wrapper: {flexDirection: 'row'},
  title: {flex: 1, backgroundColor: '#B9B9B9'},
  row: {height: moderateScaleVertical(28)},
  text: {
    textAlign: 'center',
    fontSize: 15,
    padding: 2,
    color: '#000',
    fontWeight: '700',
  },
});
