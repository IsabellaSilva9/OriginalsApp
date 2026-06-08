import React from 'react';
import { View } from 'react-native';
import styles from '../styles/globalStyles';

export default function Pill({ children, style }) {
return <View style={[styles.pill, style]}>{children}</View>;
}
