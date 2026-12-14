pipeline {
    agent any
    triggers { githubPush() }
    environment { IMAGE = 'madhuluckey/myapp' }
    stages {
        stage('Build') {
            steps { sh 'docker build -t $IMAGE:$BUILD_NUMBER .' }
        }
        stage('Test') {
            steps { sh 'docker run --rm $IMAGE:$BUILD_NUMBER node --test' }
        }
        stage('Push') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'dockerhub',
                        usernameVariable: 'DH_USER', passwordVariable: 'DH_TOKEN')]) {
                    sh '''
                    echo "$DH_TOKEN" | docker login -u "$DH_USER" --password-stdin
                    docker push $IMAGE:$BUILD_NUMBER
                    docker logout
                    '''
                }
            }
        }
        stage('Approval') {
            steps {
                timeout(time: 10, unit: 'MINUTES') {
                    input message: 'Deploy cheyyala?', ok: 'Deploy'
                }
            }
        }
        stage('Deploy') {
            steps {
                sh '''
                OLD=$(docker inspect -f '{{.Config.Image}}' myapp 2>/dev/null || true)
                docker rm -f myapp || true
                docker run -d --name myapp --restart unless-stopped -p 8081:3000 $IMAGE:$BUILD_NUMBER
                if ! curl -fs --retry 5 --retry-delay 2 --retry-all-errors http://localhost:8081/health; then
                    docker rm -f myapp
                    if [ -n "$OLD" ]; then
                        docker run -d --name myapp --restart unless-stopped -p 8081:3000 $OLD
                    fi
                    exit 1
                fi
                '''
            }
        }
    }
    post {
        always { sh 'docker image prune -af --filter "until=24h"' }
    }
}
