import React, {useEffect, useState} from 'react';
import {TouchableOpacity} from 'react-native';
import {StyleSheet, Text, TextInput, View} from 'react-native';
import {Dropdown} from 'react-native-element-dropdown';

const CustomSelect = ({
  options,
  onChange,
  fieldValue,
}: {
  fieldValue?: number;
  options: any;
  onChange: any;
}) => {
  const [value, setValue] = useState(fieldValue);
  const [isFocus, setIsFocus] = useState(false);
  const [customValue, setCustomValue] = useState('');

  useEffect(() => {
    if (fieldValue) {
      const isValue = options.filter(item => item.value === fieldValue);
      if (isValue.length > 0) {
        setValue(fieldValue);
      } else {
        setValue('Other');
        setCustomValue(fieldValue);
      }
    }
  }, [fieldValue]);

  const handleSelectChange = (item: any) => {
    if (item.value === 'Other') {
      setCustomValue('');
    }
    onChange(item.value === 'Other' ? customValue : item.value);
    setValue(item.value);
  };

  const handleClear = () => {
    setValue(null);
    setCustomValue('');
    setIsFocus(false);
    onChange(null);
  };

  return (
    <View style={styles.container}>
      {value !== 'Other' && (
        <Dropdown
          style={[styles.dropdown]}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle}
          data={options}
          maxHeight={350}
          labelField="label"
          valueField="value"
          placeholder={'Select item'}
          value={value}
          onFocus={() => setIsFocus(true)}
          onBlur={() => setIsFocus(false)}
          onChange={handleSelectChange}
          renderItem={item => (
            <View style={styles.item}>
              <Text style={styles.itemText}>{item.label}</Text>
            </View>
          )}
        />
      )}
      {value === 'Other' && (
        <View>
          <TextInput
            style={styles.input}
            placeholder="Enter value"
            value={customValue}
            onChangeText={text => {
              setCustomValue(text);
              onChange(text);
            }}
          />
          <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
            <Text style={{fontSize: 20, color: 'red'}}>X</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default CustomSelect;

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    padding: 1,
  },
  dropdown: {
    height: 50,
    borderColor: '#00000080',
    borderWidth: 2,
    borderRadius: 5,
    paddingHorizontal: 8,
    color: 'black',
  },
  icon: {
    marginRight: 5,
  },
  label: {
    position: 'absolute',
    backgroundColor: 'white',
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
    color: 'black',
  },
  placeholderStyle: {
    fontSize: 16,
    color: 'black',
  },
  selectedTextStyle: {
    fontSize: 16,
    color: 'black',
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  dropdownTextStyle: {
    fontWeight: '700',
    color: '#333333',
    fontSize: 16,
  },
  dropdownItemTextStyle: {
    fontWeight: '700',
    color: '#333333',
    fontSize: 16,
  },
  item: {
    padding: 10,
  },
  itemText: {
    fontWeight: '600',
    color: '#333333',
    fontSize: 16,
  },
  input: {
    height: 50,
    borderColor: '#00000080',
    borderWidth: 2,
    borderRadius: 5,
    paddingHorizontal: 8,
    color: 'black',
  },
  customInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    position: 'relative',
  },
  clearButton: {
    marginLeft: 10,
    padding: 5,
    position: 'absolute',
    right: 10,
    top: 5,
  },
});
