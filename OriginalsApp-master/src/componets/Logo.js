import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/globalStyles';

export default function Logo({ compact = false }) {
return (
<View style={[styles.logo, compact && styles.logoCompact]}>
<View style={styles.logoMark}>
<Text style={styles.logoFleur}>f</Text>
</View>

<View>
<Text style={[styles.logoMain, compact && styles.logoMainCompact]}>
<Text style={styles.logoThe}>the </Text>
ORIGINALS
</Text>

<Text
style={[
styles.logoDreams,
compact && styles.logoDreamsCompact,
]}
>
dreams
</Text>
</View>
</View>
);
}

