pipeline {
agent any
stages {
stage('Clone') {
steps {
echo 'Cloning repository...'
}
}
stage('Build') {
steps {
sh './run.sh'
}
}
stage('ECC') {
steps {
sh './ecc/run-ecc.sh'
}
}
stage('Playwright') {
environment {
CI = 'true'
ELECTRON_SKIP_BINARY_DOWNLOAD = '1'
}
steps {
dir('Open-Generative-AI') {
sh 'npm ci --ignore-scripts --no-audit --no-fund'
sh 'npx playwright install chromium'
sh 'npm run test:e2e'
}
}
post {
always {
archiveArtifacts artifacts: 'Open-Generative-AI/playwright-report/**, Open-Generative-AI/test-results/**', allowEmptyArchive: true
}
}
}
}
}
