import React from 'react';
import { StyleSheet, Text, View, Pressable, ScrollView, SafeAreaView, StatusBar, Image } from 'react-native';
import { useLocalization } from '../context/LocalizationContext';
import { useAppState } from '../context/AppContext';
import { COLORS, useResponsive } from '../styles/theme';

export default function WelcomeScreen({ navigation }: any) {
  const { t } = useLocalization();
  const { setHasToy } = useAppState();
  const responsive = useResponsive();

  const handleYes = () => {
    setHasToy(true);
    navigation.navigate('PlushSelection');
  };

  const handleNo = () => {
    setHasToy(false);
    navigation.navigate('Comparison');
  };

  // Determine which image to load based on orientation
  const illustration = responsive.isLandscape
    ? require('../../assets/images/Img2.png')
    : require('../../assets/images/Img1.png');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryBg} />
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Image Section */}
        <View style={[
          styles.imageContainer, 
          { height: responsive.isLandscape ? responsive.height * 0.45 : responsive.height * 0.4 }
        ]}>
          <Image 
            source={illustration}
            style={styles.illustrationImage}
            resizeMode="cover"
          />
          {/* Back Navigation & Screen Indicator Overlay */}
          <View style={[styles.headerOverlay, { paddingHorizontal: responsive.padding }]}>
            <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
              <Text style={styles.backButtonText}>← {t('landing.back')}</Text>
            </Pressable>
            <Text style={styles.screenIndicator}>Screen 2</Text>
          </View>
        </View>

        {/* Text and Actions Section */}
        <View style={[
          styles.contentContainer,
          { 
            paddingHorizontal: responsive.padding,
            paddingBottom: responsive.padding * 1.5,
          }
        ]}>
          <View style={[styles.innerContent, { maxWidth: responsive.isTablet ? 600 : '100%' }]}>
            {/* Heading */}
            <Text style={[styles.title, { fontSize: responsive.titleSize, marginTop: responsive.margin }]}>
              {t('welcome.title')}
            </Text>
            
            {/* Subheading */}
            <Text style={[styles.subtitle, { fontSize: responsive.subtitleSize, marginBottom: responsive.margin * 1.8 }]}>
              {t('welcome.subtitle')}
            </Text>

            {/* CTAs */}
            <View style={styles.buttonContainer}>
              <Pressable
                onPress={handleYes}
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
                  {t('welcome.yesCTA')}
                </Text>
              </Pressable>

              <Pressable
                onPress={handleNo}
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
                  {t('welcome.noCTA')}
                </Text>
              </Pressable>
            </View>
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
    backgroundColor: COLORS.primaryBg,
  },
  imageContainer: {
    width: '100%',
    position: 'relative',
  },
  illustrationImage: {
    width: '100%',
    height: '100%',
  },
  headerOverlay: {
    position: 'absolute',
    top: 20,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  backButtonText: {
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
  contentContainer: {
    flex: 1,
    alignItems: 'center',
  },
  innerContent: {
    width: '100%',
    alignItems: 'center',
  },
  title: {
    color: COLORS.white,
    fontFamily: 'Fredoka_700Bold',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontFamily: 'Fredoka_400Regular',
    textAlign: 'center',
    lineHeight: 24,
  },
  buttonContainer: {
    width: '100%',
    gap: 16,
  },
  primaryButton: {
    width: '100%',
    backgroundColor: COLORS.darkPurpleBtn,
    paddingVertical: 18,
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
    paddingVertical: 18,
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
