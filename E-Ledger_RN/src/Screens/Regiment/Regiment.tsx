import {View, Text} from 'react-native';
import React, {useContext, useState} from 'react';
import {TouchableOpacity} from 'react-native';
import {Image} from 'react-native';
import {
  moderateScale,
  moderateScaleVertical,
} from '../../styles/responsiveSize';
import Top from '../../components/Top';
import {ScrollView} from 'react-native';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {ActivityIndicator, Menu, Provider} from 'react-native-paper';
import {SettingContext} from '../../context/SettingsContext';
import {OfficeContext} from '../../context/OfficeContext';
import DeleteModal from '../../components/Modal/DeleteModal';
import MenuModal from '../../components/Modal/MenuModal';

const Regiment = () => {
  const navigation = useNavigation();

  const {getAllOffices, officeList, loading, deleteOffice} =
    useContext(OfficeContext);
  const {tokenData, getUserDetails} = useContext(SettingContext);

  const [visibleMenu, setVisibleMenu] = useState<any>({visible: false});
  const [modalVisible, setModalVisible] = useState<any>({visible: false});

  useFocusEffect(
    React.useCallback(() => {
      getUserDetails();
      getAllOffices();
    }, []),
  );

  const handleBranchPress = (cellId: string, officeId: number) => {
    navigation.navigate('RegimentTable', {cellId, officeId});
  };

  const handleDeleteBranch = (id: any) => {
    deleteOffice(id);
    closeModal();
  };

  const closeModal = () => setModalVisible({visible: false});
  return (
    <Provider>
      <View style={{backgroundColor: '#f4f6fb', height: '100%'}}>
        <ScrollView>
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
              <TouchableOpacity onPress={() => navigation.goBack()}>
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
                Regiments
              </Text>
            </View>
          </View>
          <View
            style={{
              marginTop: moderateScaleVertical(15),
              flexDirection: 'row',
              gap: 20,
              flexWrap: 'wrap',
              paddingLeft: 30,
            }}>
            {loading ? (
              <ActivityIndicator size="large" color="#0000ff" />
            ) : tokenData?.user_permission?.includes('READ') ? (
              officeList?.map((item: any, index: number) => (
                <View
                  key={index}
                  style={{
                    position: 'relative',
                    marginBottom: moderateScaleVertical(10),
                  }}>
                  <TouchableOpacity
                    onPress={() => handleBranchPress(item.name, item.id)}
                    key={index}>
                    <View
                      key={index}
                      style={{
                        paddingHorizontal: 10,
                        backgroundColor: 'white',
                        width: 210,
                        height: 150,
                        justifyContent: 'center',
                        alignItems: 'center',
                        borderRadius: 10,
                        marginBottom: moderateScaleVertical(10),
                        shadowColor: '#000',
                        shadowOffset: {width: 0, height: 2},
                        shadowOpacity: 0.25,
                        shadowRadius: 6.27,
                        elevation: 5,
                      }}>
                      <Text
                        style={{
                          color: '#202224',
                          fontSize: 32,
                          fontWeight: '400',
                          letterSpacing: 1,
                        }}>
                        {item.column_name}
                      </Text>
                    </View>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={{
                      position: 'absolute',
                      right: 12,
                      top: 10,
                      width: 20,
                    }}
                    onPress={event =>
                      setVisibleMenu({
                        visible: true,
                        fn: {
                          onDelete: () => {
                            setModalVisible({
                              visible: true,
                              fn: {
                                onSuccess: () => handleDeleteBranch(item.id),
                              },
                            });
                            setVisibleMenu({visible: false});
                          },
                        },
                      })
                    }>
                    <Image
                      style={{width: 30, height: 30}}
                      source={require('../../../assets/Icons/Single/more.png')}
                    />
                  </TouchableOpacity>
                </View>
              ))
            ) : (
              <Text
                style={{
                  fontSize: 20,
                  color: '#333',
                  marginTop: 20,
                }}>
                No Records
              </Text>
            )}

            {tokenData?.user_permission?.includes('WRITE') && (
              <TouchableOpacity
                onPress={() => navigation.navigate('AddNewOffices')}>
                <View
                  style={{
                    backgroundColor: 'white',
                    width: 210,
                    height: 150,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 10,
                    shadowColor: '#000',
                    shadowOffset: {width: 0, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 6.27,
                    elevation: 5,
                  }}>
                  <Text
                    style={{
                      color: '#202224',
                      fontSize: 25,
                      fontWeight: '400',
                      letterSpacing: 1,
                    }}>
                    + Add New
                  </Text>
                </View>
              </TouchableOpacity>
            )}
          </View>
        </ScrollView>
        <MenuModal
          modalVisible={visibleMenu}
          closeModal={() => setVisibleMenu({visible: false})}
        />
        <DeleteModal
          modalVisible={modalVisible}
          closeModal={closeModal}
          setModalVisible={setModalVisible}
        />
      </View>
    </Provider>
  );
};

export default Regiment;
