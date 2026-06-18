declare module '*.svg' {
    const content: string;
    export default content;
}
var log: (...message: any[]) => void;
var logRed: (...message: any[]) => void;
var logGreen: (...message: any[]) => void;
var logYellow: (...message: any[]) => void;
var logFormat: (...message: any[]) => void;
declare class Log {
    static e: (...message: any[]) => void;
    static e1: (...message: any[]) => void;
    static d: (...message: any[]) => void;
    static d1: (...message: any[]) => void;
    static g: (...message: any[]) => void;
    static g1: (...message: any[]) => void;
    static y: (...message: any[]) => void;
    static y1: (...message: any[]) => void;
    static format: (...message: any[]) => void;
}
declare class __TEST__ {
    static phone: string;
    static password: string;
}