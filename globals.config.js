const { isObject } = require("lodash");
const log = console.info

class Log {
    static e = (...a) => log(Color.red, ...a)
    static e1 = (...a) => Log.format(Color.red, ...a)
    static d = (...a) => log(Color.cyan, ...a)
    static d1 = (...a) => Log.format(Color.cyan, ...a)
    static g = (...a) => log(Color.green, ...a)
    static g1 = (...a) => Log.format(Color.green, ...a)
    static y = (...a) => log(Color.yellow, ...a)
    static y1 = (...a) => Log.format(Color.yellow, ...a)
    static format(color = Color.yellow, ...a) {
        {
            if (a.length == 1) {
                log(color, JSON.stringify(a[0], null, ' '));
            }
            else if (a.length >= 2) {
                const end = a.slice(2)
                if (isObject(a[0])) log(JSON.stringify(a[0], null, ' '), JSON.stringify(a[1], null, ' '), ...end);
                else log(color, a[0], JSON.stringify(a[1], null, ' '), ...end);
            }

        }
    }
}
const Color = {
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    cyan: '\x1b[36m',
}
window.Log = Log

window.log = function (...a) {
    if (__DEV__) console.log(...a);
};
window.logRed = function (...a) {
    if (__DEV__) console.log('\x1b[31m', ...a);
};
window.logGreen = function (...a) {
    if (__DEV__) console.log('\x1b[32m', ...a);
};
window.logYellow = function (...a) {
    if (__DEV__) console.log('\x1b[33m', ...a);
};
window.logFormat = function (...a) {
    if (__DEV__) {
        if (a.length == 1) {
            console.log(JSON.stringify(a[0], null, ' '));
        }
        else if (a.length >= 2) {
            const end = a.slice(2)
            if (isObject(a[0])) console.log(JSON.stringify(a[0], null, ' '), JSON.stringify(a[1], null, ' '), ...end);
            else console.log(a[0], JSON.stringify(a[1], null, ' '), ...end);
        }

    }
};

class __TEST__ {
    static phone = !__DEV__ ? "" : ""
    static password = !__DEV__ ? "" : ""
}
window.__TEST__ = __TEST__