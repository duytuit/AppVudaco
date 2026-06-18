import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import WebView from 'react-native-webview'

export default function ViewTable({ fileUrl }: { fileUrl: string }) {
    return (
        <WebView
            key={fileUrl}
            source={{ uri: fileUrl }}
            style={styles.webview}
            startInLoadingState={true}
        />
    )
}

const styles = StyleSheet.create({
    webview: { flex: 1 },
})