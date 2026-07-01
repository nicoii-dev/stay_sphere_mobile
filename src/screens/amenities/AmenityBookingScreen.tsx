import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Text, Button } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const daysInMonth = 31;
const startDay = 2;

const dates = Array.from({ length: daysInMonth }, (_, i) => i + 1);

const timeSlots = [
  '8:00AM - 9:00AM',
  '9:00AM - 10:00AM',
  '10:00AM - 11:00AM',
  '11:00AM - 12:00PM',
  '12:00PM - 1:00PM',
  '1:00PM - 2:00PM',
  '2:00PM - 3:00PM',
  '3:00PM - 4:00PM',
  '4:00PM - 5:00PM',
  '5:00PM - 6:00PM',
];

export default function AmenityBookingScreen({ navigation, route }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [selectedDate, setSelectedDate] = React.useState(15);
  const [selectedSlot, setSelectedSlot] = React.useState<string | null>(null);

  const blankSlots = Array.from({ length: startDay }, (_, i) => i);

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <TouchableOpacity
          style={[styles.backBtn, { marginTop: insets.top + 16 }]}
          onPress={() => navigation?.goBack()}
        >
          <Icon source="arrow-left" size={24} color={appColors.text} />
        </TouchableOpacity>

        <View style={styles.content}>
          <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
            Select Date
          </Text>

          <View style={[styles.calendarCard, { backgroundColor: appColors.card }]}>
            <View style={styles.monthHeader}>
              <TouchableOpacity>
                <Icon source="chevron-left" size={24} color={appColors.text} />
              </TouchableOpacity>
              <Text variant="titleMedium" style={{ color: appColors.text, fontWeight: '600' }}>
                April 2026
              </Text>
              <TouchableOpacity>
                <Icon source="chevron-right" size={24} color={appColors.text} />
              </TouchableOpacity>
            </View>

            <View style={styles.weekDaysRow}>
              {weekDays.map((day) => (
                <View key={day} style={styles.weekDayCell}>
                  <Text variant="bodySmall" style={{ color: appColors.textSecondary, fontWeight: '600' }}>
                    {day}
                  </Text>
                </View>
              ))}
            </View>

            <View style={styles.datesGrid}>
              {blankSlots.map((_, i) => (
                <View key={`blank-${i}`} style={styles.dateCell} />
              ))}
              {dates.map((date) => {
                const isSelected = date === selectedDate;
                return (
                  <TouchableOpacity
                    key={date}
                    style={[
                      styles.dateCell,
                      isSelected && [styles.selectedDate, { backgroundColor: appColors.primary }],
                    ]}
                    onPress={() => setSelectedDate(date)}
                  >
                    <Text
                      variant="bodyMedium"
                      style={{
                        color: isSelected ? appColors.textOnPrimary : appColors.text,
                        fontWeight: isSelected ? '700' : '400',
                      }}
                    >
                      {date}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            Select Time Slot
          </Text>

          {timeSlots.map((slot) => {
            const isSelected = selectedSlot === slot;
            return (
              <TouchableOpacity
                key={slot}
                style={[
                  styles.timeSlot,
                  {
                    backgroundColor: isSelected ? appColors.primary : appColors.surface,
                    borderColor: isSelected ? appColors.primary : appColors.border,
                  },
                ]}
                onPress={() => setSelectedSlot(slot)}
              >
                <Icon
                  source={isSelected ? 'radiobox-marked' : 'radiobox-blank'}
                  size={20}
                  color={isSelected ? appColors.textOnPrimary : appColors.textSecondary}
                />
                <Text
                  variant="bodyMedium"
                  style={{
                    color: isSelected ? appColors.textOnPrimary : appColors.text,
                    marginLeft: 12,
                  }}
                >
                  {slot}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { backgroundColor: appColors.surface, borderTopColor: appColors.border }]}>
        <Button
          mode="contained"
          style={[styles.submitButton, { backgroundColor: appColors.primary }]}
          labelStyle={{ color: appColors.textOnPrimary, fontSize: 16 }}
          onPress={() => {}}
        >
          Submit
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 16,
  },
  content: {
    padding: 20,
  },
  title: {
    fontWeight: '700',
    marginBottom: 16,
  },
  calendarCard: {
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    marginBottom: 24,
  },
  monthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  weekDaysRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  weekDayCell: {
    width: '14.28%',
    alignItems: 'center',
    paddingVertical: 4,
  },
  datesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dateCell: {
    width: '14.28%',
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
  },
  selectedDate: {
    borderRadius: 20,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 12,
  },
  timeSlot: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 10,
  },
  bottomBar: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  submitButton: {
    borderRadius: 12,
  },
});
