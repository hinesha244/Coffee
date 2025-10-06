import { usePathname, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
const Navbar = () => {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <View style={styles.navbar}>
      <TouchableOpacity onPress={() => router.push('/(tabs)')}>
        <Text style={[styles.navText, pathname === '/(tabs)' || pathname === '/(tabs)/' ? styles.active : null]}>Home</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => router.push('/(tabs)/About')}>
        <Text style={[styles.navText, pathname === '/(tabs)/About' ? styles.active : null]}>About</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => router.push('/(tabs)/Login')}>
        <Text style={[styles.navText, pathname === '/(tabs)/Login' ? styles.active : null]}>Login</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  navbar: {
    height: 60,
    width: '100%',
    backgroundColor: '#6f4e37',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingRight: 15,
    marginTop: 15,
  },
  navText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 20,
  },
  active: {
    textDecorationLine: 'underline',
  }
});

export default Navbar;

// import { StyleSheet, Text, View } from 'react-native'
// import { Home } from './Home'

// import React from 'react'

// const Navbar = () => (
//   <View style={styles.navbar}>
//     <Text style={styles.navText} onPress={() => {Home}}>Home</Text>
//     <Text style={styles.navText}>About</Text>
//     <Text style={styles.navText}>Login</Text>
//   </View>
// );

// const styles = StyleSheet.create({
//      navbar: {
//     height: 60,
//     width: '100%',
//     backgroundColor: '#6f4e37',
//     display: 'flex',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'flex-end',
//     paddingRight: 15,
//     marginrTop: 15,
//   },
//   navText: {
//     color: 'white',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginLeft: 20,
//   }
// })

// export default Navbar

