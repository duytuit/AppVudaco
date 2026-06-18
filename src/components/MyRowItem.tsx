import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ViewStyle,
    TextStyle
} from 'react-native';
import { IconApp } from '@components';
interface IMyRowItem {
    icon: string;
    label: string;
    value?: string;
    isLast?: boolean;
    onPress?: () => void;
    color?: string;
    rightIcon?: string;
    rightComponent?: () => React.ReactNode;
    labelStyle?: TextStyle;
    infoLeftStyle?: ViewStyle;

}

export const MyRowItem = ({
    icon,
    label,
    value,
    isLast = false,
    onPress,
    color = '#6C727A',
    rightIcon,
    rightComponent,
    labelStyle,
    infoLeftStyle
}: IMyRowItem) => {
    const renderRight = () => {
        if (rightComponent) {
            return rightComponent();
        }
        return (
            <View style={styles.infoRight}>
                <Text
                    style={[
                        styles.infoValue,
                        onPress && styles.valueActive,
                        { color },
                    ]}
                    numberOfLines={1}
                >
                    {value}
                </Text>
                {rightIcon && (
                    <IconApp
                        name={rightIcon}
                        size={14}
                        color="#94a3b8"
                        style={{ marginLeft: 4 }}
                    />
                )}
            </View>
        );
    };

    return (
        <TouchableOpacity
            activeOpacity={0.7}
            onPress={onPress}
            disabled={!onPress}
            style={[
                styles.infoRow,
                !isLast && styles.borderBottom,
            ]}
        >
            <View style={[styles.infoLeft, infoLeftStyle]}>
                <IconApp
                    name={icon}
                    size={22}
                    color="#6C727A"
                    style={styles.iconFixed}
                />
                <Text style={[styles.infoLabel, labelStyle]}>{label}</Text>
            </View>

            {renderRight()}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
    },
    borderBottom: {
        borderBottomWidth: 1,
        borderBottomColor: '#F2F4F7',
    },
    infoLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconFixed: {
        width: 30,
    },
    infoLabel: {
        fontSize: 16,
        color: '#6C727A',
    },
    infoRight: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        justifyContent: 'flex-end',
    },
    infoValue: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1C1E',
        textAlign: 'right',
    },
    valueActive: {
        color: '#3b82f6',
    },
});
