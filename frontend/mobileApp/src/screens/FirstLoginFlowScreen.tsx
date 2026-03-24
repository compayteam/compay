import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { passwordChanged } from '../store/slices/authSlice';
import PasswordChangeScreen from './PasswordChangeScreen';
import PinRegistrationScreen from './PinRegistrationScreen';
import CardRegistrationScreen from './CardRegistrationScreen';

export default function FirstLoginFlowScreen() {
  const [step, setStep] = useState(0);
  const dispatch = useDispatch();

  const handleNextStep = () => {
    if (step === 0) {
      setStep(1);
    } else if (step === 1) {
      setStep(2);
    } else {
      dispatch(passwordChanged());
    }
  };

  if (step === 0) {
    return <PasswordChangeScreen onSuccess={handleNextStep} />;
  }

  if (step === 1) {
    return <PinRegistrationScreen onSuccess={handleNextStep} />;
  }

  return <CardRegistrationScreen onSuccess={handleNextStep} />;
}
