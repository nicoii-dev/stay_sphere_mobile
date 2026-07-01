import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Keyboard,
} from 'react-native';
import { Text, TextInput, Button } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

export default function CreatePostScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [content, setContent] = useState('');

  const handleSubmit = () => {
    if (!content.trim()) return;
    Keyboard.dismiss();
    navigation?.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: appColors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <View style={[styles.header, { paddingTop: insets.top + 12, backgroundColor: appColors.surface, borderBottomColor: appColors.border }]}>
        <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backButton}>
          <Icon source="close" size={24} color={appColors.text} />
        </TouchableOpacity>
        <Text variant="titleMedium" style={{ color: appColors.text, fontWeight: '600' }}>
          Create Post
        </Text>
        <View style={styles.backButton} />
      </View>

      <View style={styles.body}>
        <TextInput
          mode="flat"
          placeholder="Write something..."
          value={content}
          onChangeText={setContent}
          multiline
          style={[styles.input, { color: appColors.text }]}
          placeholderTextColor={appColors.textSecondary}
          underlineStyle={{ display: 'none' }}
          textAlignVertical="top"
        />
      </View>

      <View style={[styles.footer, { backgroundColor: appColors.surface, borderTopColor: appColors.border }]}>
        <Button
          mode="contained"
          onPress={handleSubmit}
          disabled={!content.trim()}
          style={[styles.submitButton, { backgroundColor: appColors.primary }]}
          textColor={appColors.textOnPrimary}
          contentStyle={styles.submitContent}
        >
          Submit
        </Button>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  backButton: {
    width: 24,
  },
  body: {
    flex: 1,
    padding: 20,
  },
  input: {
    fontSize: 16,
    lineHeight: 24,
    backgroundColor: 'transparent',
    padding: 0,
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
  },
  submitButton: {
    borderRadius: 12,
  },
  submitContent: {
    paddingVertical: 6,
  },
});
