import React, { Component, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Table, TableWrapper, Row, Rows, Col } from 'react-native-table-component'



const data = () => {
  const [tableHead, setTableHead] = useState(['Sr No.', 'Article', 'LP No', 'Auto Cell', 'MI Room', 'School', 'Trg Cell', 'WM/RDM', 'Msl Mess', 'Int Sec', 'Cmpt Cell', 'JCO Mess', 'Sig Sec', 'RP', 'Mandir', 'Duty Clk', 'CSD/ Non CSD', 'W/M Shop', 'CO Fleet',]);
  // const [tableTitle, setTableTitle] = useState(['nwr', 'iedf', 'gef', 'eef', 'lfedf',]);
  const [tableValue, setTableValue] = useState([['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '',],
  ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '',],
  ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '',],

  ]);

  return (
   
    <View style={styles.container}>

      <Table borderStyle={{ borderWidth: 0.5}}>
        <Row data={tableHead}
          flexArr={[1, 2.5]}
          style={styles.head}
          textStyle={styles.text} />

        <TableWrapper style={styles.wrapper}>

          {/* <Col data={tableTitle}
            style={styles.title}
            heightArr={[28, 28]}
            textStyle={styles.text} /> */}

          <Rows
            data={tableValue}
            flexArr={[1, 2.5]}
            style={styles.row}
            textStyle={styles.text} />

        </TableWrapper>
      </Table>

    </View>
    
  )

}



export default data;

const styles = StyleSheet.create({
  container: {  padding: 12, paddingTop: 80, backgroundColor: '#FFFFFF01' },
  head: { height: 55, backgroundColor: '#00000000' },
  wrapper: { flexDirection: 'row' },
  title: {  backgroundColor: '#B9B9B9' },
  row: { height: 32 },
  text: { textAlign: 'center', fontSize: 10,  }
});