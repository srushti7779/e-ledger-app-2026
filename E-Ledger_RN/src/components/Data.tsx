import React, {Component, useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {
  Table,
  TableWrapper,
  Row,
  Rows,
  Col,
} from 'react-native-table-component';
import {moderateScale, moderateScaleVertical} from '../styles/responsiveSize';

const data = () => {
  const [tableHead, setTableHead] = useState([
    'Sr No.',
    'Article',
    'LP No',
    'Auto Cell',
    'MI Room',
    'School',
    'Trg Cell',
    'WM/RDM',
    'Msl Mess',
    'Int Sec',
    'Cmpt Cell',
    'JCO Mess',
    'Sig Sec',
    'RP',
    'Mandir',
    'Duty Clk',
    'CSD/ Non CSD',
    'W/M Shop',
    'CO Fleet',
  ]);
  const [tableValue, setTableValue] = useState([
    [
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
    ],
    [
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
    ],
    [
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
    ],
  ]);

  return (
    <View style={{backgroundColor: '#fff'}}>
      <Table borderStyle={styles.head}>
        <Row data={tableHead} flexArr={[1, 2.5]} textStyle={styles.text} />

        <TableWrapper style={styles.wrapper}>
          <Rows
            data={tableValue}
            flexArr={[1, 2.5]}
            style={styles.row}
            textStyle={styles.text}
          />
        </TableWrapper>
      </Table>
    </View>
  );
};

export default data;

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
    fontSize: 10,
    padding: 2,
    color: '#000',
    fontWeight: '700',
  },
});
