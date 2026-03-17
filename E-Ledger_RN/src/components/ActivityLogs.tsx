import {StyleSheet, Text, View} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import {useNavigation, useRoute} from '@react-navigation/native';
import {BranchContext} from '../context/BranchContext';
import {ScrollView} from 'react-native';
import {moderateScale, moderateScaleVertical} from '../styles/responsiveSize';
import Top from './Top';
import {TouchableOpacity} from 'react-native';
import {Image} from 'react-native';
import {Row, Rows, Table, TableWrapper} from 'react-native-table-component';

const ActivityLogs = () => {
  const routes = useRoute();
  const navigation = useNavigation();
  const {fromDate, toDate} = routes.params;
  const [tableHead, setTableHead] = useState([
    'No.',
    'Heading',
    'Module',
    'Description',
    'Done By',
  ]);
  const {handleActivityTable, activityList} = useContext(BranchContext);
  const [tableValue, setTableValue] = useState([]);

  useEffect(() => {
    handleActivityTable({selectedDates: [fromDate, toDate]});
  }, [fromDate, toDate]);

  useEffect(() => {
    if (activityList && activityList.length > 0) {
      const mappedData = activityList.map((item: any, index: number) => [
        (index + 1).toString(),
        item.heading,
        item.module,
        item.user_name + ' ' + item.description,
        item.user_name,
      ]);
      setTableValue(mappedData);
    } else {
      setTableValue([]);
    }
  }, [activityList]);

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
            <TouchableOpacity onPress={() => navigation.navigate('Dashboard')}>
              <Image
                source={require('../../assets/Icons/Form/Back.png')}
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
              Activity Logs From {fromDate} to {toDate}
            </Text>
          </View>
        </View>
        <View
          style={{
            backgroundColor: '#fff',
            marginHorizontal: 20,
            marginTop: 20,
          }}>
          <Table borderStyle={styles.head}>
            <Row
              data={tableHead}
              flexArr={[0.3, 1, 1, 2, 1]}
              textStyle={styles.text}
            />

            {tableValue?.length === 0 ? (
              <Text
                style={{
                  textAlign: 'center',
                  marginVertical: 10,
                  fontSize: 18,
                  fontWeight: 700,
                  color: '#333',
                }}>
                No Records
              </Text>
            ) : (
              <TableWrapper style={styles.wrapper}>
                <Rows
                  data={tableValue}
                  flexArr={[0.3, 1, 1, 2, 1]}
                  style={styles.row}
                  textStyle={styles.text}
                />
              </TableWrapper>
            )}
          </Table>
        </View>
      </ScrollView>
    </View>
  );
};

export default ActivityLogs;

const styles = StyleSheet.create({
  container: {padding: 16, paddingTop: 30, backgroundColor: '#fff', flex: 1},
  head: {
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
