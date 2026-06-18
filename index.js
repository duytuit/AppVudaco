/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './src/App';
import { name as appName } from './app.json';
import './globals.config';


import { Text, TextInput } from 'react-native';

// Text
if (Text.defaultProps == null) Text.defaultProps = {};
Text.defaultProps.style = {
  fontFamily: 'System', // đổi font tại đây
  fontSize: 14,
  color: '#000',
};

// TextInput
if (TextInput.defaultProps == null) TextInput.defaultProps = {};
TextInput.defaultProps.style = {
  fontFamily: 'System',
  fontSize: 14,
  color: '#000',
};

AppRegistry.registerComponent(appName, () => App);
