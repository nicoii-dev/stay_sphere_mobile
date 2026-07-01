import React from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Text, Avatar } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const chatThreads = [
  { id: '1', name: 'Wendale Dy', initials: 'WD', lastMessage: 'Sure, see you tomorrow!', time: '2m', unread: true },
  { id: '2', name: 'Arjohn Ely', initials: 'AE', lastMessage: 'The maintenance request has been submitted.', time: '1h', unread: false },
  { id: '3', name: 'Lee Williamson', initials: 'LW', lastMessage: 'Thanks for the update!', time: '3h', unread: true },
  { id: '4', name: 'Cedric Verdida', initials: 'CV', lastMessage: 'Let me check the availability.', time: '5h', unread: false },
  { id: '5', name: 'Hanneh Rejas', initials: 'HR', lastMessage: 'I will send the documents shortly.', time: '1d', unread: false },
];

export default function MessagesScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();

  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => navigation?.navigate('Chat', { contact: item })}
      style={[styles.chatItem, { borderBottomColor: appColors.border }]}
    >
      <Avatar.Text
        size={52}
        label={item.initials}
        style={{ backgroundColor: appColors.primary }}
        color={appColors.textOnPrimary}
        labelStyle={styles.avatarLabel}
      />
      <View style={styles.chatContent}>
        <View style={styles.chatHeader}>
          <Text variant="titleSmall" style={[styles.chatName, { color: appColors.text }]}>
            {item.name}
          </Text>
          <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
            {item.time}
          </Text>
        </View>
        <View style={styles.chatPreview}>
          <Text
            variant="bodyMedium"
            style={[styles.messagePreview, { color: appColors.textSecondary }]}
            numberOfLines={1}
          >
            {item.lastMessage}
          </Text>
          {item.unread && (
            <View style={[styles.unreadDot, { backgroundColor: appColors.primary }]} />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
          Message
        </Text>
      </View>
      <FlatList
        data={chatThreads}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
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
  listContent: {
    paddingBottom: 100,
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  avatarLabel: {
    fontSize: 16,
  },
  chatContent: {
    flex: 1,
    marginLeft: 14,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  chatName: {
    fontWeight: '600',
  },
  chatPreview: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  messagePreview: {
    flex: 1,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 8,
  },
});
