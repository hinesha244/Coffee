import React from 'react'
import { StyleSheet, View } from 'react-native'
import Home from './Home'

const index = () => {
  return (
    <View style={styles.container}>
      <Home/>
      {/* <Login/> */}
    </View>
  )
}
const styles = StyleSheet.create({
    container: {
        display: 'flex',
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        width: '100%',
        
    }
})
export default index

