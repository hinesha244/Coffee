import coffee from '@/assets/images/coffee01.jpeg'
import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { ImageBackground, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

const Login = () => {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submittedName, setSubmittedName] = useState('')
  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
      <ImageBackground source={coffee} style={styles.image} imageStyle={styles.imageOverlay}>
        <View style={styles.form}>
          <View style={styles.backRow}>
            <TouchableOpacity onPress={() => router.push('/(tabs)')} activeOpacity={0.7}>
              <Text style={styles.backText}>{'←'} Home</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.title}>Login</Text>
          <Text style={styles.subtitle}>Enter your details to continue</Text>
          {submittedName ? (
            <Text style={styles.notice}>Hello, {submittedName}!</Text>
          ) : null}

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Your name"
              placeholderTextColor="#9aa0a6"
              value={name}
              onChangeText={setName}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="you@example.com"
              placeholderTextColor="#9aa0a6"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor="#9aa0a6"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>

          <TouchableOpacity
            style={styles.primaryBtn}
            activeOpacity={0.9}
            onPress={() => {
              const trimmed = name.trim()
              if (trimmed.length > 0) {
                setSubmittedName(trimmed)
              }
              setName('')
              setEmail('')
              setPassword('')
            }}
          >
            <Text style={styles.primaryBtnText}>Log In</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkBtn} onPress={() => {}}>
            <Text style={styles.linkText}>Forgot your password?</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </KeyboardAvoidingView>
  )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f6f3f0',
    },
    image: {
        flex: 1,
        justifyContent: 'center',
        width: '100%',
        height: '100%',
    },
    imageOverlay: {
        opacity: 0.35,
    },
    form: {
        width: '100%',
        maxWidth: 640,
        alignSelf: 'center',
        backgroundColor: '#ffffffee',
        padding: 24,
        borderRadius: 16,
    },
    
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2d2d2d',
    },
    subtitle: {
        fontSize: 14,
        color: '#5f6368',
        marginTop: 2,
        marginBottom: 16,
    },
    inputGroup: {
        width: '100%',
        marginBottom: 12,
    },
    label: {
        fontSize: 13,
        color: '#6f4e37',
        marginBottom: 6,
        fontWeight: '600',
    },
    input: {
        width: '100%',
        borderWidth: 1,
        borderColor: '#e0e0e0',
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        backgroundColor: '#fafafa',
        color: '#1f1f1f',
        marginBottom: 2,
    },
    primaryBtn: {
        width: '100%',
        backgroundColor: '#6f4e37',
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 8,
    },
    primaryBtnText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
    linkBtn: {
        paddingVertical: 10,
    },
    linkText: {
        color: '#6f4e37',
        fontWeight: '600',
    },
    backRow: {
        width: '100%',
        marginBottom: 8,
    },
    backText: {
        color: '#6f4e37',
        fontWeight: '700',
        fontSize: 16,
    },
    notice: {
        marginTop: 8,
        marginBottom: 8,
        color: '#2d2d2d',
        fontWeight: '600',
        textAlign: 'center',
    }
})
export default Login

