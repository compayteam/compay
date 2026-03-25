pipeline {
    agent any

    environment {
        DOCKER_HUB_ID = 'shyunnnn'
        BE_IMAGE = "${DOCKER_HUB_ID}/compay-backend:latest"
        FE_IMAGE = "${DOCKER_HUB_ID}/compay-frontend:latest"
        POS_IMAGE = "${DOCKER_HUB_ID}/compay-pos:latest"
        MATTERMOST_HOOK = "https://meeting.ssafy.com/hooks/889fjdn1xiy8fye4uhwpcmdpwh"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Docker Build & Push') {
            steps {
                script {
                    docker.withRegistry('https://index.docker.io/v1/', 'jenkins-token') {
                        echo "Backend Build & Push..."
                        dir('backend') {
                            sh "docker build --platform linux/amd64 -t ${BE_IMAGE} ."
                            sh "docker push ${BE_IMAGE}"
                        }
                        
                        echo "Frontend Build & Push..."
                        dir('frontend/admin-web') {
                            withCredentials([file(credentialsId: 'COMPAY_ENV_FILE', variable: 'ENV_FILE')]) {
                                sh "cp ${ENV_FILE} ./.env"
                            }
                            sh "docker build --platform linux/amd64 -t ${FE_IMAGE} ."
                            sh "docker push ${FE_IMAGE}"
                        }
                        
                        echo "POS Web Build & Push..."
                        dir('frontend/pos-web') {
                            sh "docker build --platform linux/amd64 -t ${POS_IMAGE} ."
                            sh "docker push ${POS_IMAGE}"
                        }
                    }
                }
            }
        }

        stage('Deploy') {
            steps {
                script {
                    echo "Latest Image Pull..."
                    sh 'docker compose pull'

                    withCredentials([file(credentialsId: 'COMPAY_ENV_FILE', variable: 'ENV_FILE')]) {
                        sh "cp ${ENV_FILE} ./.env"
                    }
                    
                    echo "Container Replace..."
                    sh 'docker compose up -d --quiet-pull'
                }
            }
        }

        stage('Cleanup') {
            steps {
                echo "Image & Workspace Cleanup..."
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
                message: "✅ **Build SUCCESS!** #${env.BUILD_NUMBER}"
            )
        }
        failure {
            mattermostSend(
                color: 'danger',
                icon: 'https://jenkins.io/images/logos/jenkins/jenkins.png',
                message: "🚨 **Build FAILED...** #${env.BUILD_NUMBER}"
            )
        }
    }
}