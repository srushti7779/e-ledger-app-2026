import {createContext, useContext, useState} from 'react';
import {DatabaseContext} from './DatabaseContext';
import {useToast} from 'react-native-toast-notifications';
import {BranchContext} from './BranchContext';

export const LedgerContext = createContext('');

export const LedgerContextProvider = ({children}: {children: JSX.Element}) => {
  const [loading, setLoading] = useState(false);
  const {initialiseDatabase: db} = useContext(DatabaseContext);
  const {handleActivityManager, handleLedgerDetails} =
    useContext(BranchContext);
  const toast = useToast();
  const [allLedgerSpecificProducts, setAllProducts] = useState();
  const [allProductColumns, setAllProductsColumns] = useState();
  const [totalItems, setTotalItems] = useState();
  const [productDetails, setProductDetails] = useState<any>();

  const getAllProductFields = (productId: number) => {
    setLoading(true);
    setAllProductsColumns(null);
    db.transaction((txn: any) => {
      txn.executeSql(
        'SELECT * from app_catalogue_info WHERE app_product_info_id = ?',
        [productId],
        (tx, result) => {
          setLoading(false);
          setAllProductsColumns(result.rows.raw());
        },
        e => {
          setAllProductsColumns(null);
          setLoading(false);
          console.log('Error cannot fetch columns');
        },
      );
    });
  };

  const handleAddProduct = (values: any) => {
    return new Promise((resolve, reject) => {
      setLoading(true);
      const keys = Object.keys(values);
      const sqlQuery = `INSERT INTO app_product_info (${keys.join(
        ', ',
      )}) VALUES (${keys.map(() => '?').join(', ')})`;
      const sqlParams = Object.values(values);

      db.transaction((txn: any) => {
        txn.executeSql(
          sqlQuery,
          sqlParams,
          async (txn: any, res: any) => {
            const insertId = res.insertId;
            toast.show('Success', {type: 'success'});
            setLoading(false);
            await addCatalogueFields(insertId);
            resolve(insertId);
            handleLedgerDetails(values.app_ledgers_info_id);
            txn.executeSql(
              'SELECT name from main_branches_info WHERE id = ?',
              [values.main_branches_info_id],
              (e, result) => {
                txn.executeSql(
                  'SELECT name from app_ledgers_info WHERE id = ?',
                  [values.app_ledgers_info_id],
                  (er, results) => {
                    handleActivityManager({
                      userId: values.app_user_info_id,
                      heading: 'New Item Added',
                      module:
                        'Branch ' +
                        result.rows.raw()[0].name +
                        ' ' +
                        'Ledger ' +
                        results.rows.raw()[0].name,
                      description: `has added a new Item`,
                    });
                    console.log('Activity Added');
                  },
                  e => console.log('Error', e),
                );
              },
              e => console.log('Error', e),
            );
          },
          (error: any) => {
            console.log(error);
            toast.show('Unable to create the user', {type: 'warning'});
            setLoading(false);
            reject(error);
          },
        );
      });
    });
  };

  const addCatalogueFields = async (productId: number) => {
    console.log(productId);
    await db.transaction(txn => {
      txn.executeSql(
        `INSERT INTO app_catalogue_info (name, field_name, app_product_info_id) VALUES 
        ('Date of Procurement', 'created_at', ?),
        ('Quantity', 'total', ?),
        ('Cost Per Piece', 'cost_per_piece', ?),
        ('Total Cost', 'total_cost', ?)`,
        [productId, productId, productId, productId],
        (tx, res) => {
          console.log('Added');
        },
        err => {
          console.log('Error creating', err);
        },
      );
    });
  };

  const handleUpdateProduct = (values: any) => {
    return new Promise((resolve, reject) => {
      setLoading(true);
      const keys = Object.keys(values).filter(key => key !== 'id');
      const setClause = keys.map(key => `${key} = ?`).join(', ');
      const sqlQuery = `UPDATE app_product_info SET ${setClause} WHERE id = ?`;
      const sqlParams = [...keys.map(key => values[key]), values.id];

      db.transaction((txn: any) => {
        txn.executeSql(
          sqlQuery,
          sqlParams,
          (txn: any, res: any) => {
            toast.show('Success', {type: 'success'});
            setLoading(false);
            handleLedgerDetails(values.app_ledgers_info_id);
            resolve(values.id);
            txn.executeSql(
              'SELECT name from main_branches_info WHERE id = ?',
              [values.main_branches_info_id],
              (e, result) => {
                txn.executeSql(
                  'SELECT name from app_ledgers_info WHERE id = ?',
                  [values.app_ledgers_info_id],
                  (er, results) => {
                    handleActivityManager({
                      userId: values.app_user_info_id,
                      heading: 'Item Updated',
                      module:
                        'Branch ' +
                        result.rows.raw()[0].name +
                        ' ' +
                        'Ledger ' +
                        results.rows.raw()[0].name,
                      description: `has update an item => ${values.article}`,
                    });
                  },
                );
              },
            );
          },
          (error: any) => {
            console.log(error);
            toast.show('Unable to to update', {type: 'warning'});
            setLoading(false);
            reject(error);
          },
        );
      });
    });
  };

  const handleAllLedgerProducts = async (values: {
    ledgerId: any;
    branchId: any;
    offset: number;
    limit: number;
  }) => {
    try {
      setLoading(true);

      const totalItemsPromise = new Promise<number>((resolve, reject) => {
        db.transaction(tx => {
          tx.executeSql(
            'SELECT COUNT(*) as total FROM app_product_info WHERE app_ledgers_info_id = ? AND main_branches_info_id = ?;',
            [values.ledgerId, values.branchId],
            (tx, results) => {
              if (results.rows.length > 0) {
                resolve(results.rows.item(0).total);
              } else {
                resolve(0);
              }
            },
            (tx, error) => {
              reject(error);
            },
          );
        });
      });

      const productsPromise = new Promise<any[]>((resolve, reject) => {
        db.transaction(tx => {
          tx.executeSql(
            'SELECT id, article, image FROM app_product_info WHERE app_ledgers_info_id = ? AND main_branches_info_id = ? LIMIT ? OFFSET ?;',
            [values.ledgerId, values.branchId, values.limit, values.offset],
            (tx, results) => {
              if (results.rows.length > 0) {
                resolve(results.rows.raw());
              } else {
                resolve([]);
              }
            },
            (tx, error) => {
              reject(error);
            },
          );
        });
      });

      const [totalItems, products] = await Promise.all([
        totalItemsPromise,
        productsPromise,
      ]);

      setAllProducts(products);
      setTotalItems(totalItems);

      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };

  const handleProductById = (productId: number) => {
    try {
      setProductDetails(null);
      setLoading(true);
      db.transaction(tx => {
        tx.executeSql(
          `SELECT api.*, ali.name AS ledger_name FROM app_product_info api JOIN app_ledgers_info ali ON 
          api.app_ledgers_info_id = ali.id WHERE api.id = ?;`,
          [productId],
          (tx, results) => {
            setProductDetails(results.rows.raw()[0]);
            setLoading(false);
          },
        );
      });
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const updateProductById = (values: any) => {
    try {
      db.transaction(tx => {
        tx.executeSql(
          `UPDATE app_product_info SET qr_code = ? WHERE id = ?;`,
          [values.qrImage, values.id],
          (txn: any, res: any) => {
            toast.show('Success', {type: 'success'});
            setLoading(false);
          },
          (error: any) => {
            toast.show('Unable to update', {type: 'warning'});
            setLoading(false);
            console.log('QR Code failed');
          },
        );
      });
    } catch (error) {
      console.log(error);
    }
  };

  const deleteProduct = async (productId: number, callBack: any) => {
    await db.transaction((txn: any) => {
      txn.executeSql(
        'DELETE from app_product_info WHERE id = ?',
        [productId],
        () => {
          toast.show('Success', {type: 'success'});
          callBack();
        },
        () => {
          toast.show('Error', {type: 'warning'});
        },
      );
    });
  };

  const handleAddProductFromQR = (values: any) => {
    return new Promise((resolve, reject) => {
      setLoading(true);
      values.created_at = new Date(values.created_at).toISOString();
      db.transaction((txn: any) => {
        txn.executeSql(
          `INSERT INTO app_product_info (
            app_user_info_id,
            main_branches_info_id,
            app_ledgers_info_id,
            article,
            lp_number,
            fund,
            qr_code,
            image,created_at) VALUES (?,?,?,?,?,?,?,?,?)`,
          [
            values.app_user_info_id,
            values.main_branches_info_id,
            values.app_ledgers_info_id,
            values.article,
            values.lp_number,
            values.fund,
            values.qr_code,
            values.image,
            values.created_at,
          ],
          async (txn: any, res: any) => {
            const insertId = res.insertId;
            toast.show('Success', {type: 'success'});
            await addCatalogueFields(insertId);
            setLoading(false);
            resolve(insertId);
            txn.executeSql(
              'SELECT name from main_branches_info WHERE id = ?',
              [values.main_branches_info_id],
              (e, result) => {
                txn.executeSql(
                  'SELECT name from app_ledgers_info WHERE id = ?',
                  [values.app_ledgers_info_id],
                  (er, results) => {
                    handleActivityManager({
                      userId: values.app_user_info_id,
                      heading: 'Item Updated',
                      module:
                        'Branch ' +
                        result.rows.raw()[0].name +
                        ' ' +
                        'Ledger ' +
                        results.rows.raw()[0].name,
                      description: `has update an item => ${values.article}`,
                    });
                    console.log('Activity Added');
                  },
                  e => console.log('Error fetching ledger', e),
                );
              },
              e => console.log('Error fetching branch ', e),
            );
          },
          (error: any) => {
            console.log(error);
            toast.show('Unable to create the item', {type: 'warning'});
            setLoading(false);
            reject(error);
          },
        );
      });
    });
  };

  const updateProductCatalogue = async (values: any) => {
    setLoading(true);
    await db.transaction(txn => {
      txn.executeSql(
        `INSERT INTO app_catalogue_info (name,field_name,app_user_info_id,app_product_info_id) VALUES (?,?,?,?);`,
        [
          values.name,
          values.field_name,
          values.app_user_info_id,
          values.productId,
        ],
        () => {
          toast.show('Success', {type: 'success'});
          getAllProductFields(values.productId);
          txn.executeSql(
            `SELECT 
              main_branches_info.name AS branch_name,
              app_ledgers_info.name AS ledger_name,
              app_product_info.article
            FROM 
              app_product_info
            JOIN 
              main_branches_info ON app_product_info.main_branches_info_id = main_branches_info.id
            JOIN 
              app_ledgers_info ON app_product_info.app_ledgers_info_id = app_ledgers_info.id
            WHERE 
              app_product_info.id = ?;`,
            [values.productId],
            (er, results) => {
              const result = results.rows.item(0);
              handleActivityManager({
                userId: values.app_user_info_id,
                heading: 'Item Updated',
                module:
                  'Branch ' +
                  result.branch_name +
                  ' ' +
                  'Ledger ' +
                  result.ledger_name,
                description: `has update an item => ${values.article}`,
              });
            },
          );
          setLoading(false);
        },
        err => {
          setLoading(false);
          console.log('Error updating the field', err);
        },
      );
    });
  };

  return (
    <LedgerContext.Provider
      value={{
        handleAddProduct,
        allLedgerSpecificProducts,
        handleProductById,
        productDetails,
        handleAddProductFromQR,
        loading,
        updateProductById,
        handleUpdateProduct,
        updateProductCatalogue,
        getAllProductFields,
        allProductColumns,
        deleteProduct,
        handleAllLedgerProducts,
        totalItems,
      }}>
      {children}
    </LedgerContext.Provider>
  );
};
