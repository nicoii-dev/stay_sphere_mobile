import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Text, TextInput, Avatar, Divider } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const sampleComments = [
  {
    id: '1',
    author: 'Lee Williamson',
    initials: 'LW',
    time: '1 hour ago',
    text: 'Thank you for the heads up! I will make sure to plan accordingly.',
    likes: 3,
  },
  {
    id: '2',
    author: 'Cedric Verdida',
    initials: 'CV',
    time: '30 minutes ago',
    text: 'Will the gym be accessible during that time?',
    likes: 1,
  },
  {
    id: '3',
    author: 'Sparc Management',
    initials: 'SM',
    time: '15 minutes ago',
    text: 'Yes, the gym will remain open as usual. Only the pool area will be affected.',
    likes: 5,
  },
];

export default function PostDetailScreen({ navigation, route }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState(sampleComments);

  const post = route?.params?.post ?? {
    author: 'Sparc Management',
    initials: 'SM',
    time: '2 hours ago',
    category: 'Announcement',
    content:
      'The pool area will be closed for maintenance on Saturday, July 4th from 8 AM to 5 PM. We apologize for the inconvenience.',
    likes: 24,
    comments: 3,
  };

  const handleAddComment = () => {
    if (!commentText.trim()) return;
    const newComment = {
      id: String(Date.now()),
      author: 'You',
      initials: 'YO',
      time: 'Just now',
      text: commentText.trim(),
      likes: 0,
    };
    setComments((prev) => [...prev, newComment]);
    setCommentText('');
  };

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
        <Text variant="titleMedium" style={{ color: appColors.text, fontWeight: '600' }}>
          Post
        </Text>
        <View style={styles.backButton} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View style={[styles.postContainer, { backgroundColor: appColors.card }]}>
          <View style={styles.postHeader}>
            <Avatar.Text
              size={44}
              label={post.initials}
              style={{ backgroundColor: appColors.primaryLight }}
              color={appColors.primary}
              labelStyle={{ fontSize: 15 }}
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

          <View style={[styles.categoryTag, { backgroundColor: appColors.surfaceVariant }]}>
            <Text variant="labelSmall" style={{ color: appColors.textSecondary }}>
              {post.category}
            </Text>
          </View>

          <Text variant="bodyMedium" style={[styles.postContent, { color: appColors.text }]}>
            {post.content}
          </Text>

          <View style={styles.postStats}>
            <View style={styles.statItem}>
              <Icon source="thumb-up-outline" size={18} color={appColors.primary} />
              <Text variant="bodySmall" style={{ color: appColors.text }}>
                {post.likes} likes
              </Text>
            </View>
            <View style={styles.statItem}>
              <Icon source="comment-outline" size={18} color={appColors.textSecondary} />
              <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
                {comments.length} comments
              </Text>
            </View>
          </View>
        </View>

        <Divider style={[styles.divider, { backgroundColor: appColors.border }]} />

        <View style={styles.commentsSection}>
          <Text variant="titleSmall" style={[styles.commentsTitle, { color: appColors.text }]}>
            Comments
          </Text>
          {comments.map((comment) => (
            <View key={comment.id} style={styles.commentItem}>
              <Avatar.Text
                size={34}
                label={comment.initials}
                style={{ backgroundColor: appColors.surfaceVariant }}
                color={appColors.textSecondary}
                labelStyle={{ fontSize: 12 }}
              />
              <View style={[styles.commentContent, { backgroundColor: appColors.surface }]}>
                <View style={styles.commentHeader}>
                  <Text variant="bodySmall" style={{ color: appColors.text, fontWeight: '600' }}>
                    {comment.author}
                  </Text>
                  <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
                    {comment.time}
                  </Text>
                </View>
                <Text variant="bodyMedium" style={{ color: appColors.text, marginTop: 4 }}>
                  {comment.text}
                </Text>
                <TouchableOpacity style={styles.commentLike}>
                  <Icon source="thumb-up-outline" size={14} color={appColors.textSecondary} />
                  <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
                    {comment.likes}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.inputContainer, { backgroundColor: appColors.surface, borderTopColor: appColors.border }]}>
        <TextInput
          mode="flat"
          placeholder="Add a comment..."
          value={commentText}
          onChangeText={setCommentText}
          style={[styles.input, { backgroundColor: appColors.surfaceVariant, color: appColors.text }]}
          placeholderTextColor={appColors.textSecondary}
          underlineStyle={{ display: 'none' }}
          onSubmitEditing={handleAddComment}
        />
        <TouchableOpacity
          onPress={handleAddComment}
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
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  backButton: {
    width: 24,
  },
  postContainer: {
    padding: 20,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  postAuthorInfo: {
    gap: 2,
  },
  categoryTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 12,
  },
  postContent: {
    lineHeight: 24,
    marginBottom: 16,
  },
  postStats: {
    flexDirection: 'row',
    gap: 24,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  divider: {
    height: 1,
  },
  commentsSection: {
    padding: 20,
  },
  commentsTitle: {
    fontWeight: '600',
    marginBottom: 16,
  },
  commentItem: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  commentContent: {
    flex: 1,
    borderRadius: 12,
    padding: 12,
  },
  commentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  commentLike: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
    alignSelf: 'flex-start',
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
