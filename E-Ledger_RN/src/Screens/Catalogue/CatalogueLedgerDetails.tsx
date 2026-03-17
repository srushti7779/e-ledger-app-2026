import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import React, {useCallback, useContext, useEffect, useState} from 'react';
import {
  moderateScale,
  moderateScaleVertical,
} from '../../styles/responsiveSize';
import Top from '../../components/Top';
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {BranchContext} from '../../context/BranchContext';
import {LedgerContext} from '../../context/LedgerContext';
import {SettingContext} from '../../context/SettingsContext';
import {TextInput} from 'react-native-paper';
import { debounce } from '../../utils/safe-data-utils';

const CatalogueLedgerDetails = () => {
  const navigation = useNavigation();
  const router = useRoute();
  const {ledgerId, branchId} = router.params;
  const {
    handleAllLedgerProducts,
    loading,
    allLedgerSpecificProducts,
    totalItems,
  } = useContext(LedgerContext);
  const {handleLedgerDetails, ledgerDetails} = useContext(BranchContext);
  const {tokenData, getUserDetails} = useContext(SettingContext);
  const [offset, setOffset] = useState(0);
  const [limit, setLimit] = useState(5);
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(totalItems / limit);

  useFocusEffect(
    React.useCallback(() => {
      getUserDetails();
      if (ledgerId && branchId) {
        setOffset(0);
        setPage(1);
        handleAllLedgerProducts({ledgerId, branchId, offset: 0, limit});
        handleLedgerDetails(ledgerId);
      }
    }, [ledgerId, branchId, navigation]),
  );

  const debouncedSearch = useCallback(
    debounce((value: number | undefined) => {
      handleAllLedgerProducts({ledgerId, branchId, offset: 0, limit: value});
    }, 500),
    [],
  );

  useEffect(() => {
    if (limit > 0) {
      debouncedSearch(limit);
    }
  }, [limit]);

  const handleLimit = val => {
    setLimit(val);
  };

  const handleLedgerPress = (productId: number) => {
    navigation.navigate('CatalogueProduct', {productId, branchId});
  };

  const handleNextPage = () => {
    if (page < totalPages) {
      const newOffset = offset + limit;
      setOffset(newOffset);
      setPage(page + 1);
      handleAllLedgerProducts({ledgerId, branchId, offset: newOffset, limit});
    }
  };

  const handlePreviousPage = () => {
    if (page > 1) {
      const newOffset = offset - limit;
      setOffset(newOffset);
      setPage(page - 1);
      handleAllLedgerProducts({ledgerId, branchId, offset: newOffset, limit});
    }
  };

  const renderFooter = () => {
    return loading ? <ActivityIndicator /> : null;
  };

  return (
    <View style={{backgroundColor: '#f4f6fb', height: '100%'}}>
      <ScrollView scrollEventThrottle={400}>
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
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('CatalogueDetails', {branchId})
              }>
              <Image
                source={require('../../../assets/Icons/Form/Back.png')}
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
              Catalogue/{ledgerDetails?.name}/Ledger/
              {ledgerDetails?.ledgers && ledgerDetails.ledgers[0].name}
            </Text>
          </View>
        </View>
        <View
          style={{
            flex: 1,
            gap: 20,
            flexDirection: 'row',
            flexWrap: 'wrap',
            paddingHorizontal: 20,
            marginVertical: 20,
          }}>
          {allLedgerSpecificProducts?.length === 0 && !loading ? (
            <View
              style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
              <Text style={{fontSize: 20, marginTop: 20}}>
                No product Found
              </Text>
            </View>
          ) : tokenData?.user_permission?.includes('READ') ? (
            allLedgerSpecificProducts?.map(
              (
                item: {id: number; article: string; image: string},
                index: number,
              ) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleLedgerPress(item.id)}>
                  <View
                    style={{
                      width:
                        (limit <= 5 && 230) ||
                        (limit > 5 && limit <= 25 && 180) ||
                        (limit > 25 && 120),
                      height:
                        (limit <= 5 && 240) ||
                        (limit > 5 && limit <= 25 && 200) ||
                        (limit > 25 && 130),
                      borderRadius: 20,
                      overflow: 'hidden',
                    }}>
                    {item.image ? (
                      <Image
                        source={{uri: item.image}}
                        style={{
                          width:
                            (limit <= 5 && 230) ||
                            (limit > 5 && limit <= 25 && 180) ||
                            (limit > 25 && 120),
                          height:
                            (limit <= 5 && 200) ||
                            (limit > 5 && limit <= 25 && 170) ||
                            (limit > 25 && 100),
                        }}
                      />
                    ) : (
                      <></>
                    )}
                    <View
                      style={{
                        backgroundColor: 'white',
                        flex: 1,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                      <Text style={{fontSize: 18, color: 'black'}}>
                        {item.article}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ),
            )
          ) : (
            <Text style={{fontSize: 20, color: '#333', marginTop: 20}}>
              No Records
            </Text>
          )}
        </View>
        {renderFooter()}
      </ScrollView>
      <View
        style={{
          justifyContent: 'space-between',
          alignItems: 'center',
          height: 60,
          flexDirection: 'row',
          borderRadius: 10,
          marginHorizontal: 10,
          paddingHorizontal: 10,
          backgroundColor: 'white',
        }}>
        <View style={{width: 60}}>
          <TextInput
            placeholder="limit"
            onChangeText={val => handleLimit(val)}
            value={`${limit}`}
            mode="outlined"
          />
        </View>

        <View style={styles.paginationButtons}>
          {page > 1 && (
            <TouchableOpacity
              onPress={handlePreviousPage}
              style={styles.pageButton}>
              <Text style={styles.pageButtonText}>&lt;</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity onPress={handleNextPage} style={styles.pageButton}>
            <Text style={styles.pageButtonText}>Next Page &gt;</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.pageInfo}>
          <Text style={styles.pageText}>Page</Text>
          <Text style={{...styles.pageInput, paddingTop: 3}}>{page}</Text>
          <Text style={styles.pageText}>of {totalPages}</Text>
        </View>
      </View>
    </View>
  );
};

export default CatalogueLedgerDetails;

const styles = StyleSheet.create({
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
  firstPageButton: {
    marginRight: 20,
  },
  firstPageText: {
    color: 'blue',
    fontSize: 16,
  },
  paginationButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pageButton: {
    backgroundColor: 'blue',
    padding: 10,
    marginHorizontal: 5,
    borderRadius: 5,
  },
  pageButtonText: {
    color: 'white',
    fontSize: 16,
  },
  pageInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 20,
  },
  pageText: {
    fontSize: 16,
    marginHorizontal: 5,
    color: 'black',
  },
  pageInput: {
    width: 30,
    height: 30,
    borderWidth: 1,
    textAlign: 'center',
    fontSize: 16,
    color: 'black',
    borderRadius: 100,
  },
});
