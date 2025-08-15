module.exports = {
  apps: [{
    name: 'raidmaster',
    script: 'npx',
    args: 'vite --host 0.0.0.0 --port 3000',
    cwd: '/home/user/webapp/raidmaster',
    env: {
      NODE_ENV: 'development'
    }
  }]
}
