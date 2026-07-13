import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Pressable, ScrollView, SafeAreaView, StatusBar, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { useLocalization } from '../context/LocalizationContext';
import { COLORS, useResponsive } from '../styles/theme';

interface Equation {
  text: string;
  answer: number;
}

const EQUATIONS_POOL: Equation[] = [
  { text: '6 x (1 + 4)', answer: 30 },
  { text: '4 x (3 + 5)', answer: 32 },
  { text: '8 x (2 + 3)', answer: 40 },
  { text: '7 x (1 + 4)', answer: 35 },
  { text: '5 x (6 + 3)', answer: 45 },
];

export default function ParentalGateScreen({ navigation }: any) {
  const { t } = useLocalization();
  const responsive = useResponsive();
  const [currentEq, setCurrentEq] = useState<Equation>(EQUATIONS_POOL[0]);
  const [inputVal, setInputVal] = useState<string>('');
  const [hasError, setHasError] = useState<boolean>(false);

  useEffect(() => {
    // Pick a random equation from the pool on mount
    const randomEq = EQUATIONS_POOL[Math.floor(Math.random() * EQUATIONS_POOL.length)];
    setCurrentEq(randomEq);
  }, []);

  const handleNext = () => {
    const parsedAns = parseInt(inputVal.trim(), 10);
    if (parsedAns === currentEq.answer) {
      setHasError(false);
      navigation.navigate('Landing');
    } else {
      setHasError(true);
      setInputVal('');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryBg} />
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView 
          contentContainerStyle={[styles.scrollContainer, { paddingHorizontal: responsive.padding }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={[styles.mainContainer, { maxWidth: responsive.isTablet ? 550 : '100%' }]}>
            {/* Header Row */}
            <View style={styles.headerRow}>
              <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
                <Text style={styles.backText}>← {t('landing.back')}</Text>
              </Pressable>
              <Text style={styles.screenIndicator}>Screen 5</Text>
            </View>

            {/* Titles */}
            <Text style={[styles.title, { fontSize: responsive.titleSize }]}>
              {t('parentalGate.title')}
            </Text>
            <Text style={[styles.subtitle, { fontSize: responsive.subtitleSize, marginBottom: responsive.margin * 1.5 }]}>
              {t('parentalGate.subtitle')}
            </Text>

            {/* Equation Math Display */}
            <View style={styles.mathContainer}>
              <Text style={[styles.mathText, { fontSize: responsive.mathTextSize }]}>
                {currentEq.text}
              </Text>
            </View>

            {/* Input Card Container */}
            <View style={[
              styles.inputCard, 
              { 
                borderRadius: responsive.borderRadius,
                borderColor: hasError ? COLORS.errorRed : 'transparent',
                borderWidth: hasError ? 2.5 : 0
              }
            ]}>
              <TextInput
                style={[styles.textInput, { fontSize: responsive.buttonTextSize }]}
                placeholder={t('parentalGate.placeholder')}
                placeholderTextColor="rgba(0, 0, 0, 0.35)"
                keyboardType="number-pad"
                value={inputVal}
                onChangeText={(val) => {
                  setInputVal(val);
                  if (hasError) setHasError(false);
                }}
                onSubmitEditing={handleNext}
                returnKeyType="done"
              />
            </View>

            {/* Error Message */}
            {hasError && (
              <Text style={styles.errorText}>
                {t('parentalGate.errorMsg')}
              </Text>
            )}

            {/* Next Action Button */}
            <Pressable
              onPress={handleNext}
              style={({ pressed }) => [
                styles.nextButton,
                { 
                  borderRadius: responsive.borderRadius * 1.5,
                  opacity: pressed ? 0.9 : 1.0,
                  shadowColor: COLORS.shadowColor
                }
              ]}
            >
              <Text style={[styles.nextText, { fontSize: responsive.buttonTextSize }]}>
                {t('parentalGate.next')}
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.primaryBg,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainContainer: {
    width: '100%',
    alignItems: 'center',
  },
  headerRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  backButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  backText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
  },
  screenIndicator: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
    fontWeight: '600',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  title: {
    color: COLORS.white,
    fontFamily: 'Fredoka_700Bold',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontFamily: 'Fredoka_400Regular',
    textAlign: 'center',
    lineHeight: 22,
  },
  mathContainer: {
    marginVertical: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mathText: {
    color: COLORS.yellowFormula,
    fontFamily: 'Fredoka_700Bold',
    fontWeight: 'bold',
    letterSpacing: 2,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.25)',
    textShadowOffset: { width: 2, height: 4 },
    textShadowRadius: 6,
  },
  inputCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    paddingVertical: 24,
    paddingHorizontal: 20,
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 8,
    elevation: 8,
    marginBottom: 20,
  },
  textInput: {
    width: '100%',
    fontFamily: 'Fredoka_400Regular',
    color: COLORS.black,
    textAlign: 'center',
    padding: 0,
  },
  errorText: {
    color: COLORS.errorRed,
    fontFamily: 'Fredoka_600SemiBold',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  nextButton: {
    width: '100%',
    backgroundColor: COLORS.darkPurpleBtn,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    marginTop: 10,
  },
  nextText: {
    color: COLORS.white,
    fontFamily: 'Fredoka_600SemiBold',
    fontWeight: 'bold',
  },
});
