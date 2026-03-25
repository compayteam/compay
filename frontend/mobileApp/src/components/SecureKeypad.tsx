import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';

interface SecureKeypadProps {
  onKeyPress: (value: string) => void;
  onBackspace: () => void;
  shuffle?: boolean; // 숫자를 랜덤으로 섞을지 여부
  resetTrigger?: number; // 외부에서 패드를 다시 섞고 싶을 때 사용하는 트리거
  theme?: 'blue' | 'light';
}

// 배열을 무작위로 섞는 함수 (Fisher-Yates 알고리즘)
const shuffleArray = (array: string[]) => {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
};

export default function SecureKeypad({
  onKeyPress,
  onBackspace,
  shuffle = true,
  resetTrigger = 0,
  theme = 'blue'
}: SecureKeypadProps) {
  const [keys, setKeys] = useState<string[]>([]);

  useEffect(() => {
    // 0부터 9까지의 문자열 배열 생성
    const numbers = Array.from({ length: 10 }, (_, i) => i.toString());
    const shuffledNumbers = shuffle ? shuffleArray(numbers) : numbers;

    // 키패드는 총 12칸 (4x3). 10개의 숫자와 비어있는 칸 1개, 백스페이스 1개로 구성.
    // 일반적인 배열: 123 / 456 / 789 / (빈칸) 0 (백스페이스)
    // 섞인 숫자를 차례대로 배치하고, 10번째 인덱스는 빈칸, 11번째는 마지막 숫자, 12번째는 백스페이스로 구성.
    const layout = [
      shuffledNumbers[0], shuffledNumbers[1], shuffledNumbers[2],
      shuffledNumbers[3], shuffledNumbers[4], shuffledNumbers[5],
      shuffledNumbers[6], shuffledNumbers[7], shuffledNumbers[8],
      '', shuffledNumbers[9], 'backspace'
    ];

    setKeys(layout);
  }, [shuffle, resetTrigger]);

  const handlePress = (key: string) => {
    if (key === 'backspace') {
      onBackspace();
    } else if (key !== '') {
      onKeyPress(key);
    }
  };

  const isLight = theme === 'light';

  return (
    <View style={[styles.container, isLight && styles.containerLight]}>
      {keys.map((key, index) => (
        <TouchableOpacity
          key={index}
          style={styles.keyButton}
          onPress={() => handlePress(key)}
          disabled={key === ''}
          activeOpacity={0.6}
        >
          {key === 'backspace' ? (
            <Text style={[styles.specialKeyText, isLight && styles.specialKeyTextLight]}>⌫</Text>
          ) : key === '' ? null : (
            <Text style={[styles.keyText, isLight && styles.keyTextLight]}>{key}</Text>
          )}
        </TouchableOpacity>
      ))}
    </View>
  );
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: '#4182FE',
    width: '100%',
    paddingTop: 16,
    paddingBottom: 24,
  },
  containerLight: {
    backgroundColor: 'transparent',
    paddingTop: 8,
    paddingBottom: 8,
  },
  keyButton: {
    width: '33.33%',
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  keyText: {
    fontSize: 26,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  keyTextLight: {
    color: '#101828',
  },
  specialKeyText: {
    fontSize: 22,
    fontWeight: '500',
    color: '#E0E7FF',
  },
  specialKeyTextLight: {
    color: '#475467',
  },
});
