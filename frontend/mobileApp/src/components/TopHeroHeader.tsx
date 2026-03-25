import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BellOffIcon, BellOnIcon } from '../assets/icons';

type TopHeroHeaderProps = {
  safeTopInset: number;
  hasUnreadNotification: boolean;
  onPressNotification: () => void;
};

export default function TopHeroHeader({
  safeTopInset,
  hasUnreadNotification,
  onPressNotification,
}: TopHeroHeaderProps) {
  return (
    <View
      style={[
        styles.topSection,
        {
          paddingTop: Math.max(safeTopInset, 16),
        },
      ]}
    >
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.greeting}>안녕하세요 👋</Text>
          <Text style={styles.userName}>김싸피</Text>
        </View>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={onPressNotification}
          style={styles.notificationButton}
        >
          {hasUnreadNotification ? (
            <BellOnIcon width={26} height={26} />
          ) : (
            <BellOffIcon width={26} height={26} />
          )}
        </TouchableOpacity>
      </View>

      <View pointerEvents="none" style={styles.heroLinesWrap}>
        {Array.from({ length: 11 }).map((_, index) => (
          <View
            key={`hero-line-${index}`}
            style={[
              styles.heroLine,
              {
                width: 640 + index * 52,
                height: 220 + index * 26,
                bottom: -142 - index * 14,
                opacity: Math.max(0.08, 0.26 - index * 0.015),
              },
            ]}
          />
        ))}
      </View>
      <View pointerEvents="none" style={styles.heroColorCurve} />
    </View>
  );
}

const styles = StyleSheet.create({
  topSection: {
    height: 320,
    backgroundColor: '#4182FE',
    paddingHorizontal: 24,
    overflow: 'hidden',
  },
  headerRow: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  greeting: {
    color: '#C7D7FE',
    fontSize: 14,
    fontWeight: '500',
  },
  userName: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    marginTop: 2,
  },
  pageTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    marginTop: 4,
  },
  notificationButton: {
    width: 46,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#6EA0FF',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  heroLinesWrap: {
    position: 'absolute',
    left: -220,
    right: -220,
    bottom: -8,
    height: 260,
  },
  heroLine: {
    position: 'absolute',
    left: '50%',
    transform: [{ translateX: -320 }],
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    backgroundColor: 'transparent',
  },
  heroColorCurve: {
    position: 'absolute',
    left: -100,
    right: -100,
    bottom: -138,
    height: 220,
    backgroundColor: '#EEEEEE',
    borderTopLeftRadius: 220,
    borderTopRightRadius: 220,
  },
});
