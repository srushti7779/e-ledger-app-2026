import React, {createContext, useContext, useState} from 'react';
import {DatabaseContext} from './DatabaseContext';
import {useToast} from 'react-native-toast-notifications';
import {useNavigation} from '@react-navigation/native';
import {BranchContext} from './BranchContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const SettingContext = createContext('');

export const SettingContextProvider = ({children}: {children: JSX.Element}) => {
  //   const navigation = useNavigation();
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  const [userTypes, setUserType] = useState();
  const [userData, setUserData] = useState();
  const [tokenData, setTokenData] = useState();
  const [appUserList, setUserList] = useState();
  const [appUserListSettings, setUserListForSettings] = useState();
  const {initialiseDatabase: db} = useContext(DatabaseContext);
  const {handleActivityManager} = useContext(BranchContext);

  const [token, setToken] = useState<any>();

  const fetchToken = async () => {
    try {
      const storedToken: any = await AsyncStorage.getItem('token');
      setToken(JSON.parse(storedToken));
    } catch (error) {
      console.error('Error fetching token:', error);
    }
  };

  const getUserDetails = async () => {
    const token = await AsyncStorage.getItem('token');
    const id = JSON.parse(token);
    db.transaction(tx => {
      tx.executeSql(
        `SELECT app_user_info.*, user_type_info.title, user_type_info.type, user_type_info.description
        FROM app_user_info 
        JOIN user_type_info ON app_user_info.user_type = user_type_info.id WHERE app_user_info.id = ?;`,
        [id.id],
        (tx, results) => {
          setTokenData(results.rows.raw()[0]);
        },
        e => console.log(e),
      );
    });
  };

  const userTypeList = () => {
    try {
      db.transaction(tx => {
        tx.executeSql(
          // 'SELECT name FROM sqlite_master WHERE type="table";',
          'SELECT * from user_type_info;',
          [],
          (tx, results) => {
            setUserType(results.rows.raw());
          },
        );
      });
    } catch (error) {
      console.log(error);
    }
  };

  const userList = () => {
    setLoading(true);
    try {
      db.transaction(tx => {
        tx.executeSql(
          `SELECT app_user_info.*, user_type_info.title, user_type_info.type, user_type_info.description
        FROM app_user_info 
        JOIN user_type_info ON app_user_info.user_type = user_type_info.id;`,
          [],
          (tx, results) => {
            setLoading(false);
            setUserList(results.rows.raw());
          },
          () => {
            setLoading(false);
          },
        );
      });
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };

  const userListForSettings = () => {
    setUserListForSettings([]);
    try {
      db.transaction(tx => {
        tx.executeSql(
          `SELECT app_user_info.*, user_type_info.title, user_type_info.type, user_type_info.description
        FROM app_user_info 
        JOIN user_type_info ON app_user_info.user_type = user_type_info.id;`,
          [],
          (tx, results) => {
            setUserListForSettings(results.rows.raw());
          },
          () => {
            setUserListForSettings([]);
          },
        );
      });
    } catch (error) {
      console.log(error);
    }
  };

  const getUserById = (id: number) => {
    setLoading(true);
    setUserData(null);
    db.transaction(tx => {
      tx.executeSql(
        `SELECT app_user_info.*, user_type_info.title, user_type_info.type, user_type_info.description
          FROM app_user_info 
          JOIN user_type_info ON app_user_info.user_type = user_type_info.id 
          WHERE app_user_info.id = ?;`,
        [id],
        (tx, results) => {
          setLoading(false);
          setUserData(results.rows.raw()[0]);
        },
        e => {
          setLoading(false);
          console.log(e);
        },
      );
    });
  };

  const findDuplicateUser = (values: {username: string; password: string}) => {
    return new Promise((resolve, reject) => {
      db.transaction(txn => {
        txn.executeSql(
          'SELECT * from app_user_info WHERE user_name = ? AND password = ?;',
          [values.username, values.password],
          (txn, results) => {
            resolve(results.rows.raw());
          },
          (error: any) => {
            reject(error);
          },
        );
      });
    });
  };

  const updateUser = async (values: any, callBack: any) => {
    await fetchToken();
    try {
      const doesUserExists: any = await findDuplicateUser({
        username: values.username,
        password: values.password,
      });

      if (doesUserExists?.length === 0) {
        return toast.show(
          'User with this username and password does not exists',
          {
            type: 'warning',
          },
        );
      }
      setLoading(true);
      db.transaction(txn => {
        txn.executeSql(
          'UPDATE app_user_info SET user_type = ?,user_permission = ?,password = ? WHERE id = ?',
          [+values.userType, values.userPermission, values.password, values.id],
          async () => {
            toast.show('Success', {type: 'success'});
            await userList();
            setLoading(false);
            handleActivityManager({
              userId: token.id,
              heading: 'User Updated',
              module: 'Settings, User',
              description: `has updated a user`,
            });
            callBack();
          },
          (error: any) => {
            toast.show('Unable to create the user', {type: 'warning'});
            setLoading(false);
          },
        );
      });
    } catch (error) {}
  };

  const deleteUser = async (userId: number, callBack: any) => {
    await db.transaction(txn => {
      txn.executeSql('SELECT * from app_user_info;', [], (txn, results) => {
        if (results.rows.raw().length === 1) {
          return toast.show(
            'User with this username and password does not exists',
            {
              type: 'warning',
            },
          );
        }
      });
    });

    await db.transaction(txn => {
      txn.executeSql(
        'DELETE from app_user_info WHERE id = ?;',
        [userId],
        () => {
          handleActivityManager({
            userId: token.id,
            heading: 'User Deleted',
            module: 'Settings, User',
            description: `has deleted a user`,
          });
          toast.show('Success', {
            type: 'success',
          });
          userList();
          callBack();
        },
        e => {
          console.log('Error in deleting');
        },
      );
    });
  };

  const addUser = async (values: any) => {
    await fetchToken();
    try {
      const doesUserExists: any = await findDuplicateUser({
        username: values.username,
        password: values.password,
      });

      if (doesUserExists?.length > 0) {
        return toast.show(
          'User with this username and password already exists',
          {
            type: 'warning',
          },
        );
      }
      setLoading(true);
      db.transaction(txn => {
        txn.executeSql(
          'INSERT INTO app_user_info (name,user_name,user_type,user_permission,password) VALUES (?,?,?,?,?)',
          [
            values.name,
            values.username,
            +values.userType,
            values.userPermission,
            values.password,
          ],
          () => {
            toast.show('Success', {type: 'success'});
            userList();
            setLoading(false);
            if (token) {
              handleActivityManager({
                userId: token.id,
                heading: 'User Added',
                module: 'Settings, User',
                description: `has added a user`,
              });
            }
          },
          (error: any) => {
            console.log(error);
            toast.show('Unable to create the user', {type: 'warning'});
            setLoading(false);
          },
        );
      });
    } catch (error) {}
  };

  const createUserTypesSettings = async (values: any) => {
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
              console.error('Transaction error:', error, tx);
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

  return (
    <SettingContext.Provider
      value={{
        addUser,
        loading,
        userTypeList,
        userTypes,
        appUserList,
        userList,
        createUserTypesSettings,
        getUserById,
        userData,
        deleteUser,
        updateUser,
        userListForSettings,
        appUserListSettings,
        tokenData,
        getUserDetails,
      }}>
      {children}
    </SettingContext.Provider>
  );
};
