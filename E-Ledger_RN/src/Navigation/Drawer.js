import {View, Image} from 'react-native';
import React from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {ScreensArray} from '../Constants/Constants';
import Custom from '../components/Custom';
import {moderateScale, width} from '../styles/responsiveSize';
import NewUser from '../Screens/Settings/NewUser';
import AddNewBranch from '../Screens/Branches/AddNewBranch';
import BranchDetails from '../Screens/Branches/BranchDetails';
import AddNewLedgers from '../Screens/Branches/AddNewLedgers';
import LedgerDetails from '../Screens/Branches/LedgerDetails';
import AddLedgerDetails from '../Screens/Branches/AddLedgerDetails';
import CatalogueDetails from '../Screens/Catalogue/CatalogueDetails';
import CatalogueLedgerDetails from '../Screens/Catalogue/CatalogueLedgerDetails';
import CatalogueProduct from '../Screens/Catalogue/CatalogueProduct';
import OfficeDetails from '../Screens/Office/OfficeDetails';
import OfficeLedgerDetails from '../Screens/Office/OfficeLedgerDetails';
import OfficeLedgerTable from '../Screens/Office/OfficeLedgerTable';
import AddNewOffices from '../Screens/Office/AddNewOffice';
import AddNewBranchWithOffice from '../Screens/Office/AddNewBranchWithOffice';
import QRCodeGenerator from '../Screens/QRCodes/QRCodeGenerator';
import QRCodeScannerComponent from '../Screens/QRCodes/QRCodeScanner';
import UserList from '../Screens/Settings/UserList';
import ChangeExistingUser from '../Screens/Settings/ChangeExistingUser';
import UserDetails from '../Screens/User/UserDetails';
import EditLedgerDetails from '../Screens/Branches/EditLedgerDetails';
import ActivityLogs from '../components/ActivityLogs';
import MasterProcustList from '../components/Dashboard/MasterProcustList';
import UpdateBranch from '../Screens/Branches/UpdateBranch';
import UpdateLedger from '../Screens/Branches/UpdateLedger';
import RegimentTable from '../Screens/Regiment/RegimentTable';

const Drawer = props => {
  const Drawer = createDrawerNavigator();
  return (
    <Drawer.Navigator
      initialRouteName="Drawer"
      screenOptions={{
        drawerType: 'permanent',
        headerShown: false,
        drawerActiveBackgroundColor: 'red',
        drawerActiveTintColor: '#fff',
        drawerStyle: {
          width: moderateScale(100),
        },
      }}
      drawerContent={props => <Custom {...props} />}>
      {ScreensArray.map((item, index) => {
        return (
          <Drawer.Screen
            key={index}
            name={item.route}
            component={item.component}
            options={{
              drawerIcon: ({focused}) => (
                <View>
                  <Image
                    source={item.logo}
                    style={{
                      height: moderateScale(12),
                      width: moderateScale(12),
                      tintColor: focused ? '#fff' : 'grey',
                    }}
                  />
                </View>
              ),
            }}
          />
        );
      })}
      <Drawer.Screen
        name="NewUser"
        component={NewUser}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="AddNewBranch"
        component={AddNewBranch}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="UpdateLedger"
        component={UpdateLedger}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="UpdateBranch"
        component={UpdateBranch}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="AddNewLedgers"
        component={AddNewLedgers}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="MasterProcustList"
        component={MasterProcustList}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="BranchDetails"
        component={BranchDetails}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="OfficeLedgerTable"
        component={OfficeLedgerTable}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="CatalogueDetails"
        component={CatalogueDetails}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="LedgerDetails"
        component={LedgerDetails}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="UserDetails"
        component={UserDetails}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="EditLedgerDetails"
        component={EditLedgerDetails}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="OfficeDetails"
        component={OfficeDetails}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="CatalogueLedgerDetails"
        component={CatalogueLedgerDetails}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="OfficeLedgerDetails"
        component={OfficeLedgerDetails}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="CatalogueProduct"
        component={CatalogueProduct}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="RegimentTable"
        component={RegimentTable}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="UserList"
        component={UserList}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="ChangeExistingUser"
        component={ChangeExistingUser}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="AddLedgerDetails"
        component={AddLedgerDetails}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="AddNewBranchWithOffice"
        component={AddNewBranchWithOffice}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="AddNewOffices"
        component={AddNewOffices}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="QRCodeScannerComponent"
        component={QRCodeScannerComponent}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="ActivityLogs"
        component={ActivityLogs}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
      <Drawer.Screen
        name="QRCodeGenerator"
        component={QRCodeGenerator}
        options={{
          drawerLabel: () => null,
          title: null,
          drawerIcon: () => null,
          drawerItemStyle: {display: 'none'},
        }}
      />
    </Drawer.Navigator>
  );
};

export default Drawer;
