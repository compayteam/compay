# 모바일 앱 (React Native)

이 프로젝트는 [`@react-native-community/cli`](https://github.com/react-native-community/cli)를 사용하여 생성된 [**React Native**](https://reactnative.dev) 프로젝트입니다.

## 시작하기

> **필수 개발 환경 (Android 기준 최적화 환경)**:
> 실제 프로젝트가 타겟팅하는 안정적인 환경 빌드를 위해 아래의 설정이 완료되어 있어야 합니다.
> - **IDE**: Android Studio
> - **Java JDK**: JDK 17 설치 및 `JAVA_HOME` 설정 필수 (버전 불일치 시 빌드 에러 발생)
> - **SDK Platforms**: Android 15.0 ("VanillaIceCream") - API Level 35 (안정성을 위해 35 권장)
> - **SDK Tools**: Android SDK Command-line Tools (latest), Android SDK Platform-Tools, Android Emulator
> - **Virtual Device**: Pixel 9
> - **환경 변수 (`ANDROID_HOME`) 설정**:
>   - **Windows**: `ANDROID_HOME`을 만들고 값으로 `C:\Users\[본인PC이름]\AppData\Local\Android\Sdk` 입력. 그 다음 `Path` 변수를 편집하여 `%ANDROID_HOME%\emulator`(avd) 그리고 `%ANDROID_HOME%\platform-tools`(adb) 두 개를 새로 추가합니다.
>   
> 상세 설정은 [React Native 환경 설정 가이드](https://reactnative.dev/docs/set-up-your-environment)를 참고하세요.

### 1단계: Metro 서버 실행

가장 먼저 React Native의 JavaScript 빌드 도구인 **Metro**를 실행해야 합니다. 프로젝트 루트 디렉토리에서 다음 명령어를 실행하세요:

```sh
npm start
```

### 2단계: 앱 빌드 및 실행

Metro 서버가 실행된 상태에서 새로운 터미널을 열고, 다음 명령어를 사용하여 Android 앱을 빌드하고 실행합니다:

#### Android

```sh
npm run android
```

모든 설정이 완료되었다면 해당 시뮬레이터 또는 연결된 기기에서 앱이 실행되는 것을 확인할 수 있습니다. (Android Studio나 Xcode에서 직접 실행할 수도 있습니다.)

### 3단계: 코드 수정하기

이제 앱을 성공적으로 실행했으니, 코드를 수정해 보세요!

원하는 에디터에서 `App.tsx`를 열고 변경사항을 저장하면, [Fast Refresh](https://reactnative.dev/docs/fast-refresh) 기능에 의해 앱이 자동으로 업데이트됩니다.


## 주요 기술 스택
- **Framework**: React Native
- **Language**: TypeScript
- **State Management**: Redux Toolkit & React-Redux

앱 내 상태 관리는 `src/store`에서 Redux로 구성되어 있으며, 전역 상태를 필요로 하는 기능 개발 시 `useAppDispatch`와 `useAppSelector` 훅을 사용해 주세요.
