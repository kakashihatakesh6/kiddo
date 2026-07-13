import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { 
  useFonts, 
  Fredoka_400Regular, 
  Fredoka_600SemiBold, 
  Fredoka_700Bold 
} from '@expo-google-fonts/fredoka';

import { LocalizationProvider } from './src/context/LocalizationContext';
import { AppProvider } from './src/context/AppContext';
import { COLORS } from './src/styles/theme';

import LanguageSelectionScreen from './src/screens/LanguageSelectionScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import PlushSelectionScreen from './src/screens/PlushSelectionScreen';
import ComparisonScreen from './src/screens/ComparisonScreen';
import ParentalGateScreen from './src/screens/ParentalGateScreen';
import LandingScreen from './src/screens/LandingScreen';

const Stack = createNativeStackNavigator();

function NavigationStack() {
  return (
    <Stack.Navigator
      initialRouteName="LanguageSelection"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="LanguageSelection" component={LanguageSelectionScreen} />
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="PlushSelection" component={PlushSelectionScreen} />
      <Stack.Screen name="Comparison" component={ComparisonScreen} />
      <Stack.Screen name="ParentalGate" component={ParentalGateScreen} />
      <Stack.Screen name="Landing" component={LandingScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({
    Fredoka_400Regular,
    Fredoka_600SemiBold,
    Fredoka_700Bold,
  });

  if (!fontsLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.white} />
      </View>
    );
  }

  return (
    <LocalizationProvider>
      <AppProvider>
        <NavigationContainer>
          <NavigationStack />
        </NavigationContainer>
      </AppProvider>
    </LocalizationProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1, 
    backgroundColor: COLORS.primaryBg, 
    justifyContent: 'center', 
    alignItems: 'center'
  }
});
