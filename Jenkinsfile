pipeline {
    agent any

    environment{
        VERCEL_TOKEN = credentials('vercel_token')
        VERCEL_ORG_ID = credentials('vercel_orgid')
        VERCEL_PROJECT_ID = credentials('vercel_projectid')

    }

    stages{
        stage('Install'){
            steps{
                bat 'npm install'
            }
        }

        stage('Test'){
            steps{
                echo 'skipping test -- no test script found'
            }
        }


        stage('Build'){
            steps{
                bat 'npm run build'
            }
        }

        stage('Deploy'){
            steps{
                bat 'npx vercel --prod --yes --token=%VERCEL_TOKEN%'
            }
        }
    }
}
