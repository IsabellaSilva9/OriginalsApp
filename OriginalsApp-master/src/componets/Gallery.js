import React from 'react';
import { View, ImageBackground, Text } from 'react-native';
import styles from '../styles/globalStyles';
import { mainPhoto, thumbnails } from '../data/mockData';

export default function Gallery() {
return (
<View style={styles.galleryRow}>
<ImageBackground
source={{ uri: mainPhoto }}
style={styles.mainImage}
imageStyle={styles.imageCorners}
/>

<View style={styles.thumbColumn}>
{thumbnails.map((thumb, index) => (
<ImageBackground
key={thumb}
source={{ uri: thumb }}
style={styles.thumb}
imageStyle={styles.thumbCorners}
>
{index === 2 && (
<View style={styles.seeMore}>
<Text style={styles.seeMoreText}>See More</Text>
</View>
)}
</ImageBackground>
))}
</View>
</View>
);
}
