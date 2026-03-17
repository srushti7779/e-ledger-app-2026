import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useState } from 'react';
import { useToast } from 'react-native-toast-notifications';
import { DatabaseContext } from './DatabaseContext';

export const BranchContext = createContext('');

export const BranchContextProvider = ({children}: {children: JSX.Element}) => {
  const toast = useToast();
  const {initialiseDatabase: db} = useContext(DatabaseContext);
  const [branchesList, setBranchesList] = useState();
  const [branchDetails, setBranchDetails] = useState();
  const [ledgerDetails, setLedgerDetails] = useState();
  const [dashboardData, setDashboarData] = useState<any>();
  const [productList, setProductList] = useState<any>();
  const [masterProductList, setMasterProductList] = useState<any>();
  const [activityList, setActivityList] = useState<any>();
  const [productDetails, setProductDetails] = useState<any>();
  const [loading, setLoading] = useState(false);
  const [importLoading, setImportLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [allColumns, setAllColumns] = useState<any>();
  const [searchProducts, setSearchProducts] = useState<any>();
  const [totalItems, setTotalItems] = useState<any>(0);

  const updateNameOfBranch = async (values: any, callBack: any) => {
    await db.transaction(txn => {
      txn.executeSql(
        'UPDATE main_branches_info SET name = ? WHERE id = ?',
        [values.name, values.id],
        () => {
          toast.show('Success', {type: 'success'});
          handleBranchesList();
          callBack();
        },
        () => {
          toast.show('Error', {type: 'warning'});
        },
      );
    });
  };

  const getBranchById = async (branchId: number) => {
    setLoading(true);
    setBranchDetails(null);
    await db.transaction(txn => {
      txn.executeSql(
        'SELECT * from main_branches_info WHERE id = ?',
        [branchId],
        (tx, res) => {
          setLoading(false);
          setBranchDetails(res.rows.raw()[0]);
        },
        () => {
          setLoading(false);
          setBranchDetails(null);
          toast.show('Error', {type: 'warning'});
        },
      );
    });
  };

  const updateNameOfLedger = async (values: any, callBack: any) => {
    await db.transaction(txn => {
      txn.executeSql(
        'UPDATE app_ledgers_info SET name = ? WHERE id = ?',
        [values.name, values.id],
        () => {
          toast.show('Success', {type: 'success'});
          handleBranchesList();
          callBack();
        },
        () => {
          toast.show('Error', {type: 'warning'});
        },
      );
    });
  };

  const getAllProductBySearch = async (
    searchTerm: string | null,
    selectedDates: string | null,
  ) => {
    if (!searchTerm && !selectedDates) {
      setSearchProducts(null);
      console.log('No search term or date provided');
      return;
    }
    setSearchLoading(true);
    await db.transaction((txn: any) => {
      let query = `
        SELECT 
          app_product_info.*,
          main_branches_info.name AS branch_name,
          main_branches_info.id AS branch_id,
          app_ledgers_info.name AS ledger_name
        FROM 
          app_product_info
        JOIN 
          main_branches_info ON app_product_info.main_branches_info_id = main_branches_info.id
        JOIN 
          app_ledgers_info ON app_product_info.app_ledgers_info_id = app_ledgers_info.id
      `;

      let params = [];

      if (searchTerm) {
        query += `
          WHERE 
            LOWER(app_product_info.fund) LIKE LOWER(?) OR 
            LOWER(app_product_info.article) LIKE LOWER(?)
        `;
        params.push(`%${searchTerm}%`, `%${searchTerm}%`);

        if (selectedDates && selectedDates.length === 2) {
          query += ' AND app_product_info.created_at BETWEEN ? AND ?;';
          params.push(...selectedDates);
        }
      } else {
        if (selectedDates && selectedDates.length === 2) {
          query += ' WHERE app_product_info.created_at BETWEEN ? AND ?;';
          params.push(...selectedDates);
        }
      }

      txn.executeSql(
        query,
        params,
        (tx: any, results: any) => {
          if (results.rows.length > 0) {
            setSearchProducts(results.rows.raw());
            setSearchLoading(false);
          } else if (results.rows.length === 0) {
            setSearchLoading(false);
            setSearchProducts(null);
          } else {
            setSearchLoading(false);
            console.log('No matching entry found');
          }
        },
        (error: any) => {
          setSearchProducts(null);
          setSearchLoading(false);
          console.log('Error searching for entry: ', error);
        },
      );
    });
  };

  const getLedgerById = async (branchId: number) => {
    setLoading(true);
    setLedgerDetails(null);
    await db.transaction(txn => {
      txn.executeSql(
        'SELECT * from app_ledgers_info WHERE id = ?',
        [branchId],
        (tx, res) => {
          setLoading(false);
          setLedgerDetails(res.rows.raw()[0]);
        },
        () => {
          setLoading(false);
          setLedgerDetails(null);
          toast.show('Error', {type: 'warning'});
        },
      );
    });
  };

  const handleAddField = async (values: any) => {
    await db.transaction(txn => {
      txn.executeSql(
        'INSERT INTO app_office_info (name,column_name,app_user_info_id) VALUES (?,?,?)',
        [values.name, values.column_name, values.userId],
        () => {
          txn.executeSql(
            `ALTER TABLE app_product_info ADD COLUMN ${values.name} VARCHAR(255) NULL DEFAULT NULL;`,
            [],
            () => {
              txn.executeSql(
                'SELECT name from main_branches_info WHERE id = ?',
                [values.branchId],
                (tx, results) => {
                  handleActivityManager({
                    userId: values.userId,
                    heading: 'New Office Created',
                    module: 'Branch ' + results.rows.raw()[0].name,
                    description: `has added a new Office => ${values.name}`,
                  });
                  getALlBranchColumns(values.branchId);
                },
              );
              console.log('Craeted a new col in app_product_info table');
            },
            err => {
              console.log('Error creating new col in app_product_info Table');
            },
          );
        },
        err => {
          console.log('Error Creating new field');
        },
      );
    });
  };

  const deleteBranch = async (branchId: number) => {
    await db.transaction(txn => {
      txn.executeSql(
        'DELETE FROM app_product_info WHERE main_branches_info_id = ?',
        [branchId],
        () => {},
        () => {},
      );
      txn.executeSql(
        'DELETE FROM app_ledgers_info WHERE main_branches_info_id = ?',
        [branchId],
        () => {},
        () => {},
      );
      txn.executeSql(
        'DELETE FROM app_column_info WHERE main_branches_info_id = ?',
        [branchId],
        () => {},
        () => {},
      );
      txn.executeSql(
        'DELETE FROM main_branches_info WHERE id = ?',
        [branchId],
        () => {
          handleBranchesList();
          toast.show('Branch and all its items deleted', {type: 'success'});
        },
        () => {
          toast.show('Error deleting branch', {type: 'error'});
        },
      );
    });
  };

  const deleteLedger = async (ledgerId: number) => {
    await db.transaction(txn => {
      txn.executeSql(
        'DELETE FROM app_product_info WHERE app_ledgers_info_id = ?',
        [ledgerId],
        () => {},
        () => {},
      );
      txn.executeSql(
        'DELETE FROM app_ledgers_info WHERE id = ?',
        [ledgerId],
        () => {
          handleBranchesList();
          toast.show('Ledger and all its items deleted', {type: 'success'});
        },
        () => {
          toast.show('Error deleting ledger', {type: 'error'});
        },
      );
    });
  };

  const insertBranchColumns = async (branchId: number) => {
    await db.transaction(txn => {
      txn.executeSql(
        `INSERT INTO app_column_info (field_name,name,main_branches_info_id,is_office) VALUES 
        ('article','Article',?,false),
        ('lp_number','LP No.',?,false),
        ('auto_cell','Auto Cell',?,true),
        ('mi_room','MI Room',?,true),
        ('school','School',?,true),
        ('trg_cell','Trg Cell',?,true),
        ('wm_rdm','WM/RDM',?,true),
        ('msl_sec','Msl Mess',?,true),
        ('int_sec','Int Sec',?,true),
        ('cmpt_cell','Cmpt Cell',?,true),
        ('jco_mess','JCO Mess',?,true),
        ('sig_sec','Sig Sec',?,true),
        ('rp','RP',?,true),
        ('man_dir','Mandir',?,true),
        ('duty_clk','Duty Clk',?,true),
        ('csd_non_csd','CSD/Non CSD',?,true),
        ('wm_shop','W/M Shop',?,true),
        ('co_fleet','Co Fleet',?,true),
        ('drs_shop','DRS Shop',?,true),
        ('a_u','A/U',?,false),
        ('cost_per_piece','Cost Per Piece',?,false),
        ('total','Total',?,false),
        ('un_servicable','UNSV',?,false),
        ('servicable','Servicable',?,false),
        ('remark','Remark',?,false),
        ('fund','Fund',?,false),
        ('qr_code','QR Code',?,false);`,
        Array(27).fill(branchId),
        () => {
          console.log(
            'Inserted All Common Columns Info Table created successfully',
          );
        },
        (error: any) => {
          console.log('Error creating table: ', error);
        },
      );
    });
  };

  const getALlBranchColumns = async (branchId: number) => {
    setLoading(true);
    setAllColumns([]);
    await db.transaction(txn => {
      txn.executeSql(
        'SELECT * from app_column_info WHERE main_branches_info_id = ? AND app_user_info_id IS NOT NULL',
        [branchId],
        (tx, result) => {
          setAllColumns(result.rows.raw());
          setLoading(false);
        },
        erorr => {
          setLoading(false);
          console.log('Cannot retirev columns');
        },
      );
    });
  };

  const getALlBranchColumnsForProducts = async (branchId: number) => {
    setLoading(true);
    setAllColumns([]);
    await db.transaction(txn => {
      txn.executeSql(
        'SELECT * from app_column_info WHERE main_branches_info_id = ?;',
        [branchId],
        (tx, result) => {
          setAllColumns(result.rows.raw());
          setLoading(false);
        },
        erorr => {
          setLoading(false);
          console.log('Cannot retirev columns');
        },
      );
    });
  };

  const handleLedgerDetails = async (ledgerId: number) => {
    try {
      setLoading(true);
      setLedgerDetails(null);
      await db.transaction(tx => {
        tx.executeSql(
          `SELECT l.id as ledger_id, l.name as ledger_name, l.description as ledger_description,
          b.id as branch_id, b.name as branch_name, b.description as branch_description 
            FROM app_ledgers_info l
            LEFT JOIN main_branches_info b ON l.main_branches_info_id = b.id
            WHERE l.id = ?;`,
          [ledgerId],
          (tx, results) => {
            if (results.rows.length > 0) {
              const branchDetails: any = {
                id: results.rows.item(0).branch_id,
                name: results.rows.item(0).branch_name,
                description: results.rows.item(0).branch_description,
                ledgers: [],
              };

              results.rows.raw().forEach((row: any) => {
                if (row.ledger_id) {
                  branchDetails.ledgers.push({
                    id: row.ledger_id,
                    name: row.ledger_name,
                    description: row.ledger_description,
                  });
                }
              });

              setLedgerDetails(branchDetails);
              setLoading(false);
            } else {
              setLedgerDetails(null);
              setLoading(false);
            }
          },
          (tx, error) => {
            setLoading(false);
          },
        );
      });
    } catch (error) {
      setLoading(false);
      console.log('Error in handleBranchesDetails:', error);
    }
  };

  const handleBranchesDetails = async (branchId: number) => {
    try {
      setLoading(true);
      setBranchDetails(null);
      await db.transaction(tx => {
        tx.executeSql(
          `SELECT 
            b.id AS branch_id, 
              b.name AS branch_name, 
              b.description AS branch_description,
              l.id AS ledger_id, 
              l.name AS ledger_name, 
              l.description AS ledger_description,
              COUNT(p.id) AS product_count 
            FROM 
              main_branches_info b
            LEFT JOIN 
              app_ledgers_info l 
            ON 
              b.id = l.main_branches_info_id 
            LEFT JOIN 
              app_product_info p 
            ON 
              l.id = p.app_ledgers_info_id 
            WHERE 
              b.id = ? 
            GROUP BY 
              b.id, l.id;
`,
          [branchId],
          (tx, results) => {
            if (results.rows.length > 0) {
              const branchDetails: any = {
                id: results.rows.item(0).branch_id,
                name: results.rows.item(0).branch_name,
                description: results.rows.item(0).branch_description,
                ledgers: [],
              };

              results.rows.raw().forEach((row: any) => {
                if (row.ledger_id) {
                  branchDetails.ledgers.push({
                    id: row.ledger_id,
                    name: row.ledger_name,
                    description: row.ledger_description,
                    product_count: row.product_count,
                  });
                }
              });

              setBranchDetails(branchDetails);
              setLoading(false);
            } else {
              setBranchDetails(null); // or handle no results scenario
              setLoading(false);
            }
          },
          (tx, error) => {
            setLoading(false);
          },
        );
      });
    } catch (error) {
      setLoading(false);
      console.log('Error in handleBranchesDetails:', error);
    }
  };

  const getProductListWithOffice = async (
    branchId: number,
    cellKey: number,
    selectedDates: any,
    selectedQuery: string,
  ) => {
    setLoading(true);
    setProductList([]);
    let sqlQuery = `SELECT * FROM app_product_info WHERE main_branches_info_id = ? `;
    const sqlParams = [branchId];

    if (selectedQuery) {
      sqlQuery += ` ${selectedQuery}`;
    } else {
      sqlQuery += `AND ${cellKey} <> ""`;
    }
    if (selectedDates && selectedDates.length === 2) {
      sqlQuery += ' AND created_at BETWEEN ? AND ?';
      sqlParams.push(...selectedDates);
    }

    await db.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        sqlParams,
        (tx, results) => {
          setProductList(results.rows.raw());
          setLoading(false);
        },
        error => {
          console.log(error);
          console.log('Cannot fecth products');
          setLoading(false);
        },
      );
    });
  };

  const getProductList = async (
    branchId: number,
    ledgerId: number,
    selectedDates: any,
    customQuery: any,
    limit: number,
    offset: number,
  ) => {
    setLoading(true);
    setProductList([]);
    setTotalItems(0); // Assuming you have a state to hold the total count

    let sqlQuery =
      'SELECT * FROM app_product_info WHERE main_branches_info_id = ? AND app_ledgers_info_id = ?';
    let countQuery =
      'SELECT COUNT(*) as totalItems FROM app_product_info WHERE main_branches_info_id = ? AND app_ledgers_info_id = ?';
    const sqlParams = [branchId, ledgerId];
    const countParams = [branchId, ledgerId];

    if (selectedDates && selectedDates.length === 2) {
      sqlQuery += ' AND created_at BETWEEN ? AND ?';
      countQuery += ' AND created_at BETWEEN ? AND ?';
      sqlParams.push(...selectedDates);
      countParams.push(...selectedDates);
    }

    if (customQuery) {
      sqlQuery += customQuery;
      countQuery += customQuery;
    }

    sqlQuery += ' LIMIT ? OFFSET ?;';
    sqlParams.push(limit);
    sqlParams.push(offset);

    await db.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        sqlParams,
        (tx, results) => {
          setProductList(results.rows.raw());
        },
        error => {
          console.log('Cannot fetch products', error);
        },
      );

      // Second query to get the total count
      tx.executeSql(
        countQuery,
        countParams,
        (tx, results) => {
          if (results.rows.length > 0) {
            setTotalItems(results.rows.item(0).totalItems);
          }
          setLoading(false);
        },
        error => {
          console.log('Cannot fetch total count', error);
          setLoading(false);
        },
      );
    });
  };

  const getOrCreateBranchId = async (branchName, userId) => {
    return new Promise((resolve, reject) => {
      db.transaction(tx => {
        tx.executeSql(
          'SELECT id FROM main_branches_info WHERE name = ?;',
          [branchName],
          (_, {rows}) => {
            if (rows.raw().length > 0) {
              resolve(rows.raw()[0].id);
            } else {
              tx.executeSql(
                'INSERT INTO main_branches_info (name,app_user_info_id) VALUES (?,?);',
                [branchName, userId],
                (_, result) => {
                  resolve(result.insertId);
                },
                e => reject(e),
              );
            }
          },
          e => reject(e),
        );
      });
    });
  };

  const getOrCreateLedgerId = async (
    ledgerName: string,
    branchId: number,
    userId: number,
  ) => {
    return new Promise((resolve, reject) => {
      db.transaction(tx => {
        tx.executeSql(
          'SELECT id FROM app_ledgers_info WHERE name = ? AND main_branches_info_id = ?;',
          [ledgerName, branchId],
          (_, {rows}) => {
            if (rows.raw().length > 0) {
              resolve(rows.raw()[0].id);
            } else {
              tx.executeSql(
                'INSERT INTO app_ledgers_info (name,main_branches_info_id,app_user_info_id) VALUES (?,?,?);',
                [ledgerName, branchId, userId],
                (_, result) => {
                  resolve(result.insertId);
                },
                error => reject(error),
              );
            }
          },
          error => reject(error),
        );
      });
    });
  };

  const insertDataToDB = async (data: any, callBack: any) => {
    const parseDate = (dateStr: any) => {
      if (typeof dateStr === 'number') {
        const excelDate = new Date(0, 0, dateStr - 1);
        return excelDate.toISOString();
      }

      if (typeof dateStr === 'string') {
        const delimiter = dateStr.includes('-')
          ? '-'
          : dateStr.includes('/')
          ? '/'
          : null;

        if (delimiter) {
          const [day, month, year] = dateStr.split(delimiter);
          if (day && month && year) {
            const date = new Date(`${year}-${month}-${day}`);
            if (!isNaN(date.getTime())) {
              return date.toISOString();
            }
          }
        }
      }

      return new Date().toISOString();
    };

    try {
      setImportLoading(true);
      const storedToken: any = await AsyncStorage.getItem('token');
      const token = JSON.parse(storedToken);

      for (const product of data) {
        try {
          const branchId = await getOrCreateBranchId(product.Branch, token.id);
          const ledgerId = await getOrCreateLedgerId(
            product.Ledger,
            branchId as number,
            token.id as number,
          );
          const totalValue = [
            product['Auto Cell'],
            product['MI Room'],
            product['TRG Cell'],
            product['W/M RDM'],
            product['MSL Mess'],
            product['Int Sec'],
            product['Cmpt Cell'],
            product['JCO Mess'],
            product['Sig Sec'],
            product['School'],
            product['RP'],
            product['Mandir'],
            product['Duty CLK'],
            product['CSD/Non CSD'],
            product['W/M Shop'],
            product['CO Fleet'],
            product['DRS Shop'],
          ];

          const totalSum = totalValue.reduce(
            (sum, value) => sum + (value || 0),
            0,
          );

          await new Promise<void>((resolve, reject) => {
            db.transaction(tx => {
              tx.executeSql(
                `INSERT INTO app_product_info (
                  app_user_info_id,
                  main_branches_info_id,
                  app_ledgers_info_id,
                  article,
                  lp_number,
                  auto_cell,
                  fund,
                  mi_room,
                  trg_cell,
                  wm_rdm,
                  msl_sec,
                  int_sec,
                  cmpt_cell,
                  jco_mess,
                  sig_sec,
                  school,
                  rp,
                  man_dir,
                  duty_clk,
                  csd_non_csd,
                  wm_shop,
                  co_fleet,
                  drs_shop,
                  a_u,
                  total,
                  un_servicable,
                  servicable,
                  remark,
                  cost_per_piece,
                  current_price,
                  created_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,?);`,
                [
                  token.id,
                  branchId,
                  ledgerId,
                  product.Article,
                  product['LP No.'] || null,
                  product['Auto Cell'] || null,
                  product.Fund || null,
                  product['MI Room'] || null,
                  product['TRG Cell'] || null,
                  product['W/M RDM'] || null,
                  product['MSL Mess'] || null,
                  product['Int Sec'] || null,
                  product['Cmpt Cell'] || null,
                  product['JCO Mess'] || null,
                  product['Sig Sec'] || null,
                  product['School'] || null,
                  product['RP'] || null,
                  product['Mandir'] || null,
                  product['Duty CLK'] || null,
                  product['CSD/Non CSD'] || null,
                  product['W/M Shop'] || null,
                  product['CO Fleet'] || null,
                  product['DRS Shop'] || null,
                  product['A/U'] || null,
                  product['Total'] || totalSum || null,
                  product['UNSV'] || null,
                  product['Servicable'] || null,
                  product['Remark'] || null,
                  product['Procurement Price'] || null,
                  product['Current Price'] || null,
                  parseDate(product['Procurement Date'] || null),
                ],
                async (_, {insertId}) => {
                  await tx.executeSql(
                    'SELECT * from app_product_info WHERE id = ?',
                    [insertId],
                    async (_, {rows}) => {
                      const data = rows.raw()[0];
                      await callBack(data);
                      resolve();
                    },
                    e => {
                      console.log('Error selecting product info: ', e);
                      reject(e);
                    },
                  );
                },
                error => {
                  console.log('Error inserting product info: ', error);
                  reject(error);
                },
              );
            }, reject);
          }).catch(error => {
            console.log('Transaction error: ', error);
          });
        } catch (error) {
          console.log('Error processing product: ', product, error);
        }
      }

      handleActivityManager({
        userId: token.id,
        heading: 'New Data Imported',
        module: 'Data Import',
        description: `has import data from Excel`,
      });
      setImportLoading(false);
    } catch (error) {
      console.log('Error in insertDataToDB: ', error);
      setImportLoading(false);
    }
  };

  const fetchMasterProductList = (
    selectedQuery: string,
    limit: number,
    offset: number,
  ) => {
    setMasterProductList([]);
    setTotalItems(0);
    setLoading(true);

    const deleteOrphanProducts = (cb: () => void) => {
      db.transaction(tx => {
        tx.executeSql(
          'DELETE FROM app_product_info WHERE main_branches_info_id NOT IN (SELECT id FROM main_branches_info)',
          [],
          () => cb(),
          () => cb(),
        );
      });
    };

    deleteOrphanProducts(() => {
    let query = `SELECT 
        api.*, 
        mbi.name AS main_branch_name, 
        ali.name AS app_ledger_name
      FROM 
        app_product_info api
      LEFT JOIN 
        main_branches_info mbi ON api.main_branches_info_id = mbi.id
      LEFT JOIN 
        app_ledgers_info ali ON api.app_ledgers_info_id = ali.id
      WHERE mbi.id IS NOT NULL`;

    let countQuery = `SELECT COUNT(*) as totalItems FROM app_product_info api 
      LEFT JOIN main_branches_info mbi ON api.main_branches_info_id = mbi.id 
      LEFT JOIN app_ledgers_info ali ON api.app_ledgers_info_id = ali.id 
      WHERE mbi.id IS NOT NULL`;

    if (selectedQuery) {
      const extra = selectedQuery.replace(/^\s*WHERE\s*/i, '').trim();
      query += extra ? ` AND (${extra})` : '';
      countQuery += extra ? ` AND (${extra})` : '';
    }
    query += ' LIMIT ? OFFSET ?;';
    countQuery += ';';

    db.transaction(tx => {
      tx.executeSql(
        query,
        [limit, offset],
        (tx, res) => {
          setMasterProductList(res.rows.raw());
        },
        error => {
          console.log('Error fetching products:', error);
        },
      );

      tx.executeSql(
        countQuery,
        [],
        (tx, result) => {
          setTotalItems(result.rows.item(0).totalItems);
          setLoading(false);
        },
        error => {
          console.log('Error fetching total items:', error);
          setLoading(false);
        },
      );
    });
    });
  };

  const handleBranchesList = async () => {
    try {
      setLoading(true);
      setBranchesList(null);
      await db.transaction(tx => {
        tx.executeSql(
          `SELECT 
              mbi.id, 
              mbi.name, 
              mbi.description, 
              COUNT(ali.id) AS ledger_count 
            FROM 
              main_branches_info mbi
            LEFT JOIN 
              app_ledgers_info ali 
            ON 
              mbi.id = ali.main_branches_info_id 
            GROUP BY 
              mbi.id, mbi.name, mbi.description;`,
          [],
          (tx, results) => {
            setBranchesList(results.rows.raw());
          },
        );
      });
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };

  const handleCraeteLedgers = async (values: any, callBack: any) => {
    try {
      await db.transaction(txn => {
        const placeholders = values.map(() => '(?,?,?)').join(',');
        const query = `INSERT INTO app_ledgers_info (name,main_branches_info_id,app_user_info_id) VALUES ${placeholders};`;
        const flattenedValues = values.reduce(
          (acc, val) =>
            acc.concat(
              val.name,
              val.main_branches_info_id,
              val.app_user_info_id,
            ),
          [],
        );
        txn.executeSql(
          query,
          flattenedValues,
          (tx, res) => {
            toast.show('Success', {type: 'success'});
            callBack();
            txn.executeSql(
              'SELECT name from main_branches_info WHERE id = ?',
              [values[0].main_branches_info_id],
              (tx, results) => {
                handleActivityManager({
                  userId: values[0].app_user_info_id,
                  heading: 'New Ledger Created',
                  module: 'Branch ' + results.rows.raw()[0].name,
                  description: `has added ${
                    values.length
                  } new Ledger(s) => ${values
                    .map(item => item.name)
                    .join(',')}`,
                });
              },
            );
          },
          (error: any) => {
            toast.show('Unable to create the LEDGER', {type: 'warning'});
          },
        );
      });
    } catch (error) {
      throw new Error('Unable to create');
    }
  };

  const getProductById = (values: any) => {
    setProductDetails(null);
    setLoading(true);
    db.transaction((txn: any) => {
      txn.executeSql(
        'SELECT * from app_product_info WHERE id = ? AND main_branches_info_id = ? AND app_ledgers_info_id = ?',
        [values.id, values.branchId, values.ledgerId],
        (tx, results) => {
          setLoading(false);
          setProductDetails(results.rows.raw()[0]);
        },
        e => {
          setLoading(false);
          console.log('Error getting product');
        },
      );
    });
  };

  const handleAddBranch = async (values: any, callBack: any) => {
    try {
      db.transaction((txn: any) => {
        txn.executeSql(
          'INSERT INTO main_branches_info (name,app_user_info_id) VALUES (?,?)',
          [values.name, values.app_user_info_id],
          async (txn: any, res: any) => {
            const insertedId = res.insertId;
            const arr = [];
            if (values.ledgers.length) {
              for (const ledger of values.ledgers) {
                const valueObject = {
                  name: ledger.name,
                  main_branches_info_id: insertedId,
                  app_user_info_id: values.app_user_info_id,
                };
                arr.push(valueObject);
              }
              await handleCraeteLedgers(arr, () => {});
            }
            await insertBranchColumns(insertedId);
            handleActivityManager({
              userId: values.app_user_info_id,
              heading: 'New Branch Created',
              module: 'Branches',
              description: `has added a new Branch => ${values.name}`,
            });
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

  const handleActivityTable = async (values: any) => {
    setLoading(true);

    let sqlQuery = `SELECT a.*, u.user_name FROM app_activity_info a JOIN app_user_info u ON a.app_user_info_id = u.id`;
    const sqlParams: any = [];

    if (values.selectedDates && values.selectedDates.length === 2) {
      sqlQuery += ' AND a.created_at BETWEEN ? AND ?';
      sqlParams.push(...values.selectedDates);
    }

    console.log(sqlParams, sqlQuery);
    await db.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        sqlParams,
        (tx, results) => {
          setActivityList(results.rows.raw());
          setLoading(false);
        },
        e => {
          setLoading(false);
          console.log('Error fetching details', error);
        },
      );
    });
  };

  const handleDashboardData = async () => {
    setLoading(true);
    try {
      await db.transaction(tx => {
        tx.executeSql(
          'SELECT count(*) from main_branches_info;',
          [],
          (tx, results) => {
            setDashboarData((oldState: any) => ({
              ...oldState,
              branchList: results.rows.raw()[0],
            }));
          },
        );
      });
      await db.transaction(tx => {
        tx.executeSql(
          'SELECT count(*) from app_user_info;',
          [],
          (tx, results) => {
            setDashboarData((oldState: any) => ({
              ...oldState,
              userList: results.rows.raw()[0],
            }));
          },
        );
      });
      await db.transaction(tx => {
        const query =
          "SELECT count(*) as count FROM app_product_info WHERE qr_code IS NOT NULL AND qr_code <> '';";
        tx.executeSql(
          query,
          [],
          (tx, results) => {
            setDashboarData((oldState: any) => ({
              ...oldState,
              qrCodes: results.rows.raw()[0],
            }));
          },
          e => console.log(e),
        );
      });
      await db.transaction(tx => {
        tx.executeSql(
          'SELECT count(*) from app_product_info;',
          [],
          (tx, results) => {
            setDashboarData((oldState: any) => ({
              ...oldState,
              products: results.rows.raw()[0],
            }));
          },
        );
      });

      await db.transaction(tx => {
        tx.executeSql(
          `SELECT a.*, u.user_name
          FROM app_activity_info a
          JOIN app_user_info u ON a.app_user_info_id = u.id
          ORDER BY a.id DESC
          LIMIT 1;
          `,
          [],
          (tx, results) => {
            setDashboarData((oldState: any) => ({
              ...oldState,
              lastActivity: results.rows.raw()[0],
            }));
          },
        );
      });
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  const handleActivityManager = async (values: any) => {
    await db.transaction(tx => {
      tx.executeSql(
        'INSERT INTO app_activity_info (app_user_info_id,heading,module,description) VALUES (?,?,?,?);',
        [values.userId, values.heading, values.module, values.description],
        () => {
          console.log('Added Activity');
        },
        error => {
          console.log('Error creating activity log');
        },
      );
    });
  };

  return (
    <BranchContext.Provider
      value={{
        branchesList,
        handleBranchesList,
        handleAddBranch,
        loading,
        branchDetails,
        handleBranchesDetails,
        handleCraeteLedgers,
        totalItems,
        ledgerDetails,
        handleLedgerDetails,
        handleDashboardData,
        dashboardData,
        getALlBranchColumns,
        allColumns,
        handleAddField,
        getProductList,
        productList,
        getProductListWithOffice,
        getALlBranchColumnsForProducts,
        getProductById,
        productDetails,
        handleActivityManager,
        handleActivityTable,
        activityList,
        fetchMasterProductList,
        masterProductList,
        deleteBranch,
        updateNameOfBranch,
        getBranchById,
        deleteLedger,
        getLedgerById,
        updateNameOfLedger,
        getAllProductBySearch,
        searchProducts,
        searchLoading,
        insertDataToDB,
        importLoading,
      }}>
      {children}
    </BranchContext.Provider>
  );
};
