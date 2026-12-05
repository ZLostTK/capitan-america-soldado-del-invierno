/* Levanta los dos servidores de desarrollo: inglés (3030) y español (3031). */
const { spawn } = require('node:child_process')

const jobs = [
  ['slidev', '--port', '3030'],
  ['slidev', 'slides.es.md', '--port', '3031'],
]

for (const args of jobs) {
  const p = spawn('npx', args, { stdio: 'inherit', shell: true })
  p.on('exit', code => process.exit(code ?? 0))
}
