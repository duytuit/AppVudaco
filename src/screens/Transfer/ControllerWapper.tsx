import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View, ViewProps } from 'react-native'
import { useController, Control, Controller, ControllerProps } from 'react-hook-form'
import { getLabelForm } from './config'
import { DispatchFormData } from './type'

type FormErrorProps = {
  control: any
  name: keyof DispatchFormData
  style?: ViewProps['style']
  children?: React.ReactNode
  render: ControllerProps['render']
  title?: string
  require?: boolean
  visibleTitle?: boolean
}

const ControllerWapper = ({ control, name, style, render, title, require, visibleTitle = true }: FormErrorProps) => {
  const {
    fieldState: { error },
  } = useController({
    name,
    control,
    defaultValue: null,
  })

  return (
    <View style={style ? style : styles.inputGroup}>
      {visibleTitle && <Text style={styles.fieldLabel}>
        {title ? title : getLabelForm(name)}{!!require && <Text style={{ color: 'red' }}>{' *'}</Text>}
      </Text>}
      <Controller
        control={control}
        name={name}
        render={render}
      />
      {error && <Text style={styles.errorText}>{error.message}</Text>}
    </View>
  )
}

export default ControllerWapper

const styles = StyleSheet.create({
  errorText: {
    color: '#ef4444',
    fontSize: 12,
    marginTop: 4,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748b',
    marginBottom: 6,
  },
  inputGroup: { marginBottom: 12 },
})