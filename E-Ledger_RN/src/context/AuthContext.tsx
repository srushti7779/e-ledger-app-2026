import React, {createContext, useContext, useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {DatabaseContext} from './DatabaseContext';
import {useToast} from 'react-native-toast-notifications';
import {SettingContext} from './SettingsContext';

export const AuthContext = createContext('');

export const AuthContextProvider = ({children}: {children: JSX.Element}) => {
  const toast = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [token, setToken] = useState<any>();
  const [subscriptionObj, setSubscriptionObj] = useState<any>(null);
  const {initialiseDatabase: db} = useContext(DatabaseContext);
  const {userTypeList} = useContext(SettingContext);

  const logIn = async (values: any) => {
    try {
      return new Promise((resolve, reject) => {
        db.transaction((tx: any) => {
          tx.executeSql(
            `SELECT app_user_info.*, user_type_info.title, user_type_info.type, user_type_info.description
            FROM app_user_info 
            JOIN user_type_info ON app_user_info.user_type = user_type_info.id 
            WHERE app_user_info.user_name = ? AND app_user_info.password = ?;`,
            [values.username, values.password],
            async (tx: any, results: any) => {
              if (results.rows.length === 0) {
                reject('No user found');
              } else {
                resolve(results.rows.raw());
                try {
                  await AsyncStorage.setItem(
                    'token',
                    JSON.stringify(results.rows.raw()[0]),
                  );
                  setToken(JSON.stringify(results.rows.raw()[0]) as any);
                } catch (error) {
                  console.log(error, 'error in saving data in token');
                }
              }
            },
            (tx: any, error: any) => {
              console.log(error);
              console.error('Transaction error:', error);
              reject(error);
            },
          );
        });
      });
    } catch (error) {
      console.error('Error in logIn:', error);
      throw error;
    }
  };

  const createUserTypes = async (values: any) => {
    try {
      return new Promise((resolve, reject) => {
        db.transaction((tx: any) => {
          const placeholders = values.map(() => '(?,?,?)').join(',');
          const query = `INSERT INTO user_type_info (title,type,description) VALUES ${placeholders};`;
          const flattenedValues = values.reduce(
            (acc, val) => acc.concat(val.title, val.type, val.description),
            [],
          );

          tx.executeSql(
            query,
            flattenedValues,
            () => {
              toast.show('Success', {type: 'success'});
              userTypeList();
              resolve('Success');
            },
            (tx: any, error: any) => {
              console.error('Transaction error:', error);
              toast.show('Error', {type: 'error'});
              reject(error);
            },
          );
        });
      });
    } catch (error) {
      toast.show('Unable to create the user', {type: 'warning'});
      console.error('Error in create type:', error);
    }
  };

  const isSignedIn = () => {
    return new Promise((resolve, reject) => {
      loadString('token')
        .then(x => {
          if (x !== null) {
            resolve(x);
          } else {
            resolve(null);
          }
        })
        .catch(ex => reject(ex));
    });
  };

  const getUserToken = async () => {
    const token = await AsyncStorage.getItem('token');
    return token;
  };

  async function loadString(key: string): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(key);
    } catch {
      // not sure why this would fail... even reading the RN docs I'm unclear
      return null;
    }
  }

  const createDeviceInfoData = async data => {
    try {
      if (subscriptionObj) {
        return toast.show('Details Saved Already', {type: 'success'});
      }
      if (!data.uniqueId || !data.model) {
        return toast.show('No device data found', {type: 'warning'});
      }
      return new Promise((resolve, reject) => {
        db.transaction((tx: any) => {
          const query = `INSERT INTO user_subscription_info (uniqueId,model) VALUES (?,?);`;
          tx.executeSql(
            query,
            [data.uniqueId, data.model],
            async (err, id) => {
              toast.show('Success', {type: 'success'});
              await isSubscribed();
              return resolve('Success');
            },
            (tx: any, error: any) => {
              console.error('Transaction error:', error);
              toast.show('Error', {type: 'error'});
              reject(error);
            },
          );
        });
      });
    } catch (error) {
      toast.show('Unable to create the user', {type: 'warning'});
      console.error('Error in create type:', error);
    }
  };

  const updateSubscription = async (data: any) => {
    try {
      if (!data.start_date || !data.end_date || !data.uniqueId) {
        return toast.show('No device data found', {type: 'warning'});
      }
      return new Promise((resolve, reject) => {
        db.transaction((tx: any) => {
          const query = `UPDATE user_subscription_info SET start_date = ? ,end_date = ? WHERE uniqueId = ? and id = 1;`;
          tx.executeSql(
            query,
            [data.start_date, data.end_date, data.uniqueId],
            () => {
              toast.show('Success', {type: 'success'});
              isSubscribed();
              resolve('Success');
            },
            (tx: any, error: any) => {
              console.error('Transaction error:', error);
              toast.show('Error', {type: 'error'});
              reject(error);
            },
          );
        });
      });
    } catch (error) {
      toast.show('Unable to create the user', {type: 'warning'});
      console.error('Error in create type:', error);
    }
  };

  const isSubscribed = async () => {
    return new Promise<void>((resolve, reject) => {
      db.transaction((tx: any) => {
        tx.executeSql(
          'SELECT * from user_subscription_info WHERE id = 1;',
          [],
          (e, res) => {
            if (res.rows.raw().length > 0) {
              setSubscriptionObj(res.rows.raw()[0]);
            }
            return resolve();
          },
          (tx: any, error: any) => {
            console.error('Transaction error:', error);
            reject(error);
          },
        );
      });
    });
  };

  const logOut = async (callBack: any) => {
    setIsLoading(false);
    setToken(null);
    await AsyncStorage.removeItem('token');
    // callBack();
  };
  return (
    <AuthContext.Provider
      value={{
        logIn,
        logOut,
        getUserToken,
        isLoading,
        isSignedIn,
        createUserTypes,
        token,
        isSubscribed,
        subscriptionObj,
        createDeviceInfoData,
        updateSubscription,
      }}>
      {children}
    </AuthContext.Provider>
  );
};
