import React, {useState} from 'react';
import {Calendar} from 'react-native-calendars';

const Datepicker = ({setSelectedDate}: {setSelectedDate?: any}) => {
  const [selectedDates, setSelectedDates] = useState<string[]>([]);

  const handleDayPress = (day: {dateString: string}) => {
    const {dateString} = day;

    if (selectedDates.includes(dateString)) {
      setSelectedDates(selectedDates.filter(date => date !== dateString));
      setSelectedDate(selectedDates.filter(date => date !== dateString));
    } else if (selectedDates.length < 2) {
      setSelectedDates([...selectedDates, dateString]);
      setSelectedDate([...selectedDates, dateString]);
    } else {
      setSelectedDates([selectedDates[1], dateString]);
      setSelectedDate([selectedDates[1], dateString]);
    }
  };

  const markedDates = selectedDates.reduce((acc, date) => {
    acc[date] = {selected: true, disableTouchEvent: true};
    return acc;
  }, {});

  return (
    <Calendar
      style={{
        borderWidth: 1,
        borderColor: 'gray',
        height: 463,
        width: 387,
      }}
      theme={{
        backgroundColor: '#ffffff',
        calendarBackground: '#ffffff',
        textSectionTitleColor: '#b6c1cd',
        selectedDayBackgroundColor: '#ffa4a4',
        selectedDayTextColor: '#000000',
        todayTextColor: '#fff',
        todayBackgroundColor: '#ea0234',
        dayTextColor: '#2d4150',
        textDisabledColor: '#d9e',
        textDayFontWeight: '500',
        textMonthFontWeight: '500',
        textDayHeaderFontWeight: '500',
      }}
      onDayPress={handleDayPress}
      markedDates={markedDates}
    />
  );
};

export default Datepicker;
