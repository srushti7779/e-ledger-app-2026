import {View, Text, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import {moderateScale, moderateScaleVertical} from '../styles/responsiveSize';
import Fontfamily from '../../assets/Styles/Fontfamily';
import {useNavigation} from '@react-navigation/native';
import DatePicker from 'react-native-date-picker';
import moment from 'moment';

const DateComponent = () => {
  const navigation = useNavigation();
  const today = new Date();
  const sevenDaysBefore = new Date();
  sevenDaysBefore.setDate(today.getDate() - 7);

  const [fromDate, setFromDate] = useState(sevenDaysBefore);
  const [toDate, setToDate] = useState(today);
  const [isFromDatePickerOpen, setIsFromDatePickerOpen] = useState(false);
  const [isToDatePickerOpen, setIsToDatePickerOpen] = useState(false);

  return (
    <View
      style={{
        backgroundColor: '#fff',
        width: moderateScale(182),
        height: moderateScaleVertical(160),
        borderRadius: 15,
      }}>
      <View
        style={{
          marginLeft: moderateScale(10),
          marginTop: moderateScaleVertical(16),
        }}>
        <Text
          style={{
            color: '#67748E',
            fontSize: 16,
            fontWeight: '600',
            fontFamily: Fontfamily.regular,
          }}>
          Ledger as on Date
        </Text>
        {/* Date Time */}
        <View
          style={{
            flexDirection: 'row',
            gap: 150,
            marginTop: moderateScaleVertical(8),
          }}>
          <View>
            <Text
              style={{
                fontSize: 20,
                color: '#252F40',
                fontFamily: Fontfamily.regular,
              }}>
              From
            </Text>
            <TouchableOpacity onPress={() => setIsFromDatePickerOpen(true)}>
              <Text
                style={{
                  color: '#67748E',
                  fontWeight: '400',
                  fontSize: 16,
                  fontFamily: Fontfamily.regular,
                }}>
                {fromDate.toLocaleDateString()}
              </Text>
            </TouchableOpacity>
            <DatePicker
              modal
              open={isFromDatePickerOpen}
              date={fromDate}
              onConfirm={date => {
                setIsFromDatePickerOpen(false);
                setFromDate(date);
              }}
              onCancel={() => {
                setIsFromDatePickerOpen(false);
              }}
              mode="date"
            />
          </View>
          <View>
            <TouchableOpacity onPress={() => setIsToDatePickerOpen(true)}>
              <Text
                style={{
                  fontSize: 20,
                  color: '#252F40',
                  fontFamily: Fontfamily.regular,
                }}>
                To
              </Text>
              <Text
                style={{
                  color: '#67748E',
                  fontWeight: '400',
                  fontSize: 16,
                  fontFamily: Fontfamily.regular,
                }}>
                {toDate.toLocaleDateString()}
              </Text>
            </TouchableOpacity>
            <DatePicker
              modal
              open={isToDatePickerOpen}
              date={toDate}
              onConfirm={date => {
                setIsToDatePickerOpen(false);
                setToDate(date);
              }}
              onCancel={() => {
                setIsToDatePickerOpen(false);
              }}
              mode="date"
            />
          </View>
        </View>
        {/* Button */}
        <View
          style={{
            borderWidth: 1,
            width: moderateScale(43),
            alignItems: 'center',
            borderRadius: 8,
            marginTop: moderateScaleVertical(18),
            backgroundColor: '#EF3826',
            borderColor: '#EF3826',
            height: moderateScaleVertical(28),
          }}>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('ActivityLogs', {
                fromDate: moment.utc(fromDate).format('YYYY-MM-DD'),
                toDate: moment.utc(toDate).add(1, 'day').format('YYYY-MM-DD'),
              })
            }>
            <Text
              style={{
                color: '#fff',
                fontSize: 14,
                paddingTop: moderateScaleVertical(2),
                fontFamily: Fontfamily.regular,
                fontWeight: '600',
              }}>
              Search
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default DateComponent;
