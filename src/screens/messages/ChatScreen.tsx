import React, { useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Text, TextInput, Avatar } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const sampleMessages = [
  { id: '1', text: 'Hi, I wanted to check on the maintenance request.', time: '9:41 AM', sent: true },
  { id: '2', text: 'Good morning! Yes, we have received your request and a technician will be assigned shortly.', time: '9:43 AM', sent: false },
  { id: '3', text: 'Great, thank you! Do you have an estimated time of arrival?', time: '9:45 AM', sent: true },
  { id: '4', text: 'The technician should arrive between 2-4 PM today.', time: '9:46 AM', sent: false },
  { id: '5', text: 'Perfect, I will be home. Thanks for the update!', time: '9:48 AM', sent: true },
];

export default function ChatScreen({ navigation, route }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [messages, setMessages] = useState(sampleMessages);
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef<FlatList>(null);

  const contactName = route?.params?.contact?.name ?? 'Contact';
  const contactInitials = route?.params?.contact?.initials ?? 'CT';

  const handleSend = () => {
    if (!inputText.trim()) return;
    const newMessage = {
      id: String(Date.now()),
      text: inputText.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sent: true,
    };
    setMessages((prev) => [...prev, newMessage]);
    setInputText('');
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
  };

  const renderMessage = ({ item }: any) => (
    <View style={[styles.messageRow, item.sent ? styles.sentRow : styles.receivedRow]}>
      {!item.sent && (
        <Avatar.Text
          size={32}
          label={contactInitials}
          style={[styles.messageAvatar, { backgroundColor: appColors.primaryLight }]}
          color={appColors.primary}
          labelStyle={{ fontSize: 12 }}
        />
      )}
      <View style={styles.messageBubbleWrapper}>
        <View
          style={[
            styles.messageBubble,
            {
              backgroundColor: item.sent ? appColors.primary : appColors.surface,
              borderTopRightRadius: item.sent ? 4 : 16,
              borderTopLeftRadius: item.sent ? 16 : 4,
            },
          ]}
        >
          <Text
            variant="bodyMedium"
            style={{ color: item.sent ? appColors.textOnPrimary : appColors.text }}
          >
            {item.text}
          </Text>
        </View>
        <Text
          variant="bodySmall"
          style={[
            styles.messageTime,
            { color: appColors.textSecondary },
            item.sent && styles.sentTime,
          ]}
        >
          {item.time}
        </Text>
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: appColors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <View style={[styles.header, { paddingTop: insets.top + 12, backgroundColor: appColors.surface, borderBottomColor: appColors.border }]}>
        <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backButton}>
          <Icon source="arrow-left" size={24} color={appColors.text} />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Avatar.Text
            size={36}
            label={contactInitials}
            style={{ backgroundColor: appColors.primary }}
            color={appColors.textOnPrimary}
            labelStyle={{ fontSize: 14 }}
          />
          <View style={styles.headerText}>
            <Text variant="titleSmall" style={{ color: appColors.text, fontWeight: '600' }}>
              {contactName}
            </Text>
            <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
              Tenant
            </Text>
          </View>
        </View>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.messagesList}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: false })}
      />

      <View style={[styles.inputContainer, { backgroundColor: appColors.surface, borderTopColor: appColors.border }]}>
        <TextInput
          mode="flat"
          placeholder="Type a message..."
          value={inputText}
          onChangeText={setInputText}
          style={[styles.input, { backgroundColor: appColors.surfaceVariant, color: appColors.text }]}
          placeholderTextColor={appColors.textSecondary}
          underlineStyle={{ display: 'none' }}
          onSubmitEditing={handleSend}
        />
        <TouchableOpacity
          onPress={handleSend}
          style={[styles.sendButton, { backgroundColor: appColors.primary }]}
        >
          <Icon source="send" size={20} color={appColors.textOnPrimary} />
        </TouchableOpacity>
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
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  backButton: {
    marginRight: 12,
  },
  headerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerText: {
    gap: 2,
  },
  messagesList: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingBottom: 16,
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-end',
  },
  sentRow: {
    justifyContent: 'flex-end',
  },
  receivedRow: {
    justifyContent: 'flex-start',
    gap: 8,
  },
  messageAvatar: {
    alignSelf: 'flex-end',
  },
  messageBubbleWrapper: {
    maxWidth: '75%',
  },
  messageBubble: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  messageTime: {
    marginTop: 4,
    marginHorizontal: 4,
  },
  sentTime: {
    textAlign: 'right',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    gap: 8,
  },
  input: {
    flex: 1,
    borderRadius: 24,
    paddingHorizontal: 16,
    height: 42,
  },
  sendButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
