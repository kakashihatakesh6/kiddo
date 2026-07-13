import React, { useState } from 'react';
import { StyleSheet, Text, View, Pressable, ScrollView, SafeAreaView, StatusBar, Image, useWindowDimensions } from 'react-native';
import { Play, Pause, SkipForward, SkipBack, Globe, RotateCcw, Volume2, Sparkles, Heart } from 'lucide-react-native';
import { useLocalization, Locale } from '../context/LocalizationContext';
import { useAppState } from '../context/AppContext';
import { COLORS, useResponsive } from '../styles/theme';

export default function LandingScreen({ navigation }: any) {
  const { locale, setLocale, t } = useLocalization();
  const { selectedPlush, hasToy, resetState } = useAppState();
  const responsive = useResponsive();
  const { width } = useWindowDimensions();

  // Interactive mock player state
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeStory, setActiveStory] = useState({
    titleKey: 'landing.story1',
    descKey: 'landing.story1Desc',
    duration: '08:45',
  });

  const stories = [
    { titleKey: 'landing.story1', descKey: 'landing.story1Desc', duration: '08:45' },
    { titleKey: 'landing.story2', descKey: 'landing.story2Desc', duration: '05:30' },
    { titleKey: 'landing.story3', descKey: 'landing.story3Desc', duration: '12:15' },
  ];

  const handleReset = () => {
    resetState();
    navigation.navigate('LanguageSelection');
  };

  const handleSelectStory = (story: typeof stories[0]) => {
    setActiveStory(story);
    setIsPlaying(true);
  };

  // Determine styling based on plush selection
  const isZeeZee = selectedPlush === 'zeezee';
  const isGuffy = selectedPlush === 'guffy';
  
  let headerBg = COLORS.primaryBg;
  let plushImage = null;
  let greeting = t('landing.generalWelcome');
  let secondaryGreeting = t('landing.welcomeBack');

  if (isZeeZee) {
    headerBg = COLORS.zeezeeBg;
    plushImage = require('../../assets/images/zeezee_.png');
    greeting = t('landing.readWithZeeZee');
    secondaryGreeting = t('landing.zeezeeSub');
  } else if (isGuffy) {
    headerBg = COLORS.guffyBg;
    plushImage = require('../../assets/images/guffy_.png');
    greeting = t('landing.playWithGuffy');
    secondaryGreeting = t('landing.guffySub');
  } else {
    plushImage = require('../../assets/images/Img2.png'); // Dual illustration fallback
    greeting = t('landing.buyToy');
    secondaryGreeting = t('landing.welcomeBack');
  }

  // Language buttons selector mapping
  const langSelectors: { code: Locale; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'pl', label: 'PL*' },
    { code: 'sr', label: 'SR' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={headerBg} />
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Dynamic Theme Banner Header */}
        <View style={[styles.dashboardHeader, { backgroundColor: headerBg, padding: responsive.padding }]}>
          <View style={styles.bannerRow}>
            {/* Greetings and Details */}
            <View style={styles.greetingTextContainer}>
              <View style={styles.badge}>
                <Sparkles size={12} color="#FFF" style={{ marginRight: 4 }} />
                <Text style={styles.badgeText}>{secondaryGreeting}</Text>
              </View>
              <Text style={[styles.mainGreeting, { fontSize: responsive.titleSize * 0.8 }]}>
                {greeting}
              </Text>
            </View>

            {/* Character Render */}
            {plushImage && (
              <Image 
                source={plushImage} 
                style={[
                  styles.plushCutout, 
                  { 
                    width: isZeeZee || isGuffy ? 130 : 160, 
                    height: isZeeZee || isGuffy ? 130 : 100 
                  }
                ]} 
                resizeMode="contain" 
              />
            )}
          </View>
        </View>

        {/* Dashboard Content */}
        <View style={[
          styles.contentSection, 
          { 
            paddingHorizontal: responsive.padding, 
            paddingBottom: responsive.padding * 2,
            marginTop: -responsive.borderRadius
          }
        ]}>
          <View style={[styles.innerContent, { maxWidth: responsive.isTablet ? 700 : '100%' }]}>
            
            {/* Section 1: Audio Story Player */}
            <View style={[styles.card, { borderRadius: responsive.borderRadius }]}>
              <View style={styles.playerHeader}>
                <Volume2 size={20} color={COLORS.primaryBg} />
                <Text style={styles.playerHeaderTitle}>{t('landing.nowPlaying')}</Text>
                <Heart size={18} color="#FF4b4b" fill="#FF4b4b" />
              </View>

              {/* Story Title */}
              <Text style={styles.playingTitle}>{t(activeStory.titleKey)}</Text>
              <Text style={styles.playingDesc}>{t(activeStory.descKey)}</Text>

              {/* Scrubber Bar */}
              <View style={styles.scrubberContainer}>
                <View style={styles.progressBarBg}>
                  <View style={[styles.progressBarFill, { width: isPlaying ? '45%' : '15%' }]} />
                </View>
                <View style={styles.timeRow}>
                  <Text style={styles.timeText}>{isPlaying ? '03:56' : '01:12'}</Text>
                  <Text style={styles.timeText}>{activeStory.duration}</Text>
                </View>
              </View>

              {/* Audio Controls */}
              <View style={styles.controlsRow}>
                <Pressable style={styles.controlBtn}>
                  <SkipBack size={24} color={COLORS.primaryBg} />
                </Pressable>
                
                <Pressable 
                  onPress={() => setIsPlaying(!isPlaying)}
                  style={[styles.playPauseBtn, { backgroundColor: COLORS.primaryBg }]}
                >
                  {isPlaying ? (
                    <Pause size={28} color="#FFF" fill="#FFF" />
                  ) : (
                    <Play size={28} color="#FFF" fill="#FFF" style={{ marginLeft: 4 }} />
                  )}
                </Pressable>

                <Pressable style={styles.controlBtn}>
                  <SkipForward size={24} color={COLORS.primaryBg} />
                </Pressable>
              </View>
            </View>

            {/* Section 2: Story List Selection */}
            <Text style={[styles.sectionTitle, { fontSize: responsive.subtitleSize }]}>
              {t('landing.storiesTitle')}
            </Text>

            <View style={styles.storyList}>
              {stories.map((story, idx) => {
                const isSelected = activeStory.titleKey === story.titleKey;
                return (
                  <Pressable
                    key={idx}
                    onPress={() => handleSelectStory(story)}
                    style={[
                      styles.storyCard,
                      { 
                        borderRadius: responsive.borderRadius,
                        borderColor: isSelected ? COLORS.primaryBg : 'rgba(0,0,0,0.06)',
                        borderWidth: isSelected ? 2 : 1
                      }
                    ]}
                  >
                    <View style={styles.storyCardLeft}>
                      <View style={[styles.playBadge, { backgroundColor: isSelected ? COLORS.primaryBg : '#F0EEFC' }]}>
                        {isSelected && isPlaying ? (
                          <Pause size={14} color="#FFF" fill="#FFF" />
                        ) : (
                          <Play size={14} color={isSelected ? '#FFF' : COLORS.primaryBg} fill={isSelected ? '#FFF' : COLORS.primaryBg} />
                        )}
                      </View>
                      <View style={styles.storyCardInfo}>
                        <Text style={[styles.storyCardTitle, { color: isSelected ? COLORS.primaryBg : COLORS.black }]}>
                          {t(story.titleKey)}
                        </Text>
                        <Text style={styles.storyCardDesc} numberOfLines={1}>{t(story.descKey)}</Text>
                      </View>
                    </View>
                    <Text style={styles.storyCardTime}>{story.duration}</Text>
                  </Pressable>
                );
              })}
            </View>

            {/* Section 3: Localization Settings inside the dashboard */}
            <View style={[styles.settingsCard, { borderRadius: responsive.borderRadius }]}>
              <View style={styles.settingsHeader}>
                <Globe size={18} color="#555" />
                <Text style={styles.settingsTitle}>{t('landing.changeLang')}</Text>
              </View>
              
              <View style={styles.langSelectorRow}>
                {langSelectors.map((lang) => {
                  const isActive = locale === lang.code;
                  return (
                    <Pressable
                      key={lang.code}
                      onPress={() => setLocale(lang.code)}
                      style={[
                        styles.langSelectorBtn,
                        { 
                          backgroundColor: isActive ? COLORS.primaryBg : '#FFF',
                          borderColor: isActive ? COLORS.primaryBg : '#DDD'
                        }
                      ]}
                    >
                      <Text style={[
                        styles.langSelectorLabel,
                        { color: isActive ? '#FFF' : '#333', fontWeight: isActive ? 'bold' : 'normal' }
                      ]}>
                        {lang.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* Restart Flow Button */}
            <Pressable
              onPress={handleReset}
              style={({ pressed }) => [
                styles.resetBtn,
                { 
                  borderRadius: responsive.borderRadius * 1.5,
                  opacity: pressed ? 0.9 : 1.0,
                  shadowColor: COLORS.shadowColor
                }
              ]}
            >
              <RotateCcw size={16} color={COLORS.white} style={{ marginRight: 8 }} />
              <Text style={styles.resetBtnText}>Restart Setup Flow</Text>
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
    backgroundColor: '#FAF9FF',
  },
  scrollContainer: {
    flexGrow: 1,
  },
  dashboardHeader: {
    paddingTop: 40,
    paddingBottom: 50,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  bannerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  greetingTextContainer: {
    flex: 1,
    paddingRight: 10,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: 'bold',
    fontFamily: 'Fredoka_600SemiBold',
  },
  mainGreeting: {
    color: COLORS.white,
    fontFamily: 'Fredoka_700Bold',
    fontWeight: 'bold',
    lineHeight: 28,
  },
  plushCutout: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  contentSection: {
    flex: 1,
    backgroundColor: '#FAF9FF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    alignItems: 'center',
  },
  innerContent: {
    width: '100%',
  },
  card: {
    backgroundColor: COLORS.white,
    padding: 20,
    shadowColor: 'rgba(0, 0, 0, 0.05)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.8,
    shadowRadius: 16,
    elevation: 6,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.02)',
  },
  playerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  playerHeaderTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8A86A8',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  playingTitle: {
    fontFamily: 'Fredoka_700Bold',
    fontWeight: 'bold',
    fontSize: 18,
    color: '#221F38',
    marginBottom: 6,
  },
  playingDesc: {
    fontFamily: 'Fredoka_400Regular',
    fontSize: 13,
    color: '#8A86A8',
    lineHeight: 18,
    marginBottom: 20,
  },
  scrubberContainer: {
    width: '100%',
    marginBottom: 20,
  },
  progressBarBg: {
    width: '100%',
    height: 6,
    backgroundColor: '#F0EEFC',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.primaryBg,
    borderRadius: 3,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeText: {
    fontSize: 11,
    color: '#8A86A8',
    fontWeight: '600',
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 28,
  },
  controlBtn: {
    padding: 10,
  },
  playPauseBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primaryBg,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  sectionTitle: {
    fontFamily: 'Fredoka_700Bold',
    fontWeight: 'bold',
    color: '#221F38',
    marginBottom: 14,
    paddingLeft: 4,
  },
  storyList: {
    width: '100%',
    gap: 12,
    marginBottom: 25,
  },
  storyCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    paddingVertical: 14,
    paddingHorizontal: 16,
    shadowColor: 'rgba(0, 0, 0, 0.02)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 2,
  },
  storyCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  playBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  storyCardInfo: {
    flex: 1,
    paddingRight: 8,
  },
  storyCardTitle: {
    fontFamily: 'Fredoka_600SemiBold',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  storyCardDesc: {
    fontFamily: 'Fredoka_400Regular',
    fontSize: 11,
    color: '#8A86A8',
  },
  storyCardTime: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8A86A8',
  },
  settingsCard: {
    backgroundColor: COLORS.white,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
    marginBottom: 30,
  },
  settingsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 6,
  },
  settingsTitle: {
    fontFamily: 'Fredoka_600SemiBold',
    fontWeight: 'bold',
    fontSize: 14,
    color: '#333',
  },
  langSelectorRow: {
    flexDirection: 'row',
    gap: 12,
  },
  langSelectorBtn: {
    flex: 1,
    paddingVertical: 10,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  langSelectorLabel: {
    fontSize: 13,
    fontFamily: 'Fredoka_600SemiBold',
  },
  resetBtn: {
    width: '100%',
    backgroundColor: COLORS.darkPurpleBtn,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  resetBtnText: {
    color: COLORS.white,
    fontFamily: 'Fredoka_600SemiBold',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
