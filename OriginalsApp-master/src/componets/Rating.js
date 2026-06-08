import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/globalStyles';

export default function Rating() {
return (
<View style={styles.ratingRow}>
<Text style={styles.stars}>★★★★★</Text>
<Text style={styles.reviewText}>149 AVALIACOES</Text>
</View>
);
}