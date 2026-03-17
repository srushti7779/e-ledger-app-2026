import {
  View,
  Text,
  Image,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import React, {useState} from 'react';
import {moderateScale, moderateScaleVertical} from '../styles/responsiveSize';
import Top from '../components/Top';
import Data from '../components/Data';
import Datepicker from '../components/Datepicker';

const Branches = () => {
  const [updatemodal, setupdatemodal] = useState(false);
  const [date, setdate] = useState(false);
  const updatemodalfn = () => {
    return (
      <Modal
        visible={updatemodal}
        onRequestClose={() => {
          setupdatemodal(!setupdatemodal);
        }}
        transparent={true}>
        <View
          style={{
            backgroundColor: '#fff',
            height: moderateScaleVertical(296),
            width: moderateScale(173),
            alignSelf: 'center',
            marginTop: moderateScaleVertical(257),
            borderRadius: 20,
          }}>
          <View
            style={{
              marginLeft: moderateScale(10),
              marginRight: moderateScale(10),
              marginTop: moderateScaleVertical(20),
            }}>
            {/* Header */}
            <View>
              <Text style={{color: '#202224', fontWeight: '700', fontSize: 18}}>
                Select Filter{' '}
              </Text>
            </View>
            {/* Field */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                gap: 20,
                marginTop: moderateScaleVertical(25),
              }}>
              <View
                style={{
                  borderWidth: 1,
                  width: moderateScale(75),
                  height: moderateScaleVertical(30),
                  borderRadius: 20,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderColor: '#979696',
                }}>
                <Text style={{color: 'black'}}>Field</Text>
              </View>
              <View
                style={{
                  borderWidth: 1,
                  width: moderateScale(75),
                  height: moderateScaleVertical(30),
                  borderRadius: 20,
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'row',
                  borderColor: '#979696',
                }}>
                <Text style={{color: 'black'}}>Select Field</Text>
                <Image
                  source={{
                    uri: 'https://cdn-icons-png.flaticon.com/512/2951/2951226.png',
                  }}
                  style={{height: moderateScale(8), width: moderateScale(8)}}
                />
              </View>
            </View>
            {/* Condition */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                gap: 20,
                marginTop: moderateScaleVertical(18),
              }}>
              <View
                style={{
                  borderWidth: 1,
                  width: moderateScale(75),
                  height: moderateScaleVertical(30),
                  borderRadius: 20,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderColor: '#979696',
                }}>
                <Text style={{color: 'black'}}>Condition</Text>
              </View>
              <View
                style={{
                  borderWidth: 1,
                  width: moderateScale(75),
                  height: moderateScaleVertical(30),
                  borderRadius: 20,
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'row',
                  borderColor: '#979696',
                }}>
                <Text style={{color: 'black'}}>Select Condition</Text>
                <Image
                  source={{
                    uri: 'https://cdn-icons-png.flaticon.com/512/2951/2951226.png',
                  }}
                  style={{height: moderateScale(8), width: moderateScale(8)}}
                />
              </View>
            </View>
            {/* Value */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                gap: 20,
                marginTop: moderateScaleVertical(18),
              }}>
              <View
                style={{
                  borderWidth: 1,
                  width: moderateScale(75),
                  height: moderateScaleVertical(30),
                  borderRadius: 20,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderColor: '#979696',
                }}>
                <Text style={{color: 'black'}}>Value</Text>
              </View>
              <View
                style={{
                  borderWidth: 1,
                  width: moderateScale(75),
                  height: moderateScaleVertical(30),
                  borderRadius: 20,
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'row',
                  borderColor: '#979696',
                }}>
                <TextInput
                  placeholder="Enter Value"
                  placeholderTextColor="#000"
                  style={{padding: moderateScaleVertical(5)}}
                />
              </View>
            </View>
            {/* Button */}
            <View style={styles.buttoncomponent}>
              <View>
                <TouchableOpacity
                  onPress={() => {
                    setupdatemodal(false);
                  }}
                  style={{alignItems: 'center'}}>
                  <Text
                    style={{
                      color: '#fff',
                      fontWeight: '700',
                      paddingTop: moderateScaleVertical(8),
                    }}>
                    Apply Filter
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    );
  };
  const datefn = () => {
    return (
      <Modal
        visible={date}
        onRequestClose={() => {
          setdate(!setdate);
        }}
        transparent={true}>
        <View
          style={{
            backgroundColor: '#fff',
            height: moderateScaleVertical(298),
            width: moderateScale(173),
            alignSelf: 'center',
            marginTop: moderateScaleVertical(252),
            borderRadius: 20,
          }}>
          <Datepicker />
        </View>
        <View
          style={{
            alignSelf: 'center',
            marginTop: moderateScaleVertical(100),
            borderWidth: 1,
            height: moderateScaleVertical(40),
            width: moderateScale(85),
            borderRadius: 6,
            backgroundColor: '#E83030',
            borderColor: '#E83030',
          }}>
          <View>
            <TouchableOpacity
              onPress={() => {
                setdate(false);
              }}
              style={{alignItems: 'center'}}>
              <Text
                style={{
                  color: '#fff',
                  fontWeight: '700',
                  paddingTop: moderateScaleVertical(8),
                }}>
                Add New
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    );
  };

  return (
    <View style={{backgroundColor: '#f4f6fb', height: '100%'}}>
      <View>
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
        {/* Start */}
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
            <Image
              source={require('../../assets/Icons/Form/Back.png')}
              style={{
                height: moderateScale(15),
                width: moderateScale(15),
                marginTop: moderateScaleVertical(5),
              }}
            />
            <Text
              style={{
                color: '#202224',
                fontSize: 32,
                fontWeight: '400',
                letterSpacing: 1,
              }}>
              Q Branch/Ledgers
            </Text>
          </View>
          {/* Option Bar */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              gap: 120,
              marginTop: moderateScaleVertical(20),
              alignItems: 'center',
            }}>
            <View
              style={{
                flexDirection: 'row',
                gap: 2,
                paddingTop: moderateScaleVertical(30),
              }}>
              {/* Filter */}
              <View
                style={{
                  backgroundColor: '#fff',
                  height: moderateScaleVertical(65),
                  width: moderateScale(35),
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderTopLeftRadius: 10,
                  borderColor: '#D5D5D5',
                }}>
                <Image
                  source={{
                    uri: 'https://cdn-icons-png.flaticon.com/512/1159/1159641.png',
                  }}
                  style={{height: moderateScale(10), width: moderateScale(10)}}
                />
              </View>
              {/* Filter */}
              <View
                style={{
                  backgroundColor: '#fff',
                  height: moderateScaleVertical(65),
                  width: moderateScale(45),
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderColor: '#D5D5D5',
                }}>
                <TouchableOpacity
                  onPress={() => {
                    setupdatemodal(true);
                  }}>
                  <Text
                    style={{color: '#202224', fontWeight: '700', fontSize: 14}}>
                    Filter
                  </Text>
                </TouchableOpacity>
              </View>
              {/* Date */}
              <View
                style={{
                  backgroundColor: '#fff',
                  height: moderateScaleVertical(65),
                  width: moderateScale(60),
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'row',
                }}>
                <TouchableOpacity
                  onPress={() => {
                    setdate(true);
                  }}
                  style={{flexDirection: 'row'}}>
                  <Text
                    style={{color: '#202224', fontWeight: '700', fontSize: 14}}>
                    Date
                  </Text>
                  <Image
                    source={{
                      uri: 'https://cdn-icons-png.flaticon.com/512/2951/2951226.png',
                    }}
                    style={{height: moderateScale(8), width: moderateScale(8)}}
                  />
                </TouchableOpacity>
              </View>
              {/* Custom */}
              <View
                style={{
                  backgroundColor: '#fff',
                  height: moderateScaleVertical(65),
                  width: moderateScale(60),
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'row',
                  gap: 5,
                }}>
                <Text
                  style={{color: '#202224', fontWeight: '700', fontSize: 14}}>
                  Custom
                </Text>
                <Image
                  source={{
                    uri: 'https://cdn-icons-png.flaticon.com/512/2951/2951226.png',
                  }}
                  style={{height: moderateScale(8), width: moderateScale(8)}}
                />
              </View>
              {/* Reset  */}
              <View
                style={{
                  backgroundColor: '#fff',
                  height: moderateScaleVertical(65),
                  width: moderateScale(60),
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'row',
                  gap: 5,
                  borderTopRightRadius: 5,
                }}>
                <Image
                  source={{
                    uri: 'https://cdn-icons-png.flaticon.com/512/82/82004.png',
                  }}
                  style={{height: moderateScale(8), width: moderateScale(8)}}
                  tintColor="#EA0234"
                />
                <Text
                  style={{color: '#EA0234', fontWeight: '400', fontSize: 14}}>
                  Reset
                </Text>
              </View>
            </View>
            <View style={styles.buttoncomponent}>
              <View>
                <TouchableOpacity style={{alignItems: 'center'}}>
                  <Text
                    style={{
                      color: '#fff',
                      fontWeight: '700',
                      paddingTop: moderateScaleVertical(8),
                    }}>
                    Add New
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View style={{marginTop: moderateScaleVertical(45)}}>
            <Data />
          </View>
        </View>
      </View>
      {updatemodalfn()}
      {datefn()}
    </View>
  );
};

export default Branches;

const styles = StyleSheet.create({
  usernameBox: {
    paddingLeft: moderateScale(16),
  },
  box: {
    borderWidth: 1,
    width: moderateScale(130),
    borderColor: '#D8D8D8',
    backgroundColor: '#F1F4F9',
    borderRadius: 10,
    marginTop: '1%',
    height: moderateScaleVertical(45),
  },
  buttoncomponent: {
    alignSelf: 'center',
    marginTop: moderateScaleVertical(40),
    borderWidth: 1,
    height: moderateScaleVertical(40),
    width: moderateScale(85),
    borderRadius: 6,
    backgroundColor: '#E83030',
    borderColor: '#E83030',
  },
});
