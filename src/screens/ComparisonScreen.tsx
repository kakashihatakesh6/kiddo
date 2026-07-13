import React from 'react';
import { StyleSheet, Text, View, Pressable, ScrollView, SafeAreaView, StatusBar, Image } from 'react-native';
import { Check, X } from 'lucide-react-native';
import { useLocalization } from '../context/LocalizationContext';
import { COLORS, useResponsive } from '../styles/theme';

export default function ComparisonScreen({ navigation }: any) {
  const { t } = useLocalization();
  const responsive = useResponsive();

  const handleNext = () => {
    navigation.navigate('ParentalGate');
  };

  const features = [
    { name: t('comparison.feature1'), app: true, plush: true },
    { name: t('comparison.feature2'), app: true, plush: true },
    { name: t('comparison.feature3'), app: false, plush: true },
    { name: t('comparison.feature4'), app: false, plush: true },
    { name: t('comparison.feature5'), app: false, plush: true },
    { name: t('comparison.feature6'), app: false, plush: true },
    { name: t('comparison.feature7'), app: false, plush: true },
    { name: t('comparison.feature8'), app: false, plush: true },
    { name: t('comparison.feature9'), app: false, plush: true },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryBg} />
      <ScrollView 
        contentContainerStyle={[styles.scrollContainer, { paddingHorizontal: responsive.padding }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.mainContainer, { maxWidth: responsive.isTablet ? 650 : '100%' }]}>
          {/* Header Row */}
          <View style={styles.headerRow}>
            <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
              <Text style={styles.backText}>← {t('landing.back')}</Text>
            </Pressable>
            <Text style={styles.screenIndicator}>Screen 3</Text>
          </View>

          {/* Small Top Illustration */}
          <Image 
            source={require('../../assets/images/Img2.png')} 
            style={[styles.topIllustration, { height: responsive.isLandscape ? 80 : 120 }]} 
            resizeMode="contain"
          />

          {/* Titles */}
          <Text style={[styles.title, { fontSize: responsive.titleSize * 0.9 }]}>
            {t('comparison.title')}
          </Text>
          <Text style={[styles.subtitle, { fontSize: responsive.subtitleSize }]}>
            {t('comparison.subtitle')}
          </Text>

          {/* Comparison Table Container */}
          <View style={[styles.tableContainer, { borderRadius: responsive.borderRadius }]}>
            {/* Table Header */}
            <View style={styles.tableHeaderRow}>
              <View style={styles.featureColHeader} />
              <View style={styles.valColHeader}>
                <Text style={styles.headerColText}>{t('comparison.appOnly')}</Text>
              </View>
              <View style={styles.valColHeader}>
                <Text style={styles.headerColText}>{t('comparison.appPlush')}</Text>
              </View>
            </View>

            {/* Table Body */}
            {features.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <View 
                  key={index} 
                  style={[
                    styles.tableRow, 
                    { backgroundColor: isEven ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.01)' }
                  ]}
                >
                  <View style={styles.featureCol}>
                    <Text style={styles.featureText}>{item.name}</Text>
                  </View>
                  <View style={styles.valCol}>
                    {item.app ? (
                      <Check size={20} color={COLORS.successGreen} strokeWidth={3} />
                    ) : (
                      <X size={20} color={COLORS.errorRed} strokeWidth={3} />
                    )}
                  </View>
                  <View style={styles.valCol}>
                    {item.plush ? (
                      <Check size={20} color={COLORS.successGreen} strokeWidth={3} />
                    ) : (
                      <X size={20} color={COLORS.errorRed} strokeWidth={3} />
                    )}
                  </View>
                </View>
              );
            })}
          </View>

          {/* Bottom CTAs */}
          <View style={styles.ctaContainer}>
            <Pressable
              onPress={handleNext}
              style={({ pressed }) => [
                styles.primaryButton,
                { 
                  borderRadius: responsive.borderRadius * 1.5,
                  opacity: pressed ? 0.9 : 1.0,
                  shadowColor: COLORS.shadowColor
                }
              ]}
            >
              <Text style={[styles.primaryButtonText, { fontSize: responsive.buttonTextSize }]}>
                {t('comparison.bringBuddy')}
              </Text>
            </Pressable>

            <Pressable
              onPress={handleNext}
              style={({ pressed }) => [
                styles.secondaryButton,
                { 
                  borderRadius: responsive.borderRadius * 1.5,
                  opacity: pressed ? 0.9 : 1.0,
                  shadowColor: COLORS.shadowColor
                }
              ]}
            >
              <Text style={[styles.secondaryButtonText, { fontSize: responsive.buttonTextSize }]}>
                {t('comparison.maybeLater')}
              </Text>
            </Pressable>
          </View>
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
    paddingVertical: 20,
    alignItems: 'center',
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
    marginBottom: 10,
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
  topIllustration: {
    width: '100%',
    marginBottom: 15,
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
    marginBottom: 25,
    lineHeight: 22,
  },
  tableContainer: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
    marginBottom: 30,
  },
  tableHeaderRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(39, 32, 97, 0.4)',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  featureColHeader: {
    width: '46%',
  },
  valColHeader: {
    width: '27%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerColText: {
    color: COLORS.white,
    fontFamily: 'Fredoka_600SemiBold',
    fontWeight: 'bold',
    fontSize: 13,
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  featureCol: {
    width: '46%',
    paddingLeft: 16,
  },
  featureText: {
    color: COLORS.white,
    fontFamily: 'Fredoka_400Regular',
    fontSize: 13,
  },
  valCol: {
    width: '27%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaContainer: {
    width: '100%',
    gap: 12,
  },
  primaryButton: {
    width: '100%',
    backgroundColor: COLORS.darkPurpleBtn,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },
  primaryButtonText: {
    color: COLORS.white,
    fontFamily: 'Fredoka_600SemiBold',
    fontWeight: 'bold',
  },
  secondaryButton: {
    width: '100%',
    backgroundColor: COLORS.white,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  secondaryButtonText: {
    color: COLORS.darkPurpleBtn,
    fontFamily: 'Fredoka_600SemiBold',
    fontWeight: 'bold',
  },
});
