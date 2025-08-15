module.exports = {
  apps: [{
    name: 'raidmaster',
    script: 'npm',
    args: 'run dev',
    cwd: '/home/user/webapp/raidmaster',
    env: {
      NODE_ENV: 'development',
      PORT: 5173
    },
    watch: false,
    max_memory_restart: '1G',
    instances: 1,
    exec_mode: 'fork',
    autorestart: true
  }]
}