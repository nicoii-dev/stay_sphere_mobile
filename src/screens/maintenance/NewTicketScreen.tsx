import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Button, TextInput, Switch, Divider } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

export default function NewTicketScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [description, setDescription] = React.useState('');
  const [accessInstructions, setAccessInstructions] = React.useState('');
  const [permissionToEnter, setPermissionToEnter] = React.useState(false);
  const [category, setCategory] = React.useState<string | null>(null);

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
          <TouchableOpacity onPress={() => navigation?.goBack()}>
            <Icon source="arrow-left" size={24} color={appColors.text} />
          </TouchableOpacity>
          <Text
            variant="headlineSmall"
            style={[styles.title, { color: appColors.text, flex: 1 }]}
          >
            New Ticket
          </Text>
        </View>

        <View style={styles.content}>
          <TouchableOpacity
            style={[styles.categoryButton, { borderColor: appColors.border }]}
            onPress={() => navigation?.navigate('SelectCategory', { onSelect: setCategory })}
          >
            <Text
              variant="bodyLarge"
              style={{ color: category ? appColors.text : appColors.disabledText }}
            >
              {category || 'Select Category'}
            </Text>
            <Icon source="chevron-right" size={24} color={appColors.textSecondary} />
          </TouchableOpacity>

          <TextInput
            mode="outlined"
            placeholder="Add description"
            placeholderTextColor={appColors.disabledText}
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            style={[styles.input, { backgroundColor: appColors.surface }]}
            outlineStyle={{ borderColor: appColors.border, borderRadius: 8 }}
            contentStyle={{ color: appColors.text, minHeight: 80 }}
          />

          <TextInput
            mode="outlined"
            placeholder="Add access instructions"
            placeholderTextColor={appColors.disabledText}
            value={accessInstructions}
            onChangeText={setAccessInstructions}
            multiline
            numberOfLines={3}
            style={[styles.input, { backgroundColor: appColors.surface }]}
            outlineStyle={{ borderColor: appColors.border, borderRadius: 8 }}
            contentStyle={{ color: appColors.text, minHeight: 60 }}
          />

          <View style={styles.switchRow}>
            <View style={{ flex: 1 }}>
              <Text variant="bodyLarge" style={{ color: appColors.text }}>
                Permission to enter
              </Text>
              <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
                Grant access to the unit
              </Text>
            </View>
            <Switch
              value={permissionToEnter}
              onValueChange={setPermissionToEnter}
              color={appColors.primary}
            />
          </View>

          <Divider style={[styles.divider, { backgroundColor: appColors.border }]} />

          <Text variant="titleMedium" style={[styles.sectionLabel, { color: appColors.text }]}>
            Images
          </Text>
          <TouchableOpacity style={[styles.imagePicker, { borderColor: appColors.border }]}>
            <Icon source="camera-plus" size={32} color={appColors.disabledText} />
            <Text variant="bodyMedium" style={{ color: appColors.disabledText, marginTop: 8 }}>
              Add images
            </Text>
          </TouchableOpacity>

          <Button
            mode="contained"
            style={[styles.submitButton, { backgroundColor: appColors.primary }]}
            labelStyle={{ color: appColors.textOnPrimary, fontSize: 16 }}
            onPress={() => {}}
          >
            Submit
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 12,
  },
  title: {
    fontWeight: '700',
  },
  content: {
    paddingHorizontal: 20,
  },
  categoryButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 16,
  },
  input: {
    marginBottom: 16,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  divider: {
    marginVertical: 16,
  },
  sectionLabel: {
    fontWeight: '600',
    marginBottom: 12,
  },
  imagePicker: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: 12,
    paddingVertical: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  submitButton: {
    borderRadius: 12,
    paddingVertical: 4,
  },
});
