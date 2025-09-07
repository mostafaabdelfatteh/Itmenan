import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ size = 'medium', showText = true }) => {
  const getSize = () => {
    switch (size) {
      case 'small': return 30;
      case 'large': return 80;
      default: return 50;
    }
  };

  const getTextSize = () => {
    switch (size) {
      case 'small': return 16;
      case 'large': return 32;
      default: return 24;
    }
  };

  return (
    <View style={styles.container}>
      <View style={[styles.logoContainer, { width: getSize(), height: getSize() }]}>
        {/* القلب مع علامة الصح */}
        <View style={styles.heartContainer}>
          <View style={styles.heartShape}>
            <View style={styles.checkmark}>
              <View style={styles.checkmarkLine1} />
              <View style={styles.checkmarkLine2} />
            </View>
          </View>
        </View>
      </View>
      {showText && (
        <Text style={[styles.logoText, { fontSize: getTextSize() }]}>
          اطمئنان
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  heartContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartShape: {
    width: '80%',
    height: '80%',
    backgroundColor: '#20B2AA', // لون تيل/أخضر مائل للأزرق
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#20B2AA',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    transform: [{ rotate: '45deg' }],
  },
  checkmark: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-45deg' }],
  },
  checkmarkLine1: {
    width: 8,
    height: 3,
    backgroundColor: '#ffffff',
    borderRadius: 2,
    transform: [{ rotate: '45deg' }],
    marginBottom: -1,
  },
  checkmarkLine2: {
    width: 12,
    height: 3,
    backgroundColor: '#ffffff',
    borderRadius: 2,
    transform: [{ rotate: '-45deg' }],
  },
  logoText: {
    fontWeight: 'bold',
    color: '#2F4F4F', // لون أخضر داكن
    textAlign: 'center',
  },
});
