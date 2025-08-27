import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, Image } from 'react-native';
import Header from '../Header';
import Footer from './Footer';
import AsyncStorage from '@react-native-async-storage/async-storage';

const MembershipScreen = () => {
  const [selectedPackage, setSelectedPackage] = useState('free');
  const [selectedPeriod, setSelectedPeriod] = useState('1month');

  useEffect(() => {
    const loadPackage = async () => {
      const storedPackage = await AsyncStorage.getItem('selectedPackage');
      if (storedPackage) setSelectedPackage(storedPackage);

      const storedPeriod = await AsyncStorage.getItem('selectedPeriod');
      if (storedPeriod) setSelectedPeriod(storedPeriod);
    };
    loadPackage();
  }, []);

  const handleUnlock = async (plan) => {
    await AsyncStorage.setItem('selectedPackage', plan);
    setSelectedPackage(plan);
  };

  const handleCancel = async () => {
    await AsyncStorage.setItem('selectedPackage', 'free');
    setSelectedPackage('free');
  };

  const handlePeriodSelect = async (period) => {
    setSelectedPeriod(period);
    await AsyncStorage.setItem('selectedPeriod', period);
  };

  const renderCheckBox = (isSelected) => {
    if (!isSelected) return null;
    return (
      <View style={styles.orangeCheckBox}>
        <Image
          source={require('./SettingPic/checkedMembership.png')}
          style={{ width: 20, height: 20 }}
        />
      </View>
    );
  };

  const renderPlan = (planName, features, price) => {
    const isSelected = selectedPackage === planName;

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View>
            <Text style={styles.planTitle}>
              {planName.charAt(0).toUpperCase() + planName.slice(1)}
            </Text>
          </View>
          {renderCheckBox(isSelected)}
        </View>

        <View style={styles.underline} />

        <View style={styles.planContent}>
          {features.map((item, index) => (
            <Text key={index} style={styles.bullet}>• {item}</Text>
          ))}
        </View>

        {price && <Text style={styles.price}>{price}</Text>}

        {!isSelected && planName !== 'free' && (
          <TouchableOpacity
            style={styles.unlockButton}
            onPress={() => handleUnlock(planName)}
          >
            <Text style={styles.unlockButtonText}>Unlock now</Text>
          </TouchableOpacity>
        )}

        {planName === 'plus' && isSelected && (
          <TouchableOpacity
            style={styles.unlockButton}
            onPress={handleCancel}
          >
            <Text style={styles.unlockButtonText}>Cancel Package</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Header title="Membership" />
      <View style={styles.content}>
        <Text style={styles.title}>Choose a plan that suits your needs.</Text>

      {/* Period Toggle */}
      <View style={styles.switchContainer}>
        <TouchableOpacity
          style={styles.switchTouchable}
          onPress={() => handlePeriodSelect(selectedPeriod === '1month' ? '12month' : '1month')}
        >
          <View style={styles.switchBackground}>
            <View style={[
              styles.switchThumb,
              selectedPeriod === '12month' ? styles.switchThumbRight : styles.switchThumbLeft
            ]} />
            <Text style={[
              styles.switchText, 
              styles.switchTextLeft,
              selectedPeriod === '1month' && styles.switchTextActive
            ]}>
             1 month
           </Text>
            <Text style={[
              styles.switchText, 
              styles.switchTextRight,
              selectedPeriod === '12month' && styles.switchTextActive
            ]}>
             12 month
            </Text>
          </View>
        </TouchableOpacity>
      </View>



        {/* Render Plans */}
        {renderPlan('plus', ['Unlimited recipes', 'Unlimited cookbooks', '10 AI requests per day'],
          selectedPeriod === '1month' ? '฿109/month' : '฿899/year')}

        {renderPlan('free', ['Store 20 recipes', '3 cookbooks', '3 AI requests per day'])}
      </View>
      <Footer />
    </View>
  );
};

export default MembershipScreen;

const styles = StyleSheet.create({
  switchTouchable : {
    top : 50
  },
  container: {
    flex: 1,
    marginTop: Platform.OS === "android" ? 25 : 0,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 16,
    marginBottom: 15,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e6e6e6',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    position: 'relative',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingTop: 5,
  },
  planTitle: {
    color: '#DF722D',
    fontSize: 18,
    fontWeight: 'bold',
  },
  underline: {
    height: 1,
    backgroundColor: '#D2D2D2',
    marginTop: 4,
    marginBottom: 12,
  },
  planContent: {
    marginBottom: 10,
  },
  bullet: {
    fontSize: 14,
    marginVertical: 2,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#DF722D',
    marginBottom: 10,
  },
  unlockButton: {
    backgroundColor: '#DE5703',
    paddingVertical: 10,
    borderRadius: 8,
  },
  unlockButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  orangeCheckBox: {
    width: 40,
    height: 40,
    backgroundColor: '#DE5703',
    borderRadius: 2,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    position: 'absolute',
    top: -15,
    right: 0,
  },
  switchContainer: {
    width: 200,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#D9D9D9',
    justifyContent: 'center',
    marginBottom: 20,
    alignSelf: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  switchThumb: {
    width: 100,
    height: 30,
    borderRadius: 20,
    backgroundColor: '#DF722D',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  switchThumbLeft: {
    left: 5,
  },
  switchThumbRight: {
    left: 95,
  },
  switchLabel: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  switchLabelContainer: {
    position: 'absolute',
    zIndex: 0,
  },
  switchTextSelected: {
    color: '#fff',
  },
  switchBackground: {
      flex: 1,

    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 10,
  },
  switchText: {
    fontWeight: 'bold',
    zIndex: 1,
    paddingHorizontal: 15,
  },

  switchTextRight: {
    textAlign: 'right',
  },
  switchTextActive: {
    color: '#fff',
    position: 'absolute',
    justifyContent: 'center',
  },
  switchTouchable: {
    width: '100%',
    height: '100%',
  },
  switchBackground: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  switchText: {
    fontWeight: 'bold',
    zIndex: 1,
    width: 80, // กำหนดความกว้างให้เท่ากัน
    textAlign: 'center',
  },
  switchTextLeft: {
    textAlign: 'center',
  },
  switchTextRight: {
    textAlign: 'center',
  },
  switchTextActive: {
    color: '#fff',
  },
  switchThumb: {
    position: 'absolute',
    width: 100,
    height: 30,
    borderRadius: 20,
    backgroundColor: '#DF722D',
    top: 5,
    zIndex: 0,
  },
  switchThumbLeft: {
    left: 5,
  },
  switchThumbRight: {
    left: 95,
  },
});
