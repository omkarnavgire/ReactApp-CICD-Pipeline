pipeline {
    agent any

    tools {
        nodejs 'node'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Check Node & NPM') {
            steps {
                bat 'node --version'
                bat 'npm --version'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                bat 'npm test -- --watchAll=false --passWithNoTests'
            }
        }

        stage('Build App') {
            steps {
                bat 'npm run build'
            }
        }
        stage('Check PM2') {
             steps {
                  bat 'where pm2'
                  bat 'pm2 --version'
             }
        }
        stage('Deploy') {
            steps {

                bat '''
                    if exist deploy rmdir /s /q deploy
                    mkdir deploy
                    xcopy /E /I /Y build deploy
                '''

                bat '''
                    pm2 delete react-app 2>nul || exit /b 0
                '''

                bat '''
                    pm2 serve deploy 3000 --name react-app --spa
                '''

                bat '''
                    pm2 save
                '''

                echo 'React application deployed successfully!'
                echo 'Open: http://localhost:3000'
            }
        }
    }

    post {
        success {
            echo 'Pipeline completed successfully!'
        }

        failure {
            echo 'Pipeline failed. Check the Jenkins console logs.'
        }
    }
}
