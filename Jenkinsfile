pipeline {
    agent any

    tools {
        nodejs 'Node22'
        jdk 'JDK21'
    }

    options {
        timestamps()
        disableConcurrentBuilds()
        timeout(time: 45, unit: 'MINUTES')
    }

    stages {
        stage('Install dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Chromium') {
            steps {
                bat 'npx playwright install chromium'
            }
        }

        stage('Type check') {
            steps {
                bat 'npm run typecheck'
            }
        }

        stage('Run tests') {
            steps {
                bat 'npm test'
            }
        }
    }

    post {
        always {
            script {
                if (fileExists('allure-results')) {
                    allure includeProperties: false,
                           jdk: 'JDK21',
                           results: [[path: 'allure-results']]
                } else {
                    echo 'No Allure results were generated.'
                }
            }

            archiveArtifacts artifacts: 'playwright-report/**,test-results/**,allure-results/**',
                             allowEmptyArchive: true
        }
    }
}
