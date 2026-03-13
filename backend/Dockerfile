# 1. 빌드 스테이지
FROM eclipse-temurin:21-jdk-jammy AS build
WORKDIR /app
# gradle 복사 및 권한 부여
COPY gradlew .
COPY gradle gradle
COPY build.gradle .
COPY settings.gradle .
RUN chmod +x ./gradlew
# 의존성 먼저 다운로드 (캐싱 활용)
RUN ./gradlew dependencies --no-daemon

# 소스 복사 및 빌드
COPY src src
RUN ./gradlew clean build -x test --no-daemon

# 2. 실행 스테이지
FROM eclipse-temurin:21-jdk-jammy
WORKDIR /app
# 프로젝트 파일명을 직접 지정하는 방식
COPY --from=build /app/build/libs/compay-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]