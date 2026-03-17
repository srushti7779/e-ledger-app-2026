import {createContext, useContext, useState} from 'react';
import {useToast} from 'react-native-toast-notifications';
import {DatabaseContext} from './DatabaseContext';

export const OfficeContext = createContext('');

export const OfficeContextProvider = ({children}: {children: JSX.Element}) => {
  const toast = useToast();
  const {initialiseDatabase: db} = useContext(DatabaseContext);
  const [loading, setLoading] = useState<boolean>(false);
  const [officeDetails, setOfficeDetails] = useState<any>(null);
  const [branchDetails, setBranchDetails] = useState(null);
  const [regimentDetailsList, setRegimentList] = useState(null);
  const [officeList, setOfficeList] = useState<any>();

  const getAllOffices = async () => {
    setLoading(true);
    setOfficeList(null);
    await db.transaction((txn: any) => {
      txn.executeSql(
        `SELECT * from app_office_info;`,
        [],
        (tx, res) => {
          setLoading(false);
          setOfficeList(res.rows.raw());
        },
        (error: any) => {
          setLoading(false);
          setOfficeList(null);
        },
      );
    });
  };

  const getOfficeNameByFieldName = async (cellId: string, branchId: number) => {
    setOfficeDetails(null);
    await db.transaction(tx => {
      tx.executeSql(
        'SELECT * from app_column_info WHERE main_branches_info_id = ? AND field_name = ?',
        [branchId, cellId],
        (tx, result) => {
          setOfficeDetails(result.rows.raw()[0]);
        },
        error => {
          setOfficeDetails(null);
          console.log('Cannot Fetch the column');
        },
      );
    });
  };

  const deleteOffice = async (officeId: number) => {
    setOfficeDetails(null);
    await db.transaction(tx => {
      tx.executeSql(
        `DELETE from app_office_info WHERE id = ?`,
        [officeId],
        (tx, result) => {
          toast.show('Success', {type: 'success'});
          getAllOffices();
        },
        error => {
          console.log('Cannot Fetch the column');
        },
      );
    });
  };

  const handleBranchesDetails = async (branchId: number) => {
    try {
      setLoading(true);
      setBranchDetails(null);
      await db.transaction(tx => {
        tx.executeSql(
          `SELECT 
          app_column_info.*, 
          main_branches_info.name AS main_branch_name
            FROM 
          app_column_info
            JOIN 
          main_branches_info ON app_column_info.main_branches_info_id = main_branches_info.id
            WHERE 
          app_column_info.main_branches_info_id = ? 
          AND app_column_info.is_office = true;`,
          [branchId],
          (tx, results) => {
            if (results.rows.length > 0) {
              const rawData = results.rows.raw();
              const branchdata = {
                branch_name: rawData[0].main_branch_name,
                offices: rawData.map(row => ({
                  id: row.id,
                  name: row.name,
                  field_name: row.field_name,
                  app_user_info_id: row.app_user_info_id,
                  main_branches_info_id: row.main_branches_info_id,
                  created_at: row.created_at,
                  updated_at: row.updated_at,
                })),
              };
              console.log(rawData);
              setBranchDetails(branchdata);
              setLoading(false);
            } else {
              setBranchDetails(null); // or handle no results scenario
              setLoading(false);
            }
          },
          error => {
            console.log(error);
            setLoading(false);
          },
        );
      });
    } catch (error) {
      setLoading(false);
      console.log('Error in handleBranchesDetails:', error);
    }
  };

  const handleCraeteOffices = async (values: any, callBack: any) => {
    try {
      await db.transaction(txn => {
        txn.executeSql(
          `INSERT INTO app_office_info (name,column_name,app_user_info_id) VALUES (?,?,?)`,
          [values.name, values.column_name, values.app_user_info_id],
          (e, res) => {
            toast.show('Success', {type: 'success'});
            getAllOffices();
            callBack();
            txn.executeSql(
              `ALTER TABLE app_product_info ADD COLUMN ${values.name} VARCHAR NULL DEFAULT NULL`,
              [],
              () => {
                console.log('Added New Column');
              },
              () => {
                console.log('Error creating new Column in app products');
              },
            );
          },
          (error: any) => {
            console.log(error);
            toast.show('Unable to create the Office', {type: 'warning'});
          },
        );
      });
    } catch (error) {
      throw new Error('Unable to create');
    }
  };

  const handleAddBranchForOffices = async (values: any, callBack: any) => {
    try {
      db.transaction((txn: any) => {
        txn.executeSql(
          'INSERT INTO main_branches_info (name,app_user_info_id) VALUES (?,?)',
          [values.name, values.app_user_info_id],
          async (txn: any, res: any) => {
            toast.show('Success', {type: 'success'});
            callBack();
          },
          (error: any) => {
            console.log(error);
            toast.show('Unable to create the user', {type: 'warning'});
          },
        );
      });
    } catch (error) {
      throw new Error('Unable to create');
    }
  };

  const getOfficeDetails = async (cellId: string, id: number) => {
    setOfficeDetails(null);
    await db.transaction((txn: any) => {
      txn.executeSql(
        `SELECT * from app_office_info WHERE name = ? AND id = ?`,
        [cellId, id],
        (e, res) => {
          setOfficeDetails(res.rows.raw()[0]);
        },
        e => {
          setOfficeDetails(null);
          console.log('Error', e);
        },
      );
    });
  };

  const getAllProductList = async (
    cellId: string,
    selectedQuery: string,
    selectedDates: any,
  ) => {
    setLoading(true);
    setRegimentList(null);

    let sqlQuery = `SELECT app_product_info.*,main_branches_info.name AS branch_name,app_ledgers_info.name AS ledger_name FROM app_product_info JOIN main_branches_info ON app_product_info.main_branches_info_id = main_branches_info.id JOIN app_ledgers_info ON app_product_info.app_ledgers_info_id = app_ledgers_info.id WHERE`;
    const sqlParams: any = [];

    if (selectedQuery) {
      sqlQuery += ` ${selectedQuery}`;
    } else {
      sqlQuery += ` ${'app_product_info.' + cellId} IS NOT NULL`;
    }

    if (selectedDates && selectedDates.length === 2) {
      sqlQuery += ' AND created_at BETWEEN ? AND ?';
      sqlParams.push(...selectedDates);
    }

    await db.transaction((txn: any) => {
      txn.executeSql(
        sqlQuery,
        sqlParams,
        (e, res) => {
          setLoading(false);
          setRegimentList(res.rows.raw());
        },
        e => {
          setRegimentList(null);
          setLoading(false);
          // console.log(e);
        },
      );
    });
  };

  return (
    <OfficeContext.Provider
      value={{
        loading,
        officeDetails,
        getOfficeDetails,
        getOfficeNameByFieldName,
        branchDetails,
        // handleOfficeDetails,
        handleBranchesDetails,
        handleCraeteOffices,
        handleAddBranchForOffices,
        getAllOffices,
        officeList,
        deleteOffice,
        regimentDetailsList,
        getAllProductList,
      }}>
      {children}
    </OfficeContext.Provider>
  );
};
