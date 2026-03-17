import Voice, {
  SpeechResultsEvent,
  SpeechStartEvent,
} from '@react-native-voice/voice';
import {useNavigation} from '@react-navigation/native';
import moment from 'moment';
import React, {useCallback, useContext, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Image,
  Modal,
  PermissionsAndroid,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import DatePicker from 'react-native-date-picker';
import Fontfamily from '../../assets/Styles/Fontfamily';
import {ICONS} from '../assests/icons';
import {BranchContext} from '../context/BranchContext';
import {SettingContext} from '../context/SettingsContext';
import {moderateScale, moderateScaleVertical} from '../styles/responsiveSize';
import {debounce} from '../utils/safe-data-utils';

const Top = () => {
  const navigation = useNavigation();
  const [searchterm, setSearchTerm] = useState<string>('');
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());
  const [modalVisible, setModalVisible] = useState(false);
  const [startDateModalVisible, setStartDateModalVisible] = useState(false);
  const [endDateModalVisible, setEndDateModalVisible] = useState(false);
  const {getUserById, loading, tokenData, getUserDetails} =
    useContext(SettingContext);
  const {getAllProductBySearch} = useContext(BranchContext);
  const [isListening, setIsListening] = useState(false);

  const debouncedSearch = useCallback(
    debounce((searchTerm: string | undefined) => {
      if (!searchTerm) {
        getAllProductBySearch(null);
      } else {
        getAllProductBySearch(searchTerm);
      }
    }, 500),
    [],
  );

  const debouncedDate = useCallback(
    debounce((dates: any | undefined) => {
      if (!dates) {
        getAllProductBySearch(null, null);
      } else {
        getAllProductBySearch(searchterm || null, dates);
      }
    }, 500),
    [],
  );

  useEffect(() => {
    getUserDetails();
  }, []);

  useEffect(() => {
    Voice.onSpeechStart = onSpeechStart;
    Voice.onSpeechEnd = _stopListening;
    Voice.onSpeechResults = onSpeechResults;

    _checkAndroidPermissions();

    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, []);

  useEffect(() => {
    if (searchterm !== undefined) {
      debouncedSearch(searchterm.trim());
    }
  }, [searchterm]);

  const onSpeechStart = (event: SpeechStartEvent) => {};
  const onSpeechResults = (event: SpeechResultsEvent) => {
    console.log('event =>', event);
    const text = event?.value ? event.value[0] : '';
    setSearchTerm(text);
  };

  const _checkAndroidPermissions = async () => {
    if (Platform.OS === 'android') {
      const hasPermission = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      );
    }
  };

  const _startListening = async () => {
    setIsListening(true);
    try {
      await Voice.start('en-US');
    } catch (error) {
      console.log('Start Listening error =>', error);
    }
  };

  const _stopListening = async () => {
    try {
      await Voice.stop();
      Voice.removeAllListeners();
      setIsListening(false);
    } catch (error) {
      console.log('Stop Listening error =>', error);
    }
  };

  const handleRouteToDetails = () => {
    const userId = tokenData.id;
    navigation.navigate('UserDetails', {userId});
    getUserById(userId);
  };

  const _handleMicPress = () => {
    isListening ? _stopListening() : _startListening();
  };

  return (
    <View
      style={{marginTop: moderateScaleVertical(15), backgroundColor: '#fff'}}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingHorizontal: 30,
          elevation: 10,
        }}>
        {/* Left Side */}
        <View style={{flexDirection: 'row', gap: 20}}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              borderWidth: 1,
              width: moderateScale(170),
              height: moderateScaleVertical(38),
              borderRadius: 15,
              gap: 15,
              borderColor: '#D5D5D5',
              backgroundColor: '#F5F6FA',
            }}>
            <Image
              source={ICONS.search}
              style={{
                height: moderateScale(10),
                width: moderateScale(10),
                marginLeft: moderateScale(10),
              }}
            />
            <TextInput
              placeholder="Search"
              style={{
                flex: 1,
                fontFamily: Fontfamily.regular,
                color: '#333',
                height: 40,
              }}
              value={searchterm}
              onChangeText={setSearchTerm}
            />
            <TouchableOpacity
              onPress={_handleMicPress}
              style={styles.micContainer}>
              <Image
                source={isListening ? ICONS.micOn : ICONS.micOff}
                style={styles.mic}
              />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            onPress={() => {
              setModalVisible(true);
              setStartDate(new Date());
              setEndDate(new Date());
            }}>
            <Image
              source={require('../../assets/Icons/Single/calendar.png')}
              style={{width: 30, height: 30, marginTop: 5}}
            />
          </TouchableOpacity>
          {(searchterm || startDate || endDate) && (
            <TouchableOpacity
              onPress={() => {
                setStartDate(null);
                setEndDate(null);
                setSearchTerm('');
                getAllProductBySearch(null, null);
              }}>
              <Text style={{color: 'red', fontSize: 14, marginTop: 10}}>X</Text>
            </TouchableOpacity>
          )}
        </View>
        {/* Right Side */}
        {loading ? (
          <ActivityIndicator />
        ) : (
          <View style={{flexDirection: 'row', marginTop: -6}}>
            {/* User with Text */}
            <TouchableOpacity onPress={handleRouteToDetails}>
              <View style={{flexDirection: 'row', gap: 5}}>
                <Image
                  source={require('../../assets/Icons/Single/profile.png')}
                  style={{
                    height: moderateScale(22),
                    width: moderateScale(22),
                    marginRight: 10,
                  }}
                />
                <View>
                  <Text
                    style={{
                      color: '#404040',
                      fontSize: 12,
                      fontFamily: Fontfamily.regular,
                    }}>
                    {tokenData?.name}
                  </Text>
                  <Text
                    style={{
                      color: '#404040',
                      fontFamily: Fontfamily.regular,
                      fontSize: 12,
                    }}>
                    {tokenData?.title}
                  </Text>
                  <Text
                    style={{
                      color: '#565656',
                      fontWeight: '600',
                      fontFamily: Fontfamily.regular,
                      fontSize: 12,
                    }}>
                    {tokenData?.user_name}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
            <View style={{justifyContent: 'center'}} />
          </View>
        )}
      </View>
      <Modal
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
        transparent={true}>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0,0,0,0.5)',
          }}>
          <View
            style={{
              backgroundColor: '#fff',
              padding: 20,
              borderRadius: 20,
              alignItems: 'center',
              width: 800,
            }}>
            <View style={{flexDirection: 'row'}}>
              <View style={{alignItems: 'center'}}>
                <Text>Select Start Date:</Text>
                <TouchableOpacity
                  onPress={() => setStartDateModalVisible(true)}>
                  <Text style={styles.textInput}>
                    {startDate
                      ? moment(startDate).format('DD/MM/YYYY')
                      : 'Select Start Date'}
                  </Text>
                </TouchableOpacity>
                <DatePicker
                  modal
                  open={startDateModalVisible}
                  mode="date"
                  date={startDate}
                  onConfirm={date => {
                    setStartDate(new Date(date));
                    setStartDateModalVisible(false);
                  }}
                  onCancel={() => {
                    setStartDateModalVisible(false);
                  }}
                />
              </View>
              <View style={{alignItems: 'center'}}>
                <Text>Select End Date:</Text>
                <TouchableOpacity onPress={() => setEndDateModalVisible(true)}>
                  <Text style={styles.textInput}>
                    {endDate
                      ? moment(endDate).format('DD/MM/YYYY')
                      : 'Select EndDate Date'}
                  </Text>
                </TouchableOpacity>
                <DatePicker
                  modal
                  open={endDateModalVisible}
                  mode="date"
                  date={endDate}
                  onConfirm={date => {
                    setEndDate(new Date(date));
                    setEndDateModalVisible(false);
                  }}
                  onCancel={() => {
                    setEndDateModalVisible(false);
                  }}
                />
              </View>
            </View>
            <View
              style={{
                flexDirection: 'row',
                marginTop: 20,
                gap: 20,
              }}>
              <TouchableOpacity
                onPress={() => {
                  setModalVisible(false);
                  debouncedDate([
                    moment(startDate).startOf('day').toISOString(),
                    moment(endDate).endOf('day').toISOString(),
                  ]);
                }}
                style={{
                  padding: 10,
                  backgroundColor: '#E83030',
                  borderRadius: 10,
                }}>
                <Text style={{color: '#fff'}}>Done</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={{
                  padding: 10,
                  backgroundColor: '#E83030',
                  borderRadius: 10,
                }}>
                <Text style={{color: '#fff'}}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Top;

const styles = StyleSheet.create({
  textInput: {
    color: '#000',
    fontSize: 15,
    paddingVertical: 15,
    paddingHorizontal: 10,
    // flex: 1,
    flexDirection: 'row',
    marginHorizontal: 20,
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#00000080',
    borderRadius: 5,
    width: 200,
  },

  micContainer: {
    marginRight: 16,
  },
  mic: {
    width: moderateScale(10),
    height: moderateScale(10),
  },
});
