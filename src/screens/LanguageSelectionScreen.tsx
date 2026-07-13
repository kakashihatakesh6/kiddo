import React, { useState } from 'react';
import { StyleSheet, Text, View, Pressable, ScrollView, SafeAreaView, StatusBar } from 'react-native';
import { useLocalization, Locale } from '../context/LocalizationContext';
import { COLORS, useResponsive } from '../styles/theme';

export default function LanguageSelectionScreen({ navigation }: any) {
  const { locale, setLocale, t } = useLocalization();
  const responsive = useResponsive();
  const [selected, setSelected] = useState<Locale>(locale);

  const handleConfirm = () => {
    setLocale(selected);
    navigation.navigate('Welcome');
  };

  const languages: { code: Locale; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'pl', label: 'Polski' },
    { code: 'sr', label: 'српски' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryBg} />
      <ScrollView 
        contentContainerStyle={[
          styles.scrollContainer, 
          { paddingHorizontal: responsive.padding }
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.mainContainer, { maxWidth: responsive.isTablet ? 600 : '100%' }]}>
          {/* Top Spacing / Screen Indicator */}
          <Text style={styles.screenIndicator}>Screen 1</Text>

          {/* Heading Section */}
          <View style={styles.headerContainer}>
            <Text style={[styles.title, { fontSize: responsive.titleSize }]}>
              {t('languageSelection.title')}
            </Text>
            <Text style={[styles.subtitle, { fontSize: responsive.subtitleSize }]}>
              {t('languageSelection.subtitle')}
            </Text>
          </View>

          {/* Language Cards */}
          <View style={styles.listContainer}>
            {languages.map((lang) => {
              const isSelected = selected === lang.code;
              return (
                <Pressable
                  key={lang.code}
                  onPress={() => setSelected(lang.code)}
                  style={[
                    styles.langCard,
                    { 
                      borderRadius: responsive.borderRadius,
                      borderColor: isSelected ? COLORS.activeBorder : 'transparent',
                      backgroundColor: isSelected ? 'rgba(255, 255, 255, 0.08)' : COLORS.inactiveCard
                    }
                  ]}
                >
                  {/* Custom Radio Button */}
                  <View style={styles.radioOuter}>
                    {isSelected && <View style={styles.radioInner} />}
                  </View>

                  <Text style={[styles.langText, { fontSize: responsive.titleSize * 0.75 }]}>
                    {lang.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Confirm Button */}
          <Pressable
            onPress={handleConfirm}
            style={({ pressed }) => [
              styles.confirmButton,
              { 
                borderRadius: responsive.borderRadius * 1.5,
                opacity: pressed ? 0.9 : 1.0,
                shadowColor: COLORS.shadowColor
              }
            ]}
          >
            <Text style={[styles.confirmText, { fontSize: responsive.buttonTextSize }]}>
              {t('languageSelection.confirm')}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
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
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  mainContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  screenIndicator: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 14,
    fontWeight: '600',
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  headerContainer: {
    width: '100%',
    marginBottom: 35,
  },
  title: {
    color: COLORS.white,
    fontFamily: 'Fredoka_700Bold',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontFamily: 'Fredoka_400Regular',
    lineHeight: 22,
  },
  listContainer: {
    width: '100%',
    gap: 16,
    marginBottom: 40,
  },
  langCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 24,
    borderWidth: 3,
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  radioOuter: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
  },
  radioInner: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: COLORS.white,
  },
  langText: {
    color: COLORS.white,
    fontFamily: 'Fredoka_600SemiBold',
    fontWeight: 'bold',
  },
  confirmButton: {
    width: '100%',
    backgroundColor: COLORS.darkPurpleBtn,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  confirmText: {
    color: COLORS.white,
    fontFamily: 'Fredoka_600SemiBold',
    fontWeight: 'bold',
  },
});
