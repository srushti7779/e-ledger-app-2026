import Catalogue from '../Screens/Catalogue';
import Dashboard from '../Screens/Dashboard';
import QRscan from '../Screens/QRscan';
import Setting from '../Screens/Setting';
import Branches from '../Screens/Branches';
import Sections from '../Screens/Section/Section';
import ImportData from '../Screens/ImportExcel/ImportData';
import ExportData from '../Screens/ExportData/ExportData';

export const ScreensArray = [
  {
    route: 'Dashboard',
    label: 'Dashboard',
    component: Dashboard,
    logo: require('../../assets/Icons/Drawer/Dashboard.png'),
  },
  {
    route: 'Branches',
    label: 'Branches',
    component: Branches,
    logo: require('../../assets/Icons/Drawer/Branches.png'),
  },
  {
    route: 'Catalogue',
    label: 'Catalogue',
    component: Catalogue,
    logo: require('../../assets/Icons/Drawer/Catalogue.png'),
  },
  {
    route: 'Sections',
    label: 'Sections',
    component: Sections,
    logo: require('../../assets/Icons/Drawer/Offices.png'),
  },
  // {
  //   route: 'Offices',
  //   label: 'Offices',
  //   component: Offices,
  //   logo: require('../../assets/Icons/Drawer/Offices.png'),
  // },
  {
    route: 'QRScan',
    label: 'QR Scan',
    component: QRscan,
    logo: require('../../assets/Icons/Drawer/QR.png'),
  },
  {
    route: 'Settings',
    label: 'Settings',
    component: Setting,
    logo: require('../../assets/Icons/Drawer/SettingIcon.png'),
  },
  {
    route: 'ImportData',
    label: 'ImportData',
    component: ImportData,
    logo: require('../../assets/Icons/Single/file-download.png'),
  },
  {
    route: 'ExportData',
    label: 'ExportData',
    component: ExportData,
    logo: require('../../assets/Icons/Single/upload-file.png'),
  },
];

export const drawerMenu = [{}];
export const constant = {
  SPACING: 16,
  borderRadius: 10,
  titleFontSize: 24,
  textFontSize: 16,
  subTextFontSize: 14,
};

export const USER_PERMISSION_OPTIONS = [
  {label: 'READ', value: 'READ'},
  {label: 'WRITE', value: 'WRITE'},
  {label: 'UPDATE', value: 'UPDATE'},
  {label: 'DELETE', value: 'DELETE'},
];

export const USER_TYPE_OPTIONS = [
  {label: 'Officer', value: 'OFFICER'},
  {label: 'JCO', value: 'JCO'},
  {label: 'NCO', value: 'NCO'},
];

export const FUND_TYPE_OPTIONS = [
  {label: 'ACG', value: 'ACG'},
  {label: 'ATG', value: 'ATG'},
  {label: 'TTIEG', value: 'TTIEG'},
  {label: 'Regiment', value: 'Regiment'},
  {label: 'Officer Mess', value: 'Officer Mess'},
  {label: 'JCO Mess', value: 'JCO Mess'},
  {label: 'Other', value: 'Other'},
];

export const handleActivityManager = async (db: any, values: any) => {
  await db.transaction(tx => {
    tx.executeSql(
      'INSERT INTO app_activity_info (app_user_info_id,heading,module,description) VALUES (?,?,?,?);',
      [values.userId, values.heading, values.module, values.description],
      () => {
        console.log('Added Activity');
      },
      () => {
        console.log('Error creating activity log');
      },
    );
  });
};

export const SUBSCRIPTION_SECURITY_KEY =
  'kG!9Fv*Qw3fZk#2PzYr7N@MpxL5K^J8oTdXg+6$VbW4!R1eC9U&uEwZj3Yt!nDf';
