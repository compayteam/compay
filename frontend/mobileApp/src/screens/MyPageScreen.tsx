import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { setBiometricEnabled, logout } from '../store/slices/authSlice';
import biometricService from '../services/biometricService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getPersonalCards, CardInfo } from '../services/cardApi';
import { setHasRegisteredCard } from '../store/slices/authSlice';

export default function MyPageScreen() {
  const dispatch = useDispatch();
  const { employeeId, loginId, name, companyName, departmentName, isBiometricEnabled } = useSelector((state: RootState) => state.auth);
  const [activeCard, setActiveCard] = React.useState<CardInfo | null>(null);

  const fetchActiveCard = React.useCallback(async () => {
    try {
      const response = await getPersonalCards();
      const active = response.cards.find(c => c.isActive);
      setActiveCard(active || null);
    } catch (error) {
      console.error('Failed to fetch active card:', error);
    }
  }, []);

  React.useEffect(() => {
    fetchActiveCard();
  }, [fetchActiveCard]);

  const handleChangeCard = () => {
    Alert.alert('카드 변경', '새로운 개인 카드를 등록하시겠습니까? 기존 카드는 더 이상 사용할 수 없게 됩니다.', [
      { text: '취소', style: 'cancel' },
      { text: '확인', onPress: () => dispatch(setHasRegisteredCard(false)) },
    ]);
  };

  const handleToggleBiometric = async (value: boolean) => {
    if (value) {
      try {
        const { available, biometryType } = await biometricService.getBiometricStatus();
        if (!available || !biometryType) {
          Alert.alert('오류', '이 기기에서는 생체 인증을 사용할 수 없습니다.');
          return;
        }

        const { keysExist } = await biometricService.getBiometricStatus();
        if (!keysExist) {
          if (employeeId) {
            await biometricService.registerBiometrics(employeeId);
            dispatch(setBiometricEnabled(true));
            await AsyncStorage.setItem('isBiometricEnabled', 'true');
            Alert.alert('성공', '생체 인증이 활성화되었습니다.');
          }
        } else {
          dispatch(setBiometricEnabled(true));
          await AsyncStorage.setItem('isBiometricEnabled', 'true');
        }
      } catch (error) {
        console.error('Failed to enable biometrics:', error);
        Alert.alert('오류', '생체 인증 활성화 중 문제가 발생했습니다.');
      }
    } else {
      dispatch(setBiometricEnabled(false));
      await AsyncStorage.setItem('isBiometricEnabled', 'false');
    }
  };

  const performLogout = async () => {
    try {
      await AsyncStorage.removeItem('accessToken');
    } catch (e) {
      console.warn('AsyncStorage removeItem failed:', e);
    }
    dispatch(logout());
  };

  const handleLogout = () => {
    Alert.alert('로그아웃', '정말 로그아웃 하시겠습니까?', [
      { text: '취소', style: 'cancel' },
      { text: '확인', onPress: performLogout },
    ]);
  };

  return (
    <View style={styles.card}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Profile Section */}
        <View style={styles.profileBox}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{(name || loginId)?.charAt(0).toUpperCase() || 'U'}</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{name || loginId || 'User'}</Text>
            <Text style={styles.userId}>{companyName} - {departmentName}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Card Section */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>카드 관리</Text>
          <View style={styles.settingItem}>
            <View style={styles.settingTextCol}>
              <Text style={styles.settingTitle}>내 개인 카드</Text>
              <Text style={styles.settingDesc}>
                {activeCard 
                  ? `${activeCard.cardName} (${activeCard.maskedCardNumber})`
                  : '등록된 카드가 없습니다.'}
              </Text>
            </View>
            <TouchableOpacity 
              style={styles.changeAction} 
              onPress={handleChangeCard}
            >
              <Text style={styles.changeActionText}>변경</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Settings Section */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>보안 설정</Text>
          <View style={styles.settingItem}>
            <View style={styles.settingTextCol}>
              <Text style={styles.settingTitle}>생체 인증 사용</Text>
              <Text style={styles.settingDesc}>지문으로 간편하게 QR을 생성합니다.</Text>
            </View>
            <Switch
              value={isBiometricEnabled}
              onValueChange={handleToggleBiometric}
              trackColor={{ false: '#D1D5DB', true: 'rgba(255, 220, 22, 0.4)' }}
              thumbColor={isBiometricEnabled ? '#FFDC16' : '#F3F4F6'}
            />
          </View>
        </View>

        <View style={styles.divider} />

        {/* Info Section */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>앱 정보</Text>
          <View style={styles.settingItem}>
            <Text style={styles.settingTitle}>버전 정보</Text>
            <Text style={styles.versionValue}>v1.0.0</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>로그아웃</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const COLORS = {
  bg: '#EEEEEE',
  cardBg: '#FFFFFF',
  primary: '#4182FE',
  text: '#101828',
  subText: '#667085',
  divider: '#EAECF0',
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: COLORS.cardBg,
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
    shadowColor: 'rgba(96,96,98,1)',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.5,
    shadowRadius: 2,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 20,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  profileBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    marginBottom: 10,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
  },
  userId: {
    fontSize: 14,
    color: COLORS.subText,
    marginTop: 2,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.divider,
    marginVertical: 16,
  },
  section: {
    marginBottom: 10,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.subText,
    marginBottom: 12,
    textTransform: 'uppercase',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 50,
  },
  settingTextCol: {
    flex: 1,
    marginRight: 10,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  settingDesc: {
    fontSize: 13,
    color: COLORS.subText,
    marginTop: 2,
    fontWeight: '500',
  },
  versionValue: {
    fontSize: 14,
    color: COLORS.subText,
    fontWeight: '600',
  },
  changeAction: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
  },
  changeActionText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },
  logoutButton: {
    marginTop: 40,
    height: 52,
    borderRadius: 12,
    backgroundColor: '#FFF1F1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F04438',
  },
});
