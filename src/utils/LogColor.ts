import { format as prettyFormat } from 'pretty-format'

export class Log {
  static e(msg: any, ...rest: any) {
    if (__DEV__) return console.debug(Color.FgRed, msg, ...rest)
  }
  static d(msg: any, ...rest: any) {
    if (__DEV__) return console.debug(Color.FgCyan, msg, ...rest)
  }
  static g(msg: any, ...rest: any) {
    if (__DEV__) return console.debug(Color.FgGreen, msg, ...rest)
  }
  static y(msg: any, ...rest: any) {
    if (__DEV__) return console.debug(Color.FgYellow, msg, ...rest)
  }
  static e1(key: any, msg: any) {
    if (__DEV__)
      return console.debug(
        Color.FgRed,
        `${key}`,
        prettyFormat(msg, {
          printBasicPrototype: false,
        }),
      )
  }
  static d1(key: any, msg: any) {
    if (__DEV__)
      return console.debug(
        Color.FgCyan,
        `${key}`,
        prettyFormat(msg, {
          printBasicPrototype: false,
        }),
      )
  }
  static g1(key: any, msg: any) {
    if (__DEV__)
      return console.debug(
        Color.FgGreen,
        `${key}`,
        prettyFormat(msg, {
          printBasicPrototype: false,
        }),
      )
  }

}

const Color = {
  Reset: '\x1b[0m', ///#000000
  Bright: '\x1b[1m',
  Dim: '\x1b[2m',
  Underscore: '\x1b[4m',
  Blink: '\x1b[5m',
  Reverse: '\x1b[7m',
  Hidden: '\x1b[8m',

  FgBlack: '\x1b[30m',
  FgRed: '\x1b[31m', //##CC0000
  FgGreen: '\x1b[32m',
  FgYellow: '\x1b[33m',
  FgBlue: '\x1b[34m', //#3465A4
  FgMagenta: '\x1b[35m',
  FgCyan: '\x1b[36m',
  FgWhite: '\x1b[37m',

  BgBlack: '\x1b[40m',
  BgRed: '\x1b[41m',
  BgGreen: '\x1b[42m',
  BgYellow: '\x1b[43m',
  BgBlue: '\x1b[44m',
  BgMagenta: '\x1b[45m',
  BgCyan: '\x1b[46m',
  BgWhite: '\x1b[47m',
} 