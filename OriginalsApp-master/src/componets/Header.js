
import React from 'react';
import { View } from 'react-native';
import Logo from './Logo';
import MenuButton from './MenuButton';
import styles from '../styles/globalStyles';

export default function Header({ onMenu }) {
return (
<View style={styles.header}>
<Logo compact />
<MenuButton onPress={onMenu} />
</View>
);
}
