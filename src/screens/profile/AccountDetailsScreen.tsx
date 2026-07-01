import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, TextInput, Button } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

export default function AccountDetailsScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [firstName, setFirstName] = React.useState('');
  const [lastName, setLastName] = React.useState('');
  const [birthdate, setBirthdate] = React.useState('');
  const [gender, setGender] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [email, setEmail] = React.useState('');

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
          <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
            Account Details
          </Text>
        </View>
        <View style={styles.form}>
          <TextInput
            label="First Name"
            value={firstName}
            onChangeText={setFirstName}
            mode="outlined"
            style={styles.input}
            outlineColor={appColors.border}
            activeOutlineColor={appColors.primary}
            textColor={appColors.text}
          />
          <TextInput
            label="Last Name"
            value={lastName}
            onChangeText={setLastName}
            mode="outlined"
            style={styles.input}
            outlineColor={appColors.border}
            activeOutlineColor={appColors.primary}
            textColor={appColors.text}
          />
          <TextInput
            label="Birthdate"
            value={birthdate}
            onChangeText={setBirthdate}
            mode="outlined"
            style={styles.input}
            outlineColor={appColors.border}
            activeOutlineColor={appColors.primary}
            textColor={appColors.text}
          />
          <TextInput
            label="Gender"
            value={gender}
            onChangeText={setGender}
            mode="outlined"
            style={styles.input}
            outlineColor={appColors.border}
            activeOutlineColor={appColors.primary}
            textColor={appColors.text}
          />
          <TextInput
            label="Phone number"
            value={phone}
            onChangeText={setPhone}
            mode="outlined"
            keyboardType="phone-pad"
            style={styles.input}
            outlineColor={appColors.border}
            activeOutlineColor={appColors.primary}
            textColor={appColors.text}
          />
          <TextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            mode="outlined"
            keyboardType="email-address"
            style={styles.input}
            outlineColor={appColors.border}
            activeOutlineColor={appColors.primary}
            textColor={appColors.text}
          />
          <Button
            mode="contained"
            style={styles.button}
            buttonColor={appColors.primary}
            textColor={appColors.textOnPrimary}
            onPress={() => {}}
          >
            Save
          </Button>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  title: {
    fontWeight: '700',
  },
  form: {
    paddingHorizontal: 20,
  },
  input: {
    marginBottom: 16,
    backgroundColor: 'transparent',
  },
  button: {
    borderRadius: 8,
    marginTop: 8,
  },
});
