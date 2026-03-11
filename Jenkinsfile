pipeline {
    agent any

    environment {
        DOCKER_HUB_ID = 'shyunnnn'
        BE_IMAGE = "${DOCKER_HUB_ID}/compay-backend:latest"
        FE_IMAGE = "${DOCKER_HUB_ID}/compay-frontend:latest"
        MATTERMOST_HOOK = "https://meeting.ssafy.com/hooks/889fjdn1xiy8fye4uhwpcmdpwh"
    }

    stages {
        stage('1. 소스 코드 가져오기') {
            steps {
                checkout scm
            }
        }

        stage('2. Docker 이미지 빌드 & 푸시') {
            // when { branch 'master' }
            // when { branch 'build/infra-cicd-test' }
            // when { branch pattern: "**/build/infra-cicd-test", comparator: "ANT" }
            steps {
                script {
                    docker.withRegistry('https://index.docker.io/v1/', 'jenkins-token') {
                        echo "Backend 이미지 빌드 & 푸시 중..."
                        dir('backend') {
                            sh "docker build --platform linux/amd64 -t ${BE_IMAGE} ."
                            sh "docker push ${BE_IMAGE}"
                        }
                        
                        echo "Frontend 이미지 빌드 & 푸시 중..."
                        dir('frontend/admin-web') {
                            sh "docker build --platform linux/amd64 -t ${FE_IMAGE} ."
                            sh "docker push ${FE_IMAGE}"
                        }
                    }
                }
            }
        }

        stage('3. 배포') {
            // when { branch 'master' }
            // when { branch 'build/infra-cicd-test' }
            steps {
                script {
                    echo "최신 이미지를 다운로드합니다..."
                    sh 'docker compose pull'
                    
                    echo "컨테이너를 교체합니다..."
                    sh 'docker compose up -d --quiet-pull'
                }
            }
        }

        stage('4. 정리 작업 (Cleanup)') {
            steps {
                echo "사용하지 않는 이미지 및 워크스페이스 정리..."
                // 빌드 후 남은 찌꺼기 이미지 정리
                sh 'docker image prune -f'
                cleanWs()
            }
        }
    }

    post {
        success {
            mattermostSend(
                color: 'good',
                icon: 'https://jenkins.io/images/logos/jenkins/jenkins.png',
                message: "✅ **Build SUCCESS!**\n- 프로젝트: ${env.JOB_NAME}\n- 빌드 번호: #${env.BUILD_NUMBER}"
            )
        }
        failure {
            mattermostSend(
                color: 'danger',
                icon: 'https://jenkins.io/images/logos/jenkins/jenkins.png',
                message: "🚨 **Build FAILED...**\n- 프로젝트: ${env.JOB_NAME}\n- 빌드 번호: #${env.BUILD_NUMBER}"
            )
        }
    }
}