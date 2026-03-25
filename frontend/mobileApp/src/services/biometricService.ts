import ReactNativeBiometrics from 'react-native-biometrics';
import DeviceInfo from 'react-native-device-info';
import axiosInstance from '../api/axiosInstance';

const rnBiometrics = new ReactNativeBiometrics();

export interface BiometricStatus {
  available: boolean;
  biometryType?: 'Biometrics' | 'FaceID' | 'TouchID';
  keysExist: boolean;
}

export const getBiometricStatus = async (): Promise<BiometricStatus> => {
  const { available, biometryType } = await rnBiometrics.isSensorAvailable();
  const { keysExist } = await rnBiometrics.biometricKeysExist();

  return {
    available,
    biometryType,
    keysExist,
  };
};

export const registerBiometrics = async (employeeId: string | number): Promise<boolean> => {
  try {
    const { available } = await rnBiometrics.isSensorAvailable();
    if (!available) {
      throw new Error('Biometric sensor not available');
    }

    const { publicKey } = await rnBiometrics.createKeys();
    const deviceId = await DeviceInfo.getUniqueId();
    const deviceName = await DeviceInfo.getDeviceName();

    await axiosInstance.post(`/auth/passkeys/biometric?employeeId=${employeeId}`, {
      type: 'BIOMETRIC',
      deviceId: deviceId,
      credentialId: publicKey,
      deviceName: deviceName,
    });

    return true;
  } catch (error) {
    console.error('Biometric Registration Error:', error);
    throw error;
  }
};

export const createSignature = async (challenge: string): Promise<string | null> => {
  try {
    const { success, signature } = await rnBiometrics.createSignature({
      promptMessage: '지문 센서에 손가락을 올려주세요',
      cancelButtonText: 'CANCEL',
      androidPromptTitle: '지문 센서에 손가락을 올려주세요',
      androidPromptSubtitle: ' ',
      androidPromptDescription: ' ',
      payload: challenge,
    });

    if (success && signature) {
      return signature;
    }
    return null;
  } catch (error) {
    console.error('Biometric Signature Error:', error);
    throw error;
  }
};

export default {
  getBiometricStatus,
  registerBiometrics,
  createSignature,
};
