//AboutMeScreen.js
import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView, Platform } from 'react-native';
import React, { useState } from 'react'; 
import { useNavigation } from '@react-navigation/native';
import Footer from './Footer'; 
import { LinearGradient } from 'expo-linear-gradient';


const AboutMeScreen = ({ route }) => {
  const navigation = useNavigation();
  const { user } = route.params; 

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#DE722E', '#F65353']} // สีที่ใช้ไล่เฉด
        start={{ x: 0.15, y: 0.35 }}    // เริ่มที่ตำแหน่ง (x, y)
        end={{ x: 1, y: 1 }}            // สิ้นสุดที่มุมขวาล่าง
        style={styles.header}           // ใช้ style เดียวกับ header
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <View style={styles.backIconBackground}>
            <Image
              source={require('./SettingPic/leftarrowwhite.png')}
              style={styles.backIcon}
            />
          </View>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>About Me</Text>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profileContainer}>
          <Image source={user.profileImage} style={styles.profileImage} />
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.infoTitle}>General Information</Text>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Account Name</Text>
            <Text style={styles.infoValue}>{user.name}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Email</Text>
            <Text style={styles.infoValue}>{user.email}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Package Service</Text>
            <Text style={styles.infoValue}>{user.package}</Text>
          </View>
        </View>
      </ScrollView>
      <Footer />
    </View>
  );
};

export default AboutMeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    position: 'relative',
    marginTop: Platform.OS === 'android' ? 25 : 0,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    backgroundColor: '#DF722D',
    height: 80,
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    left: 15,
  },
  backIconBackground: {
    backgroundColor: '#DF722D',
    padding: 10,
    borderRadius: 5,
  },
  backIcon: {
    width: 30,
    height: 30,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    flex: 1,
  },
  content: {
    flexGrow: 1,
    padding: 20,
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  infoContainer: {
    padding: 20,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#DF722D',
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center', // จัดให้ข้อความและไอคอนอยู่ในแนวเดียวกัน
    marginBottom: 15,
  },
  infoLabel: {
    fontSize: 16,
    color: '#000',
    fontWeight: 'bold',
  },
  infoValue: {
    fontSize: 16,
    color: '#666',
  },
  passwordLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center', // จัดให้ข้อความและไอคอนอยู่ในแนวเดียวกัน
  },
  eyeIconButton: {
    marginLeft: 10, // ระยะห่างระหว่างข้อความ Password และไอคอน
  },
  eyeIcon: {
    width: 24,
    height: 24,
  },
});





