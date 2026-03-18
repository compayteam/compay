# Build stage
FROM eclipse-temurin:17-jdk-focal AS build
WORKDIR /app
COPY . .
RUN ./gradlew :settlement-batch:bootJar --no-daemon

# Run stage
FROM eclipse-temurin:17-jre-focal
WORKDIR /app
COPY --from=build /app/settlement-batch/build/libs/*.jar app.jar

ENTRYPOINT ["java", "-jar", "app.jar"]
