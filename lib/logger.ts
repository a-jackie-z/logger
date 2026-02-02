import pino, { LevelWithSilentOrString } from 'pino'

const isPretty = /^(true|on|1)$/i.test(process.env.LOG_PRETTY || 'false')
const envLogLevel = process.env.LOG_LEVEL ?? 'info'
let logLevel: LevelWithSilentOrString = 'info'

if (envLogLevel in ['trace', 'debug', 'info', 'warn', 'error', 'fatal', 'silent']) {
  logLevel = envLogLevel
}

export const logger = isPretty
  ? pino({
    level: logLevel,
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true,
        translateTime: 'SYS:standard',
        ignore: 'pid,hostname'
      }
    }
  })
  : pino({
    level: logLevel,
  })
