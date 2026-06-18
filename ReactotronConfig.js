import Reactotron, { asyncStorage, openInEditor, overlay, trackGlobalErrors } from 'reactotron-react-native'
// import { reactotronRedux } from 'reactotron-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
const reactotron = Reactotron
  .setAsyncStorageHandler(AsyncStorage) // AsyncStorage would either come from `react-native` or `@react-native-community/async-storage` depending on where you get it from
  .configure({
    name: require('./app.json').name
  })
  .use(openInEditor())
  .use(overlay())
  .use(asyncStorage({}))
  // .use(reactotronRedux())
  .use(trackGlobalErrors({
    offline: true
  }))
  .useReactNative({
    asyncStorage: true, // there are more options to the async storage.
    networking: { // optionally, you can turn it off with false.
      // ignoreUrls: /symbolicate/
      ignoreContentTypes: /^(image)\/.*$/i,
      ignoreUrls: /\/(logs|symbolicate)$/,
    },
    editor: true, // there are more options to editor
    errors: { veto: frame => frame.fileName.indexOf('/node_modules/react-native/') >= 0 }, // or turn it off with false
    overlay: true, // just turning off overlay
  })

  .connect();
const yeOldeConsoleLog = console.info;
if (__DEV__) {
  console.info = (...args) => {

    Reactotron.display({
      name: `${args[0]}` || '[LOG]',
      value: args,
      preview:  JSON.stringify(args[1]),
    });
  };
}
export default reactotron