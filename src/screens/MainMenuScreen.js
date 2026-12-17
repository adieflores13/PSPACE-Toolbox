import React from 'react';
import { Alert, Linking } from 'react-native';
import { Screen, Section, NavRow } from '../components/ui';

const PRIVACY_POLICY_URL = 'https://pspace.app/toolbox/privacy';

async function openPrivacyPolicy() {
  try {
    await Linking.openURL(PRIVACY_POLICY_URL);
  } catch {
    Alert.alert('Unable to open privacy policy', `Visit ${PRIVACY_POLICY_URL} in your browser.`);
  }
}

// Most-used tools first; the rest in a second group. No extra copy.
const GROUPS = [
  [
    { title: 'METAR / TAF', screen: 'MetarTaf', icon: 'weather-partly-cloudy' },
    { title: 'Wind Component', screen: 'WindComponent', icon: 'weather-windy' },
    { title: 'Wind Corrected Heading', screen: 'WindCorrectedHeadings', icon: 'compass-outline' },
    { title: 'Altitudes', screen: 'AltitudesHeights', icon: 'altimeter' },
    { title: 'Air Speeds', screen: 'AirSpeeds', icon: 'speedometer' },
  ],
  [
    { title: 'Gradient and Rate', screen: 'ClimbDescent', icon: 'slope-uphill' },
    { title: 'Unit Conversions', screen: 'UnitConversions', icon: 'swap-horizontal' },
  ],
];

export default function MainMenuScreen({ navigation }) {
  return (
    <Screen>
      {GROUPS.map((items, i) => (
        <Section key={i} inset={58}>
          {items.map((item) => (
            <NavRow key={item.screen} icon={item.icon} title={item.title} onPress={() => navigation.navigate(item.screen)} />
          ))}
        </Section>
      ))}
      <Section>
        <NavRow icon="shield-lock-outline" title="Privacy Policy" external onPress={openPrivacyPolicy} />
      </Section>
    </Screen>
  );
}

