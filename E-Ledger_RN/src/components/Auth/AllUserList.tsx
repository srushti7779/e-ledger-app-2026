import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import React, {useContext} from 'react';
import {Card} from 'react-native-paper';
import {Image} from 'react-native';
import {SettingContext} from '../../context/SettingsContext';
import {useFocusEffect} from '@react-navigation/native';

const AllUserList = ({setSelectedUser}: {setSelectedUser: any}) => {
  const {userList, appUserList, loading} = useContext(SettingContext);

  useFocusEffect(
    React.useCallback(() => {
      userList();
    }, []),
  );

  return (
    <ScrollView>
      <View
        style={{
          flex: 1,
          flexDirection: 'row',
          flexWrap: 'wrap',
          padding: 28,
          gap: 30,
        }}>
        {loading ? (
          <View>
            <ActivityIndicator size={100} />
          </View>
        ) : (
          appUserList?.map((item: any, index: number) => (
            <TouchableOpacity
              key={index}
              onPress={() => setSelectedUser(item.user_name)}>
              <Card
                style={{
                  padding: 20,
                  flexDirection: 'column',
                  alignItems: 'center',
                  minWidth: 280,
                }}>
                <Image
                  source={require('../../../assets/Icons/Single/profile.png')}
                  style={{height: 120, width: 120, marginHorizontal: 'auto'}}
                />
                <Text style={styles.titleText}>{item.name}</Text>
                <Text style={styles.subTitleText}>{item.user_name}</Text>
                <Text style={styles.captionText}>{item.title}</Text>
              </Card>
            </TouchableOpacity>
          ))
        )}
      </View>
    </ScrollView>
  );
};

export default AllUserList;

const styles = StyleSheet.create({
  titleText: {
    fontSize: 26,
    color: 'black',
    fontWeight: '700',
    textShadowColor: 'black',
    textShadowOffset: {width: 10, height: 10},
    fontFamily: 'NunitoSans-Regular',
    textAlign: 'center',
  },
  subTitleText: {
    fontSize: 24,
    color: 'black',
    fontWeight: '700',
    textShadowColor: 'black',
    textShadowOffset: {width: 10, height: 10},
    fontFamily: 'NunitoSans-Regular',
    textAlign: 'center',
  },
  captionText: {
    fontSize: 18,
    color: 'black',
    fontWeight: '700',
    textShadowColor: 'black',
    textShadowOffset: {width: 10, height: 10},
    fontFamily: 'NunitoSans-Regular',
    textAlign: 'center',
  },
});
