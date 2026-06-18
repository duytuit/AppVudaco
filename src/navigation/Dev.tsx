import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function Dev() {
    if (!__DEV__) return null;;
    return (
        <View>
            <Text>Dev</Text>
        </View>
    )
}
