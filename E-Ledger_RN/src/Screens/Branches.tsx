import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React, {useContext, useState} from 'react';
import {moderateScale, moderateScaleVertical} from '../styles/responsiveSize';
import Top from '../components/Top';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {BranchContext} from '../context/BranchContext';
import {ActivityIndicator} from 'react-native';
import {SettingContext} from '../context/SettingsContext';
import {Button, Menu, Provider} from 'react-native-paper';
import DeleteModal from '../components/Modal/DeleteModal';
import MenuModal from '../components/Modal/MenuModal';

const Branches = () => {
  const navigation = useNavigation();
  const [visibleMenu, setVisibleMenu] = useState<any>({visible: false});
  const [modalVisible, setModalVisible] = useState<any>({visible: false});

  const {branchesList, handleBranchesList, loading, deleteBranch} =
    useContext(BranchContext);
  const {tokenData, getUserDetails} = useContext(SettingContext);

  useFocusEffect(
    React.useCallback(() => {
      handleBranchesList();
      getUserDetails();
    }, []),
  );

  const handleBranchPress = (branchId: number) => {
    navigation.navigate('BranchDetails', {branchId});
  };

  const handleDeleteBranch = (id: any) => {
    deleteBranch(id);
    closeModal();
  };

  const handleUpdateBranch = id => {
    navigation.navigate('UpdateBranch', {branchId: id});
  };

  const closeModal = () => setModalVisible({visible: false});

  return (
    <Provider>
      <View style={{backgroundColor: '#f4f6fb', height: '100%'}}>
        <ScrollView>
          <View>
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
                    source={require('../../assets/Icons/Form/Back.png')}
                    style={{
                      height: moderateScale(15),
                      width: moderateScale(15),
                      marginTop: moderateScaleVertical(5),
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
                  All Branches
                </Text>
              </View>
              <View
                style={{
                  marginTop: moderateScaleVertical(15),
                  flexDirection: 'row',
                  gap: 20,
                  flexWrap: 'wrap',
                  paddingLeft: 10,
                }}>
                {loading ? (
                  <ActivityIndicator size="large" color="#0000ff" />
                ) : tokenData?.user_permission?.includes('READ') ? (
                  branchesList &&
                  branchesList.map((item, index) => (
                    <View
                      key={index}
                      style={{
                        position: 'relative',
                        marginBottom: moderateScaleVertical(10),
                      }}>
                      <TouchableOpacity
                        onPress={() => handleBranchPress(item.id)}
                        style={{paddingHorizontal: 10}}>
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
                              fontSize: 32,
                              fontWeight: '400',
                              letterSpacing: 1,
                            }}>
                            {item.name}
                          </Text>
                          <Text
                            style={{
                              color: '#202224',
                              fontSize: 20,
                              fontWeight: '400',
                              letterSpacing: 1,
                              marginTop: 20,
                            }}>
                            Total Ledgers :- {item.ledger_count || '0'}
                          </Text>
                        </View>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={{position: 'absolute', right: 12, top: 10}}
                        onPress={() =>
                          setVisibleMenu({
                            visible: true,
                            fn: {
                              onDelete: () => {
                                setModalVisible({
                                  visible: true,
                                  fn: {
                                    onSuccess: () =>
                                      handleDeleteBranch(item.id),
                                  },
                                });
                                setVisibleMenu({visible: false});
                              },
                              onUpdate: () => {
                                handleUpdateBranch(item.id);
                                setVisibleMenu({visible: false});
                              },
                            },
                          })
                        }>
                        <Image
                          style={{width: 30, height: 30}}
                          source={require('../../assets/Icons/Single/more.png')}
                        />
                      </TouchableOpacity>
                    </View>
                  ))
                ) : (
                  <Text style={{fontSize: 20, color: '#333', marginTop: 20}}>
                    No Records
                  </Text>
                )}

                {tokenData?.user_permission?.includes('WRITE') && (
                  <TouchableOpacity
                    onPress={() => navigation.navigate('AddNewBranch')}>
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
            </View>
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

export default Branches;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuButton: {
    fontSize: 24,
  },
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
