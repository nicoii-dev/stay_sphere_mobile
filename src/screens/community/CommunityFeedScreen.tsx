import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Text, Chip, Card, Avatar } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const filterTabs = ['Saved', 'General', 'Pinned Post', 'Buy & Sell', 'Events', 'More'];

const posts = [
  {
    id: '1',
    author: 'Sparc Management',
    initials: 'SM',
    time: '2 hours ago',
    category: 'Announcement',
    content:
      'The pool area will be closed for maintenance on Saturday, July 4th from 8 AM to 5 PM. We apologize for the inconvenience.',
    likes: 24,
    comments: 5,
  },
  {
    id: '2',
    author: 'Arjohn Ely',
    initials: 'AE',
    time: '5 hours ago',
    category: 'General',
    content:
      'Does anyone have a recommendation for a reliable plumber in the area? I have a leaking faucet that needs immediate attention.',
    likes: 8,
    comments: 12,
  },
  {
    id: '3',
    author: 'Sparc Management',
    initials: 'SM',
    time: '1 day ago',
    category: 'Pinned Post',
    content:
      'Welcome to the Sparc Community Thread! This is your space to connect with neighbors, share updates, and stay informed about community events and announcements.',
    likes: 45,
    comments: 18,
  },
];

export default function CommunityFeedScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = React.useState('General');

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
          <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
            Community Thread
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterRow}
          contentContainerStyle={styles.filterContent}
        >
          {filterTabs.map((tab) => (
            <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)}>
              <Chip
                mode={activeTab === tab ? 'flat' : 'outlined'}
                selected={activeTab === tab}
                style={[
                  styles.filterChip,
                  {
                    backgroundColor: activeTab === tab ? appColors.primary : appColors.surface,
                    borderColor: activeTab === tab ? appColors.primary : appColors.border,
                  },
                ]}
                textStyle={{
                  color: activeTab === tab ? appColors.textOnPrimary : appColors.textSecondary,
                  fontSize: 13,
                }}
              >
                {tab}
              </Chip>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {posts.map((post) => (
          <TouchableOpacity
            key={post.id}
            onPress={() => navigation?.navigate('PostDetail', { post })}
            activeOpacity={0.7}
          >
            <Card style={[styles.postCard, { backgroundColor: appColors.card }]}>
              <View style={styles.postHeader}>
                <Avatar.Text
                  size={40}
                  label={post.initials}
                  style={{ backgroundColor: appColors.primaryLight }}
                  color={appColors.primary}
                  labelStyle={{ fontSize: 14 }}
                />
                <View style={styles.postAuthorInfo}>
                  <Text variant="titleSmall" style={{ color: appColors.text, fontWeight: '600' }}>
                    {post.author}
                  </Text>
                  <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
                    {post.time}
                  </Text>
                </View>
              </View>

              <Chip
                mode="flat"
                style={[styles.categoryChip, { backgroundColor: appColors.surfaceVariant }]}
                textStyle={{ color: appColors.textSecondary, fontSize: 11 }}
              >
                {post.category}
              </Chip>

              <Text variant="bodyMedium" style={[styles.postContent, { color: appColors.text }]}>
                {post.content}
              </Text>

              <View style={[styles.postActions, { borderTopColor: appColors.border }]}>
                <View style={styles.actionItem}>
                  <Icon source="thumb-up-outline" size={18} color={appColors.textSecondary} />
                  <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
                    {post.likes}
                  </Text>
                </View>
                <View style={styles.actionItem}>
                  <Icon source="comment-outline" size={18} color={appColors.textSecondary} />
                  <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
                    {post.comments}
                  </Text>
                </View>
              </View>
            </Card>
          </TouchableOpacity>
        ))}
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
    paddingBottom: 8,
  },
  title: {
    fontWeight: '700',
  },
  filterRow: {
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  filterContent: {
    gap: 8,
    paddingVertical: 8,
  },
  filterChip: {
    marginRight: 4,
  },
  postCard: {
    marginHorizontal: 20,
    marginTop: 12,
    borderRadius: 12,
    padding: 16,
    elevation: 2,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  postAuthorInfo: {
    gap: 2,
  },
  categoryChip: {
    alignSelf: 'flex-start',
    height: 26,
    marginBottom: 10,
  },
  postContent: {
    lineHeight: 22,
    marginBottom: 12,
  },
  postActions: {
    flexDirection: 'row',
    gap: 24,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});
