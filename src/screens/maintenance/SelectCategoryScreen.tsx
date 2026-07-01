import React from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Text, Button, RadioButton } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const categories = [
  'Alarm/Emergency',
  'Appliance',
  'Common Area',
  'Electrical',
  'Elevators',
  'Exterior Building',
  'Flooring',
  'Garage/Car Port',
  'Hvac',
  'Innercom',
  'Interior',
  'Lighting',
];

export default function SelectCategoryScreen({ navigation, route }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = React.useState<string | null>(null);

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <TouchableOpacity onPress={() => navigation?.goBack()}>
          <Icon source="arrow-left" size={24} color={appColors.text} />
        </TouchableOpacity>
        <Text
          variant="headlineSmall"
          style={[styles.title, { color: appColors.text, flex: 1 }]}
        >
          Select Category
        </Text>
      </View>

      <FlatList
        data={categories}
        keyExtractor={(item) => item}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.categoryRow, { borderBottomColor: appColors.borderLight }]}
            onPress={() => setSelected(item)}
          >
            <Text variant="bodyLarge" style={{ color: appColors.text }}>
              {item}
            </Text>
            <RadioButton
              value={item}
              status={selected === item ? 'checked' : 'unchecked'}
              onPress={() => setSelected(item)}
              color={appColors.primary}
              uncheckedColor={appColors.disabledText}
            />
          </TouchableOpacity>
        )}
      />

      <View style={[styles.bottomBar, { backgroundColor: appColors.surface }]}>
        <Button
          mode="contained"
          style={[styles.doneButton, { backgroundColor: appColors.primary }]}
          labelStyle={{ color: appColors.textOnPrimary, fontSize: 16 }}
          onPress={() => {
            if (selected && route?.params?.onSelect) {
              route.params.onSelect(selected);
            }
            navigation?.goBack();
          }}
        >
          Done
        </Button>
      </View>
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
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  bottomBar: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  doneButton: {
    borderRadius: 12,
    paddingVertical: 4,
  },
});
