import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/globalStyles';

export default function SafetyPill() {
return (
<View style={styles.safetyPill}>
<Text style={styles.check}>✓</Text>
<Text style={styles.safetyText}>
Voce esta reservando com cancelamento gratis
</Text>
</View>
);
}