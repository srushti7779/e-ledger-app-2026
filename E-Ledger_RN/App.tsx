import React from 'react';
import Stack from './src/Navigation/Stack';
import {ToastProvider} from 'react-native-toast-notifications';
import {DatabaseContextProvider} from './src/context/DatabaseContext';
import {AuthContextProvider} from './src/context/AuthContext';
import {SettingContextProvider} from './src/context/SettingsContext';
import {BranchContextProvider} from './src/context/BranchContext';
import {LedgerContextProvider} from './src/context/LedgerContext';
import {OfficeContextProvider} from './src/context/OfficeContext';

const App = () => {
  return (
    <>
      <ToastProvider>
        <DatabaseContextProvider>
          <AuthContextProvider>
            <BranchContextProvider>
              <SettingContextProvider>
                <LedgerContextProvider>
                  <OfficeContextProvider>
                    <Stack />
                  </OfficeContextProvider>
                </LedgerContextProvider>
              </SettingContextProvider>
            </BranchContextProvider>
          </AuthContextProvider>
        </DatabaseContextProvider>
      </ToastProvider>
    </>
  );
};

export default App;
