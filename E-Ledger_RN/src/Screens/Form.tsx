import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';
import React, {useState} from 'react';
import Top from '../components/Top';
import {moderateScale, moderateScaleVertical} from '../styles/responsiveSize';
import Fontfamily from '../../assets/Styles/Fontfamily';

export default function App() {
  const [article, setarticle] = useState('');
  const [LP, setLP] = useState('');
  const [cell, setcell] = useState('');
  const [MI, setMI] = useState('');
  const [school1, setschool1] = useState('');
  const [school2, setschool2] = useState('');
  const [trg1, settrg1] = useState('');
  const [trg2, settrg2] = useState('');
  return (
    <View style={{backgroundColor: '#f4f6fb', height: '100%'}}>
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
      <View
        style={{
          marginLeft: moderateScale(10),
          marginRight: moderateScale(10),
          marginTop: moderateScaleVertical(21),
        }}>
        <View
          style={{
            marginLeft: moderateScale(15),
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
              fontFamily: Fontfamily.regular,
            }}>
            Q Branch/Ledgers/Ration
          </Text>
        </View>

        {/* Form Starts */}
        <View
          style={{
            backgroundColor: '#fff',
            width: moderateScale(340),
            alignSelf: 'center',
            height: moderateScaleVertical(580),
            borderRadius: 15,
            marginTop: moderateScaleVertical(20),
          }}>
          {/* Camera Icon */}
          <View
            style={{
              alignItems: 'center',
              marginTop: moderateScaleVertical(18),
            }}>
            <View
              style={{
                backgroundColor: '#ECECEE',
                width: moderateScale(28),
                height: moderateScaleVertical(60),
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 30,
              }}>
              <Image
                source={{
                  uri: 'https://cdn-icons-png.flaticon.com/512/45/45010.png',
                }}
                style={{height: moderateScale(12), width: moderateScale(12)}}
              />
            </View>
            <TouchableOpacity>
              <Text style={{color: '#4379EE', fontFamily: Fontfamily.regular}}>
                Upload Photo
              </Text>
            </TouchableOpacity>
          </View>
          {/* Form Fields start */}
          {/* Article and LP */}
          <View
            style={{alignItems: 'center', marginTop: moderateScaleVertical(8)}}>
            <View style={{flexDirection: 'row', gap: 50}}>
              <View style={styles.usernameBox}>
                <Text
                  style={{
                    fontWeight: '600',
                    fontSize: 16,
                    color: '#606060',
                    fontFamily: Fontfamily.regular,
                    paddingLeft: moderateScale(2),
                  }}>
                  Article:
                </Text>
                <View style={styles.box}>
                  <TextInput
                    placeholder="Enter Article name"
                    placeholderTextColor="#A6A6A6"
                    style={{
                      paddingLeft: moderateScale(8),
                      paddingTop: moderateScaleVertical(8),
                    }}
                    value={article}
                    onChangeText={setarticle}
                  />
                </View>
              </View>
              <View style={styles.usernameBox}>
                <Text
                  style={{
                    fontWeight: '600',
                    fontSize: 16,
                    color: '#606060',
                    fontFamily: Fontfamily.regular,
                    paddingLeft: moderateScale(2),
                  }}>
                  LP Number:
                </Text>
                <View style={styles.box}>
                  <TextInput
                    placeholder="Enter LP Number"
                    placeholderTextColor="#A6A6A6"
                    style={{
                      paddingLeft: moderateScale(8),
                      paddingTop: moderateScaleVertical(8),
                    }}
                    value={LP}
                    onChangeText={setLP}
                  />
                </View>
              </View>
            </View>
          </View>
          {/* Cell Room and MI */}
          <View
            style={{
              alignItems: 'center',
              marginTop: moderateScaleVertical(28),
            }}>
            <View style={{flexDirection: 'row', gap: 50}}>
              <View style={styles.usernameBox}>
                <Text
                  style={{
                    fontWeight: '600',
                    fontSize: 16,
                    color: '#606060',
                    fontFamily: Fontfamily.regular,
                    paddingLeft: moderateScale(2),
                  }}>
                  Auto Cell:
                </Text>
                <View style={styles.box}>
                  <TextInput
                    placeholder="Enter Value"
                    style={{
                      paddingLeft: moderateScale(8),
                      paddingTop: moderateScaleVertical(8),
                    }}
                    placeholderTextColor="#A6A6A6"
                    value={cell}
                    onChangeText={setcell}
                  />
                </View>
              </View>
              <View style={styles.usernameBox}>
                <Text
                  style={{
                    fontWeight: '600',
                    fontSize: 16,
                    color: '#606060',
                    fontFamily: Fontfamily.regular,
                    paddingLeft: moderateScale(2),
                  }}>
                  MI Room:
                </Text>
                <View style={styles.box}>
                  <TextInput
                    placeholder="Enter Value"
                    style={{
                      paddingLeft: moderateScale(8),
                      paddingTop: moderateScaleVertical(8),
                    }}
                    placeholderTextColor="#A6A6A6"
                    value={MI}
                    onChangeText={setMI}
                  />
                </View>
              </View>
            </View>
          </View>
          {/* School 1 and TRG 1*/}
          <View
            style={{
              alignItems: 'center',
              marginTop: moderateScaleVertical(28),
            }}>
            <View style={{flexDirection: 'row', gap: 50}}>
              <View style={styles.usernameBox}>
                <Text
                  style={{
                    fontWeight: '600',
                    fontSize: 16,
                    color: '#606060',
                    fontFamily: Fontfamily.regular,
                    paddingLeft: moderateScale(2),
                  }}>
                  School:
                </Text>
                <View style={styles.box}>
                  <TextInput
                    placeholder="Enter Value"
                    style={{
                      paddingLeft: moderateScale(8),
                      paddingTop: moderateScaleVertical(8),
                    }}
                    placeholderTextColor="#A6A6A6"
                    value={school1}
                    onChangeText={setschool1}
                  />
                </View>
              </View>
              <View style={styles.usernameBox}>
                <Text
                  style={{
                    fontWeight: '600',
                    fontSize: 16,
                    color: '#606060',
                    fontFamily: Fontfamily.regular,
                    paddingLeft: moderateScale(2),
                  }}>
                  TRG Cell:
                </Text>
                <View style={styles.box}>
                  <TextInput
                    placeholder="Enter Value"
                    style={{
                      paddingLeft: moderateScale(8),
                      paddingTop: moderateScaleVertical(8),
                    }}
                    placeholderTextColor="#A6A6A6"
                    value={trg1}
                    onChangeText={settrg1}
                  />
                </View>
              </View>
            </View>
          </View>
          {/* School 2 and TRG 2 */}
          <View
            style={{
              alignItems: 'center',
              marginTop: moderateScaleVertical(28),
            }}>
            <View style={{flexDirection: 'row', gap: 50}}>
              <View style={styles.usernameBox}>
                <Text
                  style={{
                    fontWeight: '600',
                    fontSize: 16,
                    color: '#606060',
                    fontFamily: Fontfamily.regular,
                    paddingLeft: moderateScale(2),
                  }}>
                  School:
                </Text>
                <View style={styles.box}>
                  <TextInput
                    placeholder="Enter Value"
                    style={{
                      paddingLeft: moderateScale(8),
                      paddingTop: moderateScaleVertical(8),
                    }}
                    placeholderTextColor="#A6A6A6"
                    value={school2}
                    onChangeText={setschool2}
                  />
                </View>
              </View>
              <View style={styles.usernameBox}>
                <Text
                  style={{
                    fontWeight: '600',
                    fontSize: 16,
                    color: '#606060',
                    fontFamily: Fontfamily.regular,
                    paddingLeft: moderateScale(2),
                  }}>
                  TRG Cell:
                </Text>
                <View style={styles.box}>
                  <TextInput
                    placeholder="Enter Value"
                    style={{
                      paddingLeft: moderateScale(8),
                      paddingTop: moderateScaleVertical(8),
                    }}
                    placeholderTextColor="#A6A6A6"
                    value={trg2}
                    onChangeText={settrg2}
                  />
                </View>
              </View>
            </View>
          </View>

          {/* Button */}
          <View style={styles.buttoncomponent}>
            <View>
              <TouchableOpacity style={{alignItems: 'center'}}>
                <Text
                  style={{
                    color: '#fff',
                    fontWeight: '700',
                    paddingTop: moderateScaleVertical(3),
                  }}>
                  Add New
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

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
    marginTop: moderateScaleVertical(3),
    height: moderateScaleVertical(45),
  },
  buttoncomponent: {
    alignSelf: 'center',
    marginTop: moderateScaleVertical(40),
    borderWidth: 1,
    height: moderateScaleVertical(30),
    width: moderateScale(55),
    borderRadius: 6,
    backgroundColor: '#E83030',
    borderColor: '#E83030',
  },
});
