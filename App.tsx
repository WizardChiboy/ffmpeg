/**
 * Sample React Native App
 * Offline FFmpeg with Native Module
 *
 * @format
 */

import React, { useState } from 'react';
import {
  Button,
  Text,
  StyleSheet,
  View,
  StatusBar,
  useColorScheme,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { NativeModules } from 'react-native';

const { FFmpegModule } = NativeModules; // <-- Our offline module

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const [output, setOutput] = useState('');

  const runFFmpeg = async () => {
    try {
      const result = await FFmpegModule.execute('-version');
      console.log(result);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: safeAreaInsets.top,
          paddingBottom: safeAreaInsets.bottom,
        },
      ]}
    >
      <Button title="Run FFmpeg" onPress={runFFmpeg} />
      <Text testID="ffmpeg-output" style={styles.output}>
        {output}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  output: {
    marginTop: 20,
    fontSize: 16,
    textAlign: 'center',
  },
});

export default App;
