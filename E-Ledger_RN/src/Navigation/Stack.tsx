import React, {useContext, useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Login from '../Screens/Login';
import Drawer from './Drawer';
import {DatabaseContext} from '../context/DatabaseContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {StyleSheet} from 'react-native';
import LandingPage from '../components/LandingPage';
import Usertype from '../Screens/Auth/UserType';
import {SettingContext} from '../context/SettingsContext';
import FirstUser from '../Screens/Auth/FirstUser';
import {AuthContext} from '../context/AuthContext';
import SubcriptionScreen from '../Screens/Auth/SubcriptionScreen';
import moment from 'moment';

const Stack = createNativeStackNavigator();

const AppStack = () => {
  const [loading, setLoading] = useState(true);
  const {initiateALLTables, insertCommonOffice} = useContext(DatabaseContext);
  const {
    token: authToken,
    isSubscribed,
    subscriptionObj,
  } = useContext(AuthContext);

  const {userTypes, userTypeList, userList, appUserList} =
    useContext(SettingContext);
  const [token, setToken] = useState<any>(authToken);

  useEffect(() => {
    setToken(authToken);
  }, [authToken]);

  const fetchToken = async () => {
    try {
      const storedToken = await AsyncStorage.getItem('token');
      setToken(storedToken);
    } catch (error) {
      console.error('Error fetching token:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setTimeout(() => {
      fetchToken();
      insertCommonOffice();
    }, 2000);
    initiateALLTables();
    userTypeList();
    userList();
    isSubscribed();
  }, [initiateALLTables]);

  if (loading) {
    return <LandingPage />;
  }

  const checkSubscriptionValidity = () => {
    return (
      subscriptionObj?.end_date &&
      moment(subscriptionObj.end_date).isSameOrAfter(moment())
    );
  };

  const isSubscriptionValid = checkSubscriptionValidity();

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false,
        }}>
        {!isSubscriptionValid ? (
          <Stack.Screen name="SubcriptionScreen" component={SubcriptionScreen} />
        ) : userTypes?.length > 0 ? (
          appUserList?.length > 0 ? (
            token ? (
              <Stack.Screen name="Drawer" component={Drawer} />
            ) : (
              <Stack.Screen name="Login" component={Login} />
            )
          ) : (
            <Stack.Screen name="FirstUser" component={FirstUser} />
          )
        ) : (
          <Stack.Screen name="Usertype" component={Usertype} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppStack;

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
