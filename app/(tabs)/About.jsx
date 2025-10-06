import React, { useState } from 'react'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import Navbar from './Navbar'

const About = () => {
  const [openIndex, setOpenIndex] = useState(null)
  const faqs = [
    { q: 'What is a latte?', a: 'A latte is espresso with steamed milk and a small layer of foam.' },
    { q: 'Arabica vs Robusta?', a: 'Arabica is smoother and sweeter; Robusta is stronger and more bitter.' },
    { q: 'How to store beans?', a: 'Use an airtight container away from light, heat, and moisture.' },
    { q: 'Grind size for espresso?', a: 'Use a fine grind for proper extraction and crema.' },
  ]

  const toggle = (idx) => setOpenIndex(prev => (prev === idx ? null : idx))

  return (
    <View style={styles.container}>
      <Navbar />
      <View style={styles.card}>
        <Image source={require('@/assets/images/coffee02.jpeg')} style={styles.image} />
        <Text style={styles.title}>About Coffee Bliss</Text>
        <Text style={styles.body}>
          We brew with passion and serve with care. Enjoy artisanal blends, cozy ambiance, and
          delightful treats. Your perfect cup awaits.
        </Text>

        <View style={styles.faqSection}>
          <Text style={styles.faqTitle}>Common Questions</Text>
          {faqs.map((item, idx) => (
            <View key={idx} style={styles.faqItem}>
              <TouchableOpacity onPress={() => toggle(idx)} activeOpacity={0.7} style={styles.faqQuestionRow}>
                <Text style={styles.faqQuestion}>{item.q}</Text>
                <Text style={styles.faqChevron}>{openIndex === idx ? '−' : '+'}</Text>
              </TouchableOpacity>
              {openIndex === idx ? (
                <Text style={styles.faqAnswer}>{item.a}</Text>
              ) : null}
            </View>
          ))}
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f3f0',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    marginTop: 0,
  },
  card: {
    width: '100%',
    maxWidth: 520,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  image: {
    width: '100%',
    height: 160,
    borderRadius: 12,
    marginBottom: 12,
    resizeMode: 'cover',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2d2d2d',
    marginBottom: 6,
  },
  body: {
    fontSize: 16,
    color: '#333333',
    textAlign: 'center',
  },
  faqSection: {
    width: '100%',
    marginTop: 16,
  },
  faqTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2d2d2d',
    marginBottom: 8,
    alignSelf: 'flex-start',
  },
  faqItem: {
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingVertical: 10,
  },
  faqQuestionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  faqQuestion: {
    fontSize: 16,
    color: '#2d2d2d',
    fontWeight: '600',
  },
  faqChevron: {
    fontSize: 20,
    color: '#6f4e37',
    marginLeft: 8,
    lineHeight: 20,
  },
  faqAnswer: {
    marginTop: 6,
    fontSize: 14,
    color: '#444',
    lineHeight: 20,
  },
})

export default About

