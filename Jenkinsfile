pipeline {
    agent any
    
    tools {
        // Ensure you have configured a NodeJS tool in Jenkins under Manage Jenkins -> Tools
        nodejs 'node' 
    }
    
    stages {
        stage('Checkout') {
            steps {
                // Gets code from your configured SCM repository
                checkout scm
            }
        }
        
        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }
        
        stage('Run Tests') {
            steps {
                // Runs tests in CI mode (prevents watch mode hanging)
                sh 'npm test -- --watchAll=false --passWithNoTests'
            }
        }
        
        stage('Build App') {
            steps {
                // Creates the production-ready build folder (e.g., /build or /dist)
                sh 'npm run build'
            }
        }
        
        stage('Deploy') {
            steps {
                // Add your deployment commands here (e.g., AWS S3, Docker push, or SSH transfer)
                sh 'echo "Build successful! Ready for deployment."'
            }
        }
    }
    
    post {
        success {
            echo 'Pipeline completed successfully!'
        }
        failure {
            echo 'Pipeline failed. Check logs for details.'
        }
    }
}
