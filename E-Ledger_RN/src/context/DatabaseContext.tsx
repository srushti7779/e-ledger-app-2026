import React, {createContext, useState} from 'react';
import SQLite from 'react-native-sqlite-storage';
import RNFS from 'react-native-fs';
import {Alert} from 'react-native';
import DocumentPicker from 'react-native-document-picker';
import moment from 'moment';
import XLSX from 'xlsx';
import {handleActivityManager} from '../Constants/Constants';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const convertToISO8601 = (dateStr: string) => {
  return moment(dateStr, 'ddd MMM DD YYYY HH:mm:ss [GMT]ZZ').format(
    'YYYY-MM-DDTHH:mm:ss.SSS[Z]',
  );
};

export const initialiseDatabase = SQLite.openDatabase(
  {
    name: 'E-leadger',
    location: 'default',
  },
  () => {
    console.log('Database opened');
  },
  (error: any) => {
    console.log('Error opening database: ', error);
  },
);
export const DatabaseContext = createContext('');

export const DatabaseContextProvider = ({
  children,
}: {
  children: JSX.Element;
}) => {
  const [allColumnsList, setAllColumnList] = useState<any>();
  const [loading, setIsloading] = useState(false);
  const [exportLoading, setExportLoading] = useState(false);
  const getAllCommonColumn = async () => {
    try {
      initialiseDatabase.transaction(tx => {
        tx.executeSql(
          'SELECT * from common_column_info;',
          [],
          (tx, results) => {
            setAllColumnList(results.rows.raw());
          },
        );
      });
    } catch (error) {
      throw new Error('Cannot fecth data');
    }
  };

  const initiateALLTables = async () => {
    await initialiseDatabase.transaction((txn: any) => {
      txn.executeSql(
        `CREATE TABLE IF NOT EXISTS user_subscription_info(
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          uniqueId VARCHAR(255) NOT NULL,
          model VARCHAR(255) NOT NULL,
          start_date TIMESTAMP NULL DEFAULT  NULL,
          end_date TIMESTAMP NULL DEFAULT NULL,
          created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP);
        `,
        [],
        () => {
          console.log('User Subscription table created successfully');
        },
        (error: any) => {
          console.log('Error creating User Subscription table: ', error);
        },
      );
    });

    await initialiseDatabase.transaction((tx: any) => {
      tx.executeSql(
        `CREATE TABLE IF NOT EXISTS user_type_info (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title VARCHAR(255) NOT NULL,
        type VARCHAR(255) NOT NULL,
        description VARCHAR(255) DEFAULT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
        `,
        [],
        () => {
          console.log('User Type info Table created successfully');
        },
        (error: any) => {
          console.log('Error creating table: ', error);
        },
      );
    });

    await initialiseDatabase.transaction((txn: any) => {
      txn.executeSql(
        `CREATE TABLE IF NOT EXISTS app_user_info (
          id INTEGER PRIMARY KEY AUTOINCREMENT, 
          name VARCHAR(255) NOT NULL,
          user_name VARCHAR(255) NOT NULL,
          user_type INTEGER NOT NULL,
          user_permission TEXT NOT NULL,
          password VARCHAR(255) NOT NULL,
          created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_type) REFERENCES user_type_info(id)
          );
        `,
        [],
        () => {
          console.log('App User Info Table created successfully');
        },
        (error: any) => {
          console.log('Error creating table: ', error);
        },
      );
    });

    await initialiseDatabase.transaction((txn: any) => {
      txn.executeSql(
        `CREATE TABLE IF NOT EXISTS main_branches_info(
          id INTEGER PRIMARY KEY AUTOINCREMENT, 
          name VARCHAR(255) NOT NULL,
	        description VARCHAR(255) NULL DEFAULT NULL,
	        app_user_info_id INTEGER NOT NULL,
          created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (app_user_info_id) REFERENCES app_user_info(id)
      );
        `,
        [],
        () => {
          console.log('Main Branches Info Table created successfully');
        },
        (error: any) => {
          console.log('Error creating table: ', error);
        },
      );
    });

    await initialiseDatabase.transaction((txn: any) => {
      txn.executeSql(
        `CREATE TABLE IF NOT EXISTS app_ledgers_info(
          id INTEGER PRIMARY KEY AUTOINCREMENT, 
          name VARCHAR(255) NOT NULL,
	        description VARCHAR(255) NULL DEFAULT NULL,
	        app_user_info_id INTEGER NOT NULL,
	        main_branches_info_id INTEGER NOT NULL,
          created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (app_user_info_id) REFERENCES app_user_info(id),
          FOREIGN KEY (main_branches_info_id) REFERENCES main_branches_info(id) ON DELETE CASCADE
      );
        `,
        [],
        () => {
          console.log('App Ledgers Info Table created successfully');
        },
        (error: any) => {
          console.log('Error creating table: ', error);
        },
      );
    });

    await initialiseDatabase.transaction((txn: any) => {
      txn.executeSql(
        `CREATE TABLE IF NOT EXISTS app_office_info(
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name VARCHAR(255) NOT NULL,
          column_name VARCHAR(255) NOT NULL,
          app_user_info_id INTEGER NULL DEFAULT NULL,
          created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (app_user_info_id) REFERENCES app_user_info(id)
      );
        `,
        [],
        () => {
          console.log('All Common Columns Info Table created successfully');
        },
        (error: any) => {
          console.log('Error creating table: ', error);
        },
      );
    });

    await initialiseDatabase.transaction((txn: any) => {
      txn.executeSql(
        `CREATE TABLE IF NOT EXISTS app_column_info(
          id INTEGER PRIMARY KEY AUTOINCREMENT, 
          name VARCHAR(255) NOT NULL,
          is_office BOOLEAN DEFAULT FALSE,
	        field_name VARCHAR(255) NOT NULL,
	        app_user_info_id INTEGER NULL DEFAULT NULL,
	        main_branches_info_id INTEGER NOT NULL,
          created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (app_user_info_id) REFERENCES app_user_info(id),
          FOREIGN KEY (main_branches_info_id) REFERENCES main_branches_info(id) ON DELETE CASCADE
      );`,
        [],
        () => {
          console.log('App Ledgers Info Table created successfully');
        },
        (error: any) => {
          console.log('Error creating table: ', error);
        },
      );
    });

    await initialiseDatabase.transaction((txn: any) => {
      txn.executeSql(
        `CREATE TABLE IF NOT EXISTS app_catalogue_info(
          id INTEGER PRIMARY KEY AUTOINCREMENT, 
          name VARCHAR(255) NOT NULL,
	        field_name VARCHAR(255) NOT NULL,
	        app_user_info_id INTEGER NULL DEFAULT NULL,
	        app_product_info_id INTEGER NOT NULL,
          created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (app_user_info_id) REFERENCES app_user_info(id),
          FOREIGN KEY (app_product_info_id) REFERENCES app_product_info(id) ON DELETE CASCADE
      );
        `,
        [],
        () => {
          console.log('App Catalogue Table created successfully');
        },
        (error: any) => {
          console.log('Error creating table: ', error);
        },
      );
    });

    await initialiseDatabase.transaction((txn: any) => {
      txn.executeSql(
        `CREATE TABLE IF NOT EXISTS app_activity_info(
          id INTEGER PRIMARY KEY AUTOINCREMENT, 
	        app_user_info_id INTEGER NOT NULL,
          heading VARCHAR(255) NULL DEFAULT NULL,
          module VARCHAR(255) NULL DEFAULT NULL,
          description VARCHAR(255) NULL DEFAULT NULL,
          created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (app_user_info_id) REFERENCES app_user_info(id)
      );
        `,
        [],
        () => {
          console.log('App Activity Log Table created successfully');
        },
        (error: any) => {
          console.log('Error creating table: ', error);
        },
      );
    });

    await initialiseDatabase.transaction((txn: any) => {
      txn.executeSql(
        `CREATE TABLE IF NOT EXISTS app_product_info(
          id INTEGER PRIMARY KEY AUTOINCREMENT, 
          app_user_info_id INTEGER NOT NULL,
	        main_branches_info_id INTEGER NOT NULL,
          app_ledgers_info_id INTEGER NOT NULL,
          article VARCHAR(255) NULL DEFAULT NULL,
          lp_number VARCHAR(255) NULL DEFAULT NULL,
          auto_cell VARCHAR(255) NULL DEFAULT NULL,
          fund VARCHAR(255) NULL DEFAULT NULL,
          mi_room VARCHAR(255) NULL DEFAULT NULL,
          trg_cell VARCHAR(255) NULL DEFAULT NULL,
          wm_rdm VARCHAR(255) NULL DEFAULT NULL,
          msl_sec VARCHAR(255) NULL DEFAULT NULL,
          int_sec VARCHAR(255) NULL DEFAULT NULL,
          cmpt_cell VARCHAR(255) NULL DEFAULT NULL,
          jco_mess VARCHAR(255) NULL DEFAULT NULL,
          sig_sec VARCHAR(255) NULL DEFAULT NULL,
          school VARCHAR(255) NULL DEFAULT NULL,
          rp VARCHAR(255) NULL DEFAULT NULL,
          man_dir VARCHAR(255) NULL DEFAULT NULL,
          duty_clk VARCHAR(255) NULL DEFAULT NULL,
          csd_non_csd VARCHAR(255) NULL DEFAULT NULL,
          wm_shop VARCHAR(255) NULL DEFAULT NULL,
          co_fleet VARCHAR(255) NULL DEFAULT NULL,
          drs_shop VARCHAR(255) NULL DEFAULT NULL,
          a_u VARCHAR(255) NULL DEFAULT NULL,
          total VARCHAR(255) NULL DEFAULT NULL,
          un_servicable VARCHAR(255) NULL DEFAULT NULL,
          servicable VARCHAR(255) NULL DEFAULT NULL,
          remark VARCHAR(255) NULL DEFAULT NULL,
          cost_per_piece VARCHAR(255) NULL DEFAULT NULL,
          current_price VARCHAR(255) NULL DEFAULT NULL,
          qr_code VARCHAR(255) NULL DEFAULT NULL,
          image VARCHAR(255) NULL DEFAULT NULL,
          created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (app_user_info_id) REFERENCES app_user_info(id),
          FOREIGN KEY (main_branches_info_id) REFERENCES main_branches_info(id) ON DELETE CASCADE,
          FOREIGN KEY (app_ledgers_info_id) REFERENCES app_ledgers_info(id) ON DELETE CASCADE
      );
        `,
        [],
        () => {
          console.log('App Product Info Table created successfully');
        },
        (error: any) => {
          console.log('Error creating table: ', error);
        },
      );
    });

    await initialiseDatabase.transaction((txn: any) => {
      txn.executeSql(
        `SELECT id , created_at from app_product_info WHERE created_at BETWEEN ? AND ? `,
        [
          moment('01/01/1900', 'DD/MM/YYYY').toLocaleString(),
          moment('01/01/2100', 'DD/MM/YYYY').toLocaleString(),
        ],
        (e, res) => {
          if (res.rows.raw().length > 0) {
            for (const data of res.rows.raw()) {
              txn.executeSql(
                'UPDATE app_product_info SET created_at = ? WHERE id = ?',
                [moment(data.craeted_at).toISOString(), data.id],
                () => {
                  console.log(`Updated date format with ${data.id}`);
                },
                () => {
                  console.log('Error in updateing');
                },
              );
            }
          }
        },
        (error: any) => {
          console.log('Error creating table: ', error);
        },
      );
    });
  };

  const insertCommonColumns = async () => {
    try {
      await initialiseDatabase.transaction((txn: any) => {
        txn.executeSql(
          'SELECT * from app_column_info;',
          [],
          async (tx: any, result: any) => {
            if (result.rows.length === 0) {
              await initialiseDatabase.transaction((txn: any) => {
                txn.executeSql(
                  `INSERT INTO common_column_info (name,column_name) VALUES
                ('article','Article'),
                ('lp_number','LP No.'),
                ('auto_cell','Auto Cell'),
                ('fund','Fund'),
                ('mi_room','MI Room'),
                ('school','School'),
                ('trg_cell','Trg Cell'),
                ('wm_rdm','WM/RDM'),
                ('msl_sec','Msl Mess'),
                ('int_sec','Int Sec'),
                ('cmpt_cell','Cmpt Cell'),
                ('jco_mess','JCO Mess'),
                ('sig_sec','Sig Sec'),
                ('rp','RP'),
                ('man_dir','Mandir'),
                ('duty_clk','Duty Clk'),
                ('csd_non_csd','CSD/Non CSD'),
                ('wm_shop','W/M Shop'),
                ('co_fleet','Co Fleet'),
                ('drs_shop','DRS Shop'),
                ('a_u','A/U'),
                ('total','Total'),
                ('un_servicable','UNSV'),
                ('servicable','Servicable'),
                ('remark','Remark'),
                ('qr_code','QR Code');`,
                  [],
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
            } else {
              console.log('Columns Added');
            }
          },
        );
      });
    } catch (error) {
      throw new Error('Cannot insert data for common cloumns');
    }
  };

  const insertCommonOffice = async () => {
    try {
      await initialiseDatabase.transaction((txn: any) => {
        txn.executeSql(
          'SELECT * from app_office_info;',
          [],
          async (tx: any, result: any) => {
            if (result.rows.length === 0) {
              await initialiseDatabase.transaction((txn: any) => {
                txn.executeSql(
                  `INSERT INTO app_office_info (name,column_name) VALUES
                ('auto_cell','Auto Cell'),
                ('mi_room','MI Room'),
                ('school','School'),
                ('trg_cell','Trg Cell'),
                ('wm_rdm','WM/RDM'),
                ('msl_sec','Msl Mess'),
                ('int_sec','Int Sec'),
                ('cmpt_cell','Cmpt Cell'),
                ('jco_mess','JCO Mess'),
                ('sig_sec','Sig Sec'),
                ('rp','RP'),
                ('man_dir','Mandir'),
                ('duty_clk','Duty Clk'),
                ('csd_non_csd','CSD/Non CSD'),
                ('wm_shop','W/M Shop'),
                ('co_fleet','Co Fleet'),
                ('drs_shop','DRS Shop');`,
                  [],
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
            } else {
              console.log('Columns Added');
            }
          },
        );
      });
    } catch (error) {
      throw new Error('Cannot insert data for common cloumns');
    }
  };

  const buildExportPayload = async () => {
    const storedToken: any = await AsyncStorage.getItem('token');
    const token = JSON.parse(storedToken);
    const tables = [
      'main_branches_info',
      'app_ledgers_info',
      'app_column_info',
      'app_activity_info',
      'app_product_info',
    ];

    try {
      const data: any = {};

      for (const table of tables) {
        const tableData = await new Promise((resolve, reject) => {
          initialiseDatabase.transaction(tx => {
            tx.executeSql(
              `SELECT * FROM ${table}`,
              [],
              (tx, results) => {
                const rows = results.rows;
                const data = [];
                for (let i = 0; i < rows.length; i++) {
                  data.push(rows.item(i));
                }
                resolve(data);
              },
              (tx, error) => {
                reject(error);
                return false;
              },
            );
          });
        });
        data[table] = tableData;
      }

      const appOfficeData = await new Promise((resolve, reject) => {
        initialiseDatabase.transaction(tx => {
          tx.executeSql(
            `SELECT name,column_name,app_user_info_id FROM app_office_info WHERE app_user_info_id IS NOT NULL`,
            [],
            (tx, results) => {
              const rows = results.rows;
              const data = [];
              for (let i = 0; i < rows.length; i++) {
                data.push(rows.item(i));
              }
              resolve(data);
            },
            (tx, error) => {
              reject(error);
              return false;
            },
          );
        });
      });
      data['app_office_info'] = appOfficeData;

      const appUserData = await new Promise((resolve, reject) => {
        initialiseDatabase.transaction(tx => {
          tx.executeSql(
            `SELECT * FROM app_user_info WHERE id != 1`,
            [],
            (tx, results) => {
              const rows = results.rows;
              const data = [];
              for (let i = 0; i < rows.length; i++) {
                data.push(rows.item(i));
              }
              console.log('Filtered app_user_info:', data);
              resolve(data);
            },
            (tx, error) => {
              console.error('Failed to execute SQL:', error);
              reject(error);
              return false;
            },
          );
        });
      });

      data['app_user_info'] = appUserData;

      return {data, token};
    } catch (error) {
      console.error('Failed to build export payload:', error);
      throw error;
    }
  };

  const exportDataToFile = async () => {
    setExportLoading(true);

    try {
      const {data, token} = await buildExportPayload();

      const directoryExists = await RNFS.exists(RNFS.DownloadDirectoryPath);
      if (!directoryExists) {
        await RNFS.mkdir(RNFS.DownloadDirectoryPath);
      }

      const filePath =
        RNFS.DownloadDirectoryPath +
        `/ELedgerBackup-upto-${moment().format('DD-MM-YYYY')}.json`;
      const jsonString = JSON.stringify(data, null, 2);
      await RNFS.writeFile(filePath, jsonString, 'utf8');

      handleActivityManager(initialiseDatabase, {
        userId: token.id,
        heading: 'Data Export till today (JSON)',
        module: 'Data Export',
        description: `has exported the data till today in JSON format`,
      });

      Alert.alert('Success', `Data exported successfully to ${filePath}`);
    } catch (error) {
      console.error('Failed to export data:', error);
      Alert.alert('Error', 'Failed to export data');
    } finally {
      setExportLoading(false);
    }
  };

  const getAllOfficeColumnsForExport = (): Promise<Array<{key: string; label: string}>> => {
    return new Promise((resolve, reject) => {
      initialiseDatabase.transaction(tx => {
        tx.executeSql(
          'SELECT name, column_name FROM app_office_info ORDER BY id',
          [],
          (tx, results) => {
            const rows = results.rows;
            const list: Array<{key: string; label: string}> = [];
            for (let i = 0; i < rows.length; i++) {
              const item = rows.item(i);
              list.push({key: item.name, label: item.column_name});
            }
            resolve(list);
          },
          (tx, error) => {
            reject(error);
            return false;
          },
        );
      });
    });
  };

  const exportDataToExcel = async () => {
    setExportLoading(true);

    try {
      const {data, token} = await buildExportPayload();

      const branches: any[] = data['main_branches_info'] || [];
      const ledgers: any[] = data['app_ledgers_info'] || [];
      const products: any[] = data['app_product_info'] || [];

      const officeColumns = await getAllOfficeColumnsForExport();

      const branchMap = new Map<number, string>();
      branches.forEach((b: any) => branchMap.set(b.id, b.name || '-'));

      const ledgerMap = new Map<number, string>();
      ledgers.forEach((l: any) => ledgerMap.set(l.id, l.name || '-'));

      const emptyNum = (v: any) => {
        if (v === null || v === undefined || v === '') return 0;
        const n = Number(v);
        return isNaN(n) ? 0 : n;
      };

      const masterRows = products.map((product: any, index: number) => {
        const branchName =
          branchMap.get(product.main_branches_info_id) || '-';
        const ledgerName =
          ledgerMap.get(product.app_ledgers_info_id) || '-';

        const baseRow: any = {
          'No.': index + 1,
          Branch: branchName,
          Ledger: ledgerName,
          Article: product.article ?? '-',
          'LP No.': product.lp_number ?? '-',
          Fund: product.fund ?? '-',
          'A/U': emptyNum(product.a_u),
          Total: emptyNum(product.total),
          'Procurement Price': emptyNum(product.cost_per_piece),
          'Current Price': emptyNum(product.current_price),
          'Procurement Date':
            product.created_at != null
              ? moment(product.created_at).format('DD/MM/YYYY')
              : '-',
          UNSV: emptyNum(product.un_servicable),
          Servicable: emptyNum(product.servicable),
        };

        officeColumns.forEach((col: {key: string; label: string}) => {
          const value = product[col.key];
          baseRow[col.label] = emptyNum(value);
        });

        baseRow.Remark = product.remark ?? '-';
        baseRow['QR Code'] =
          product.qr_code != null && product.qr_code !== ''
            ? product.qr_code
            : '-';
        baseRow.Image =
          product.image != null && product.image !== '' ? 'Yes' : '-';

        return baseRow;
      });

      const workbook = XLSX.utils.book_new();
      const worksheet = XLSX.utils.json_to_sheet(masterRows);
      XLSX.utils.book_append_sheet(workbook, worksheet, 'MasterData');

      const excelBuffer = XLSX.write(workbook, {
        type: 'binary',
        bookType: 'xlsx',
      });

      const directoryExists = await RNFS.exists(RNFS.DownloadDirectoryPath);
      if (!directoryExists) {
        await RNFS.mkdir(RNFS.DownloadDirectoryPath);
      }

      const filePath =
        RNFS.DownloadDirectoryPath +
        `/ELedgerBackup-upto-${moment().format('DD-MM-YYYY')}.xlsx`;

      await RNFS.writeFile(filePath, excelBuffer, 'ascii');

      handleActivityManager(initialiseDatabase, {
        userId: token.id,
        heading: 'Data Export till today (Excel)',
        module: 'Data Export',
        description: `has exported the data till today in Excel format`,
      });

      Alert.alert('Success', `Excel exported successfully to ${filePath}`);
    } catch (error) {
      console.error('Failed to export data to Excel:', error);
      Alert.alert('Error', 'Failed to export data to Excel');
    } finally {
      setExportLoading(false);
    }
  };

  const importDataFromFile = async () => {
    const storedToken: any = await AsyncStorage.getItem('token');
    if (!storedToken) {
      Alert.alert('Error', 'Please log in first.');
      return;
    }
    const token = JSON.parse(storedToken);
    setIsloading(true);
    try {
      const res = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles],
        copyTo: 'cachesDirectory',
      });

      const item = res[0];
      const fileName = item.name || 'backup.json';
      const cacheDir = RNFS.CacheDirectoryPath || RNFS.TemporaryDirectoryPath;
      let filePath: string | null =
        item.fileCopyUri || item.uri || null;

      if (!filePath) {
        Alert.alert(
          'Error',
          'Could not get file path. Try selecting the JSON backup file again.',
        );
        setIsloading(false);
        return;
      }

      if (filePath.startsWith('content://')) {
        const destPath = `${cacheDir}/${fileName}`;
        await RNFS.copyFile(filePath, destPath);
        filePath = destPath;
      }

      const fileContent = await RNFS.readFile(filePath, 'utf8');
      if (!fileContent || fileContent.trim() === '') {
        Alert.alert('Error', 'The selected file is empty. Choose the JSON backup exported from E-Ledger (Export to JSON).');
        setIsloading(false);
        return;
      }

      let jsonData: any;
      try {
        jsonData = JSON.parse(fileContent);
      } catch (parseErr: any) {
        Alert.alert('Error', 'Invalid backup file. Use the JSON file from E-Ledger Export to JSON.');
        setIsloading(false);
        return;
      }

      if (!jsonData || typeof jsonData !== 'object') {
        Alert.alert('Error', 'Invalid backup format. Use the JSON file from E-Ledger Export to JSON.');
        setIsloading(false);
        return;
      }

      const tables = [
        'app_user_info',
        'main_branches_info',
        'app_ledgers_info',
        'app_column_info',
        'app_office_info',
        'app_product_info',
        'app_activity_info',
      ];

      const insertDataIntoTable = async (tableName: string, tableData: any[]) => {
        for (const row of tableData) {
          const columns = Object.keys(row).join(', ');
          const placeholders = Object.keys(row)
            .map(() => '?')
            .join(', ');
          const values = Object.values(row);

          try {
            console.log(`Inserting into ${tableName}:`, row);

            await new Promise<void>((resolve, reject) => {
              initialiseDatabase.transaction(tx => {
                tx.executeSql(
                  `INSERT INTO ${tableName} (${columns}) VALUES (${placeholders})`,
                  values,
                  async (_, {rowsAffected}) => {
                    console.log(
                      `${rowsAffected} rows inserted into ${tableName}`,
                    );
                    if (tableName === 'app_office_info') {
                      const columnName = row.name;
                      await new Promise<void>((resolve, reject) => {
                        tx.executeSql(
                          `ALTER TABLE app_product_info ADD COLUMN ${columnName} VARCHAR NULL DEFAULT NULL;`,
                          [],
                          () => {
                            console.log(
                              `Added new column ${columnName} to app_product_info`,
                            );
                            resolve();
                          },
                          (tx, error) => {
                            console.log(
                              `Error creating new column ${columnName} in app_product_info:`,
                              error,
                              tx,
                            );
                            setIsloading(false);
                            reject(error);
                            return false;
                          },
                        );
                      });
                    }
                    resolve();
                  },
                  (tx, error: any) => {
                    const errMsg =
                      error?.message ??
                      (typeof error === 'string'
                        ? error
                        : error != null
                          ? String(error)
                          : 'Database error');
                    console.error(
                      `Failed to insert into ${tableName}:`,
                      error,
                      tx,
                    );
                    reject(new Error(errMsg));
                    return false;
                  },
                );
              });
            });
          } catch (err: any) {
            const msg =
              err?.message || (typeof err === 'string' ? err : String(err));
            console.error(`Failed to insert data into ${tableName}:`, err);
            throw new Error(`Table "${tableName}": ${msg}`);
          }
        }
      };

      let hadErrors = false;
      for (const table of tables) {
        const tableData = jsonData[table];
        if (tableData && tableData.length > 0) {
          try {
            await insertDataIntoTable(table, tableData);
          } catch (err: any) {
            console.warn(`Import skipped or partial for table ${table}:`, err);
            hadErrors = true;
          }
        } else {
          console.log(`No data found for ${table}`);
        }
      }

      setIsloading(false);
      Alert.alert(
        'Success',
        hadErrors
          ? 'Data imported. Some rows could not be imported (e.g. duplicates).'
          : 'Data imported successfully.',
      );
      try {
        handleActivityManager(initialiseDatabase, {
          userId: token.id,
          heading: 'Import Data from Backup',
          module: 'Data Import',
          description: `has imported data from backup file`,
        });
      } catch (_) {
        // don't block success message if activity log fails
      }
    } catch (error: any) {
      setIsloading(false);
      if (DocumentPicker.isCancel(error)) {
        console.log('User canceled the picker');
      } else {
        console.error('Failed to import data:', error);
        let message = 'Unknown error';
        if (error && typeof error === 'object' && error.message) {
          message = String(error.message);
        } else if (typeof error === 'string') {
          message = error;
        } else if (error != null) {
          message = String(error);
        }
        Alert.alert(
          'Error',
          `Failed to import data. ${message}\n\nUse the JSON file from E-Ledger Export to JSON.`,
        );
      }
    }
  };

  return (
    <DatabaseContext.Provider
      value={{
        initialiseDatabase,
        initiateALLTables,
        getAllCommonColumn,
        allColumnsList,
        insertCommonColumns,
        insertCommonOffice,
        exportDataToFile,
        exportDataToExcel,
        importDataFromFile,
        loading,
        exportLoading,
      }}>
      {children}
    </DatabaseContext.Provider>
  );
};
