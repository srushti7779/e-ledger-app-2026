import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import {
  moderateScale,
  moderateScaleVertical,
} from '../../styles/responsiveSize';
import Top from '../../components/Top';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {SettingContext} from '../../context/SettingsContext';
import {Row, Table, TableWrapper, Rows} from 'react-native-table-component';

const UserList = () => {
  const navigation = useNavigation();
  const {userListForSettings, appUserListSettings, tokenData, getUserDetails} =
    useContext(SettingContext);
  const [tableHead, setTableHead] = useState([
    'Sr No.',
    'Name',
    'User Name',
    'User Type',
    'User Permission',
    'Actions',
  ]);
  const [tableValue, setTableValue] = useState(appUserListSettings || []);

  useEffect(() => {
    getUserDetails();
    if (appUserListSettings) {
      setTableValue(appUserListSettings);
    }
  }, [appUserListSettings]);

  useFocusEffect(
    React.useCallback(() => {
      userListForSettings();
    }, []),
  );

  const renderActions = (data: any) =>
    tokenData?.user_permission?.includes('UPDATE') ? (
      <TouchableOpacity onPress={() => handleAction(data.id)}>
        <View style={styles.btn}>
          <Text style={styles.btnText}>Action</Text>
        </View>
      </TouchableOpacity>
    ) : (
      <Text style={{alignSelf: 'center'}}>-</Text>
    );

  const handleAction = (userId: number) => {
    navigation.navigate('ChangeExistingUser', {userId});
  };

  const tableData = tableValue.map((rowData, index) => [
    index + 1,
    rowData.name,
    rowData.user_name,
    rowData.title,
    rowData.user_permission,
    renderActions(rowData),
  ]);

  return (
    <View style={{backgroundColor: '#f4f6fb', height: '100%'}}>
      <ScrollView style={{height: '100%'}}>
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
            <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
              <Image
                source={require('../../../assets/Icons/Form/Back.png')}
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
              All Users
            </Text>
          </View>
        </View>
        {tokenData?.user_permission?.includes('READ') && (
          <View style={styles.container}>
            <Table borderStyle={styles.head}>
              <Row
                data={tableHead}
                flexArr={[1, 1, 1, 1, 2, 1]}
                textStyle={styles.text}
              />
              <TableWrapper style={styles.wrapper}>
                <Rows
                  data={tableData}
                  flexArr={[1, 1, 1, 1, 2, 1]}
                  style={styles.row}
                  textStyle={styles.text}
                />
              </TableWrapper>
            </Table>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default UserList;

const styles = StyleSheet.create({
  container: {
    margin: 20,
    marginTop: 40,
    flex: 1,
    backgroundColor: 'white',
    height: '100%',
  },
  head: {
    color: 'black',
    borderWidth: 1.2,
    borderRadius: 10,
    borderColor: '#B9B9B9',
  },
  wrapper: {flexDirection: 'row'},
  row: {height: moderateScaleVertical(40)},
  text: {
    textAlign: 'center',
    fontSize: 16,
    padding: 2,
    color: '#000',
    fontWeight: '700',
  },
  btn: {
    width: 58,
    height: 18,
    marginHorizontal: 'auto',
    backgroundColor: '#78B7BB',
    borderRadius: 2,
  },
  btnText: {
    textAlign: 'center',
    color: '#fff',
  },
});
