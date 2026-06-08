import React from 'react';
import { SafeAreaView, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import styles from '../styles/globalStyles';

export default function Screen({
children,
centered = false,
}) {
return (
<SafeAreaView style={styles.screen}>
<StatusBar style="light" />

<View
style={[
styles.phoneFrame,
centered && styles.centered,
]}
>
{children}
</View>
</SafeAreaView>
);
}
