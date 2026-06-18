export const COLORS = {
    primary: '#4081ec',
    black: '#353642FF',
    gray: '#818181',
    green: '#00C981',
    blue: '#007AFF',
    origin: '#ff9600',
    red: '#ff0621',
    purple: '#9E54CF',
    white: "#ffff",
    tabar_active: '#F15922',
    tabar_inactive: '#828282',
}

export type ColorName = keyof typeof COLORS
export const Colors = (key: ColorName) => {
    return COLORS[key]
}
