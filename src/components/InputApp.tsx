import { TextInputProps, TextInput } from 'react-native'
import React from 'react'

export default function InputApp(props: TextInputProps) {
    return (
        <TextInput
            placeholderTextColor={'gray'}
            {...props}
        />
    )
}
