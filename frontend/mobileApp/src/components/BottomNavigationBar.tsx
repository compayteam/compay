import React from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  HomeIcon,
  HomeSelectedIcon,
  MypageIcon,
  MypageSelectedIcon,
  ScanIcon,
} from '../assets/icons';

type TabKey = 'home' | 'mypage' | 'none';

type BottomNavigationBarProps = {
  activeTab?: TabKey;
  qrActive?: boolean;
  onPressHome?: () => void;
  onPressScan?: () => void;
  onPressMypage?: () => void;
};

const COLORS = {
  active: '#4182FE',
  inactive: '#667085',
  background: '#FBFBFC',
} as const;

function getBottomNavPath(width: number, height: number) {
  const corner = 28;
  const notchHalf = 75;
  const notchDepth = 55;
  const notchInset = 40;
  const notchCenterPull = 60;
  const center = width / 2;

  return [
    `M 0 ${corner}`,
    `Q 0 0 ${corner} 0`,
    `L ${center - notchHalf} 0`,
    `C ${center - notchHalf + notchInset} 0 ${
      center - notchCenterPull
    } ${notchDepth} ${center} ${notchDepth}`,
    `C ${center + notchCenterPull} ${notchDepth} ${
      center + notchHalf - notchInset
    } 0 ${center + notchHalf} 0`,
    `L ${width - corner} 0`,
    `Q ${width} 0 ${width} ${corner}`,
    `L ${width} ${height}`,
    `L 0 ${height}`,
    'Z',
  ].join(' ');
}

function NavItem({
  active,
  onPress,
  children,
}: {
  active: boolean;
  onPress?: () => void;
  children: React.ReactNode;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={styles.navItem}
    >
      {children}
      {active ? <View style={styles.navIndicator} /> : null}
    </TouchableOpacity>
  );
}

export default function BottomNavigationBar({
  activeTab = 'home',
  qrActive = false,
  onPressHome,
  onPressScan,
  onPressMypage,
}: BottomNavigationBarProps) {
  const iconTransition = React.useRef(
    new Animated.Value(qrActive ? 1 : 0),
  ).current;
  const safeAreaInsets = useSafeAreaInsets();
  const { width: screenWidth } = useWindowDimensions();
  const bottomPadding = Math.max(safeAreaInsets.bottom, 10);
  const navHeight = 76 + bottomPadding;

  const isHomeActive = activeTab === 'home';
  const isMypageActive = activeTab === 'mypage';
  const isQrActive = qrActive;

  React.useEffect(() => {
    Animated.timing(iconTransition, {
      toValue: isQrActive ? 1 : 0,
      duration: 280,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [iconTransition, isQrActive]);

  const scanIconAnimatedStyle = {
    opacity: iconTransition.interpolate({
      inputRange: [0, 1],
      outputRange: [1, 0],
    }),
    transform: [
      {
        rotate: iconTransition.interpolate({
          inputRange: [0, 1],
          outputRange: ['0deg', '120deg'],
        }),
      },
      {
        scale: iconTransition.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 0.72],
        }),
      },
    ],
  };

  const closeIconAnimatedStyle = {
    opacity: iconTransition,
    transform: [
      {
        rotate: iconTransition.interpolate({
          inputRange: [0, 1],
          outputRange: ['-110deg', '0deg'],
        }),
      },
      {
        scale: iconTransition.interpolate({
          inputRange: [0, 1],
          outputRange: [0.5, 1],
        }),
      },
    ],
  };

  return (
    <View
      style={[
        styles.bottomNav,
        {
          paddingBottom: bottomPadding,
          height: navHeight,
        },
      ]}
    >
      <Svg
        pointerEvents="none"
        width={screenWidth}
        height={navHeight}
        style={styles.bottomNavShape}
      >
        <Path
          d={getBottomNavPath(screenWidth, navHeight)}
          fill={COLORS.background}
        />
      </Svg>

      <View style={styles.bottomNavContent}>
        <View style={styles.sideSlot}>
          <NavItem active={isHomeActive} onPress={onPressHome}>
            {isHomeActive ? (
              <HomeSelectedIcon width={30} height={30} />
            ) : (
              <HomeIcon width={30} height={30} color={COLORS.inactive} />
            )}
          </NavItem>
        </View>

        <View style={styles.centerSlot}>
          <View
            style={[
              styles.qrButtonWrap,
              isQrActive && styles.qrButtonWrapActive,
            ]}
          >
            <View
              style={[styles.qrShadow, isQrActive && styles.qrShadowActive]}
            />
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={onPressScan}
              style={[styles.qrButton, isQrActive && styles.qrButtonActive]}
            >
              <View style={styles.qrIconStack}>
                <Animated.View
                  style={[styles.qrIconLayer, scanIconAnimatedStyle]}
                >
                  <ScanIcon width={46} height={46} />
                </Animated.View>
                <Animated.View
                  style={[styles.qrIconLayer, closeIconAnimatedStyle]}
                >
                  <View style={styles.closeIconLineBase} />
                  <View
                    style={[
                      styles.closeIconLineBase,
                      styles.closeIconLineCross,
                    ]}
                  />
                </Animated.View>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.sideSlot}>
          <NavItem active={isMypageActive} onPress={onPressMypage}>
            {isMypageActive ? (
              <MypageSelectedIcon width={30} height={30} />
            ) : (
              <MypageIcon width={30} height={30} color={COLORS.inactive} />
            )}
          </NavItem>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bottomNav: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'transparent',
    overflow: 'visible',
  },
  bottomNavShape: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    zIndex: 1,
  },
  bottomNavContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    zIndex: 2,
  },
  sideSlot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerSlot: {
    width: 92,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navItem: {
    width: 42,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15,
  },
  navIndicator: {
    width: 42,
    height: 4,
    marginTop: 8,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    backgroundColor: COLORS.active,
  },
  qrButtonWrap: {
    width: 84,
    height: 84,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -70,
    zIndex: 4,
  },
  qrButtonWrapActive: {
    marginTop: -78,
  },
  qrShadow: {
    position: 'absolute',
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: 'rgba(65,130,254,0.2)',
  },
  qrShadowActive: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(65,130,254,0.3)',
  },
  qrButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.active,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrIconStack: {
    width: 46,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrIconLayer: {
    position: 'absolute',
    width: 46,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeIconLineBase: {
    position: 'absolute',
    width: 24,
    height: 3,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    transform: [{ rotate: '45deg' }],
  },
  closeIconLineCross: {
    transform: [{ rotate: '-45deg' }],
  },
  qrButtonActive: {
    width: 84,
    height: 84,
    borderRadius: 42,
    shadowColor: '#4182FE',
    shadowOpacity: 0.24,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    elevation: 8,
  },
});
