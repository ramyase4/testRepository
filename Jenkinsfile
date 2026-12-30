pipeline {
    // 1. Where to run the pipeline
    agent any

    // 2. Optional: Environment variables available to all stages
    environment {
        APP_ENV = 'production'
    }

    // 3. The workflow steps
    stages {
        stage('Checkout') {
            steps {
                // Pulls your code from GitHub automatically in Multibranch pipelines,
                // or explicitly via checkout scm
                checkout scm
            }
        }

        stage('Build') {
            steps {
                echo 'Building the application...'
                // Replace with your build command, e.g., 'npm install' or 'mvn clean package'
                sh 'make build'
            }
        }

        stage('Test') {
            steps {
                echo 'Running automated tests...'
                // Replace with your test command, e.g., 'npm test' or 'pytest'
                sh 'make test'
            }
        }

        stage('Deploy') {
            when {
                // Only deploy if the build is running on the main branch
                branch 'main'
            }
            steps {
                echo 'Deploying application...'
                sh './deploy.sh'
            }
        }
    }

    // 4. Actions to run after stages finish (notifications, cleanup)
    post {
        always {
            cleanWs() // Cleans up workspace files
        }
        success {
            echo 'Pipeline succeeded!'
        }
        failure {
            echo 'Pipeline failed. Check logs.'
        }
    }
}
