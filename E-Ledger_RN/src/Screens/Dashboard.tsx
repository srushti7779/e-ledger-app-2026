import {View, Text} from 'react-native';
import React, {useContext} from 'react';
import Top from '../components/Top';
import {moderateScale, moderateScaleVertical} from '../styles/responsiveSize';
import Box from '../components/Box';
import Activity from '../components/Activity';
import Date from '../components/Date';
import Fontfamily from '../../assets/Styles/Fontfamily';
import {DatabaseContext} from '../context/DatabaseContext';
import {BranchContext} from '../context/BranchContext';
import {ActivityIndicator} from 'react-native';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {ScrollView, TouchableOpacity} from 'react-native-gesture-handler';
import {SettingContext} from '../context/SettingsContext';
import SearchProductsTable from '../components/SearchProductsTable';

export default function Dashboard() {
  const navigation = useNavigation();
  const {getAllCommonColumn} = useContext(DatabaseContext);
  const {
    handleDashboardData,
    dashboardData,
    loading,
    searchProducts,
    searchLoading,
  } = useContext(BranchContext);
  const {tokenData, getUserDetails} = useContext(SettingContext);

  useFocusEffect(
    React.useCallback(() => {
      getAllCommonColumn();
      handleDashboardData();
      getUserDetails();
    }, []),
  );

  return (
    <View
      style={{
        backgroundColor: '#f4f6fb',
        height: '100%',
      }}>
      <ScrollView>
        {/* Header */}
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
            marginLeft: moderateScale(7),
            marginRight: moderateScale(10),
            marginTop: moderateScaleVertical(8),
            paddingHorizontal: 15,
          }}>
          {/* Dashboard */}
          <View style={{marginTop: moderateScaleVertical(20)}}>
            <Text
              style={{
                fontSize: 26,
                color: 'black',
                fontWeight: '600',
                fontFamily: Fontfamily.regular,
              }}>
              Dashboard{' '}
            </Text>
          </View>
          {searchProducts?.length > 0 ? (
            <SearchProductsTable />
          ) : searchLoading || loading ? (
            <ActivityIndicator />
          ) : (
            <View style={{paddingLeft: 5, paddingRight: 5}}>
              <View>
                <View
                  style={{
                    marginTop: moderateScaleVertical(15),
                    flexDirection: 'row',
                    gap: 10,
                    alignSelf: 'center',
                  }}>
                  <TouchableOpacity
                    onPress={() => {
                      tokenData?.type === 'OFFICER' &&
                        navigation.navigate('MasterProcustList');
                    }}>
                    <Box
                      head="Total Items"
                      count={
                        dashboardData?.products
                          ? dashboardData.products['count(*)']
                          : '00'
                      }
                      bgcolor="#e4e5fe"
                      urls={require('../../assets/Icons/Dashboard/Items.png')}
                      color="#8380fe"
                    />
                  </TouchableOpacity>
                  <Box
                    head="Total Branches"
                    count={
                      dashboardData?.branchList
                        ? dashboardData.branchList['count(*)']
                        : '00'
                    }
                    bgcolor="#fef2d6"
                    urls={require('../../assets/Icons/Dashboard/Branches.png')}
                    color="#fec43c"
                  />

                  <Box
                    head="Total QR"
                    count={
                      dashboardData?.qrCodes
                        ? dashboardData.qrCodes['count']
                        : '00'
                    }
                    bgcolor="#d9f7e7"
                    urls={require('../../assets/Icons/Dashboard/QR.png')}
                    color="#5adc9a"
                  />

                  <Box
                    head="Total Users"
                    count={
                      dashboardData?.userList
                        ? dashboardData.userList['count(*)']
                        : '00'
                    }
                    bgcolor="#feded3"
                    urls={require('../../assets/Icons/Dashboard/User.png')}
                    color="#fe9d76"
                  />
                </View>
              </View>
              <View
                style={{
                  marginTop: moderateScaleVertical(30),
                  flexDirection: 'row',
                  gap: 25,
                  alignSelf: 'center',
                }}>
                <Activity data={dashboardData?.lastActivity} />
                <Date />
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
