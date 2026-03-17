import React, {useEffect, useState} from 'react';
import {StyleSheet, View, TouchableOpacity, Text} from 'react-native';
import {MultiSelect} from 'react-native-element-dropdown';

const CustomMultiSelect = ({
  options,
  onChange,
  fieldValue,
}: {
  fieldValue?: any;
  options: any;
  onChange: any;
}) => {
  const [selected, setSelected] = useState(fieldValue || []);

  useEffect(() => {
    if (fieldValue) {
      setSelected(fieldValue);
    }
  }, [fieldValue]);

  const renderItem = item => {
    return (
      <View style={styles.item}>
        <Text style={styles.selectedTextStyle}>{item.label}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <MultiSelect
        style={styles.dropdown}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        data={options}
        labelField="label"
        valueField="value"
        placeholder="Select item"
        value={selected}
        onChange={item => {
          onChange(item);
          setSelected(item);
        }}
        renderItem={renderItem}
        selectedStyle={styles.selectedStyle}
      />
    </View>
  );
};

export default CustomMultiSelect;

const styles = StyleSheet.create({
  container: {padding: 1},
  dropdown: {
    height: 50,
    borderColor: '#00000080',
    borderWidth: 2,
    borderRadius: 5,
    paddingHorizontal: 8,
  },
  placeholderStyle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333333',
  },
  selectedTextStyle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  icon: {
    marginRight: 5,
  },
  item: {
    padding: 17,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontWeight: '700',
    color: '#333333',
  },
  selectedStyle: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 14,
    backgroundColor: 'white',
    shadowColor: '#000',
    fontWeight: '700',
    color: '#333333',
    marginTop: 8,
    marginRight: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,

    elevation: 2,
  },
  textSelectedStyle: {
    marginRight: 5,
    fontSize: 16,
    fontWeight: '700',
    color: '#333333',
  },
  label: {
    position: 'absolute',
    backgroundColor: 'white',
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
    color: 'black',
  },
  selectedItemContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
});
