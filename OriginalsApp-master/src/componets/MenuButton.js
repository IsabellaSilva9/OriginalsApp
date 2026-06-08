import React from 'react';
import { Pressable, View } from 'react-native';
import styles from '../styles/globalStyles';

export default function MenuButton({ onPress, dark = false }) {
return (
<Pressable style={styles.menuButton} onPress={onPress}>
<View style={[styles.menuLine, dark && styles.menuLineMuted]} />
<View style={[styles.menuLine, dark && styles.menuLineMuted]} />
<View style={[styles.menuLine, dark && styles.menuLineMuted]} />
</Pressable>
);
}
