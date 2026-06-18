import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
  ViewProps
} from 'react-native';

interface CardAppProps {
  title?: string;
  description?: string;
  children?: React.ReactNode;
  onPress?: () => void;
  style?: ViewProps['style'];
  titleStyle?: TextStyle;
  descriptionStyle?: TextStyle;
  disabled?: boolean;
  borderWidth?: number;
  borderColor?: string;
  activeOpacity?: number;
}

const CardApp: React.FC<CardAppProps> = ({
  title,
  description,
  children,
  onPress,
  style,
  titleStyle,
  descriptionStyle,
  disabled,
  borderWidth = 0,
  borderColor = '#eee',
  activeOpacity = 0.8,
}) => {
  const Wrapper = onPress ? TouchableOpacity : View;

  return (
    <Wrapper
      onPress={onPress}
      activeOpacity={activeOpacity}
      style={[
        styles.container,
        disabled && styles.disabled,
        borderWidth > 0 && { borderWidth },
        borderColor && { borderColor },
        style
      ]}
    >
      {title && <Text style={[styles.title, titleStyle]}>{title}</Text>}

      {description && (
        <Text style={[styles.description, descriptionStyle]}>
          {description}
        </Text>
      )}

      {children}
    </Wrapper>
  );
};

export default CardApp;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,

    // shadow iOS
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },

    // shadow Android
    elevation: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  disabled: {
    opacity: 0.5,
  },
});
