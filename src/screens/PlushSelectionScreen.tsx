import React from 'react';
import { StyleSheet, Text, View, Pressable, ScrollView, SafeAreaView, StatusBar, Image } from 'react-native';
import { useLocalization } from '../context/LocalizationContext';
import { useAppState, PlushType } from '../context/AppContext';
import { COLORS, useResponsive } from '../styles/theme';

export default function PlushSelectionScreen({ navigation }: any) {
  const { t } = useLocalization();
  const { selectedPlush, setSelectedPlush } = useAppState();
  const responsive = useResponsive();

  const handleNext = () => {
    // If nothing selected, select ZeeZee by default to ensure progress
    if (!selectedPlush) {
      setSelectedPlush('zeezee');
    }
    navigation.navigate('ParentalGate');
  };

  const handleSelect = (plush: PlushType) => {
    setSelectedPlush(plush);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryBg} />
      <ScrollView 
        contentContainerStyle={[styles.scrollContainer, { paddingHorizontal: responsive.padding }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.mainContainer, { maxWidth: responsive.isTablet ? 750 : '100%' }]}>
          {/* Header */}
          <View style={styles.headerRow}>
            <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
              <Text style={styles.backText}>← {t('landing.back')}</Text>
            </Pressable>
            <Text style={styles.screenIndicator}>Screen 4</Text>
          </View>

          {/* Titles */}
          <Text style={[styles.title, { fontSize: responsive.titleSize }]}>
            {t('plushSelection.title')}
          </Text>
          <Text style={[styles.subtitle, { fontSize: responsive.subtitleSize, marginBottom: responsive.margin * 1.5 }]}>
            {t('plushSelection.subtitle')}
          </Text>

          {/* Selection Cards Container (Side-by-side in landscape, stacked in portrait) */}
          <View style={[
            styles.cardsContainer, 
            { 
              flexDirection: responsive.isLandscape ? 'row' : 'column',
              gap: responsive.isTablet ? 24 : 16
            }
          ]}>
            {/* ZeeZee Card */}
            <Pressable
              onPress={() => handleSelect('zeezee')}
              style={({ pressed }) => [
                styles.plushCard,
                { 
                  borderColor: selectedPlush === 'zeezee' ? COLORS.activeBorder : 'transparent',
                  borderRadius: responsive.borderRadius,
                  flex: responsive.isLandscape ? 1 : undefined,
                  opacity: pressed ? 0.95 : 1
                }
              ]}
            >
              <Image 
                source={require('../../assets/images/zeezee_full.png')}
                style={[
                  styles.cardImage,
                  { 
                    borderRadius: responsive.borderRadius - 3,
                    height: responsive.isLandscape ? responsive.height * 0.38 : 180
                  }
                ]}
                resizeMode="cover"
              />
            </Pressable>

            {/* Guffy Card */}
            <Pressable
              onPress={() => handleSelect('guffy')}
              style={({ pressed }) => [
                styles.plushCard,
                { 
                  borderColor: selectedPlush === 'guffy' ? COLORS.activeBorder : 'transparent',
                  borderRadius: responsive.borderRadius,
                  flex: responsive.isLandscape ? 1 : undefined,
                  opacity: pressed ? 0.95 : 1
                }
              ]}
            >
              <Image 
                source={require('../../assets/images/guffy_full.png')}
                style={[
                  styles.cardImage,
                  { 
                    borderRadius: responsive.borderRadius - 3,
                    height: responsive.isLandscape ? responsive.height * 0.38 : 180
                  }
                ]}
                resizeMode="cover"
              />
            </Pressable>
          </View>

          {/* Next Button */}
          <Pressable
            onPress={handleNext}
            style={({ pressed }) => [
              styles.nextButton,
              { 
                borderRadius: responsive.borderRadius * 1.5,
                opacity: pressed ? 0.9 : 1.0,
                marginTop: responsive.margin * 2,
                shadowColor: COLORS.shadowColor
              }
            ]}
          >
            <Text style={[styles.nextText, { fontSize: responsive.buttonTextSize }]}>
              {t('plushSelection.next')}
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
    marginBottom: 20,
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
  cardsContainer: {
    width: '100%',
  },
  plushCard: {
    borderWidth: 4.5,
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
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
  },
  nextText: {
    color: COLORS.white,
    fontFamily: 'Fredoka_600SemiBold',
    fontWeight: 'bold',
  },
});
