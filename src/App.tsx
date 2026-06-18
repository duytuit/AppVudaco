import React, { useEffect } from 'react';
import { Notify } from '@components';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Host } from "react-native-portalize";
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Navigation } from './navigation';
import Toast from 'react-native-toast-message';
import { LoadingProvider } from '@components';
import Logger from '@utils/Logger';
const queryClient = new QueryClient();

// const errorHandler = (e: Error, isFatal: boolean) => {
//   if (isFatal) {
//     Alert.alert('Error', `${isFatal ? 'Fatal:' : ''} ${e.name} ${e.message}`, [
//       {
//         text: 'Close',
//       },
//     ])
//   } else {
//   }
// }
// setJSExceptionHandler(errorHandler, true)

// setNativeExceptionHandler(errorString => {
//   console.log('setNativeExceptionHandler')
// })
/******************************************** */
if (__DEV__) {
  import('../ReactotronConfig')
}
function App() {
  useEffect(() => {
    Logger.init()
  }, [])
  return (
    <SafeAreaProvider>
      <Host>
        <QueryClientProvider client={queryClient}>
          <Navigation />
          <LoadingProvider />
          <Notify />
          <Toast />
        </QueryClientProvider>
      </Host>
    </SafeAreaProvider>
  )
}
export default App
