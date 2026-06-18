// import FastImage from '@d11/react-native-fast-image';
// import React from 'react';
// import { View, StyleSheet } from 'react-native';


// export default function LoadingDots() {
//     return (
//         <View style={styles.container}>
//             <FastImage
//                 source={require('./icon.gif')}
//                 style={{ width: 150, height: 150 }}
//             />
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     container: {
//         gap: 10,
//     },
// });



import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

const Bar = ({ delay }: { delay: number }) => {
    const scaleY = useRef(new Animated.Value(0.3)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(scaleY, {
                    toValue: 1,
                    duration: 300,
                    delay,
                    useNativeDriver: true,
                }),
                Animated.timing(scaleY, {
                    toValue: 0.3,
                    duration: 300,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, []);

    return (
        <Animated.View
            style={[
                styles.bar,
                {
                    transform: [{ scaleY }],
                },
            ]}
        />
    );
};

export default function LoadingSpinner() {
    return (
        <View style={styles.container}>
            <Bar delay={0} />
            <Bar delay={100} />
            <Bar delay={200} />
            <Bar delay={300} />
            <Bar delay={400} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        height: 40,
    },
    bar: {
        width: 10,
        height: 70,
        backgroundColor: '#0090F8',
        marginHorizontal: 3,
        borderRadius: 3,
    },
});