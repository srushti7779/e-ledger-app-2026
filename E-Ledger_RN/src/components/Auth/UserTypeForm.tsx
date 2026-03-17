import {ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {useContext} from 'react';
import {FieldArray, Formik} from 'formik';
import {Button, Card, TextInput} from 'react-native-paper';
import CustomSelect from '../Forms/CustomSelect';
import {USER_TYPE_OPTIONS} from '../../Constants/Constants';
import {SettingContext} from '../../context/SettingsContext';

const UserTypeInfoForm = () => {
  const {createUserTypesSettings} = useContext(SettingContext);
  const handleSubmit = val => {
    createUserTypesSettings(val.types);
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollViewContent}>
      <View style={styles.container}>
        <View style={styles.innerDiv}>
          <Card style={styles.card}>
            <Text style={styles.titleText}>Create Types of the users</Text>
            <Formik
              initialValues={{types: [{title: '', type: '', description: ''}]}}
              onSubmit={handleSubmit}>
              {({
                handleChange,
                handleBlur,
                handleSubmit,
                values,
                setFieldValue,
              }) => (
                <>
                  <FieldArray
                    name="types"
                    render={arrayHelpers => (
                      <View>
                        {values.types.map((type, index) => (
                          <View
                            key={index}
                            style={{paddingHorizontal: 10, marginBottom: 20}}>
                            <View
                              style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                              }}>
                              <Text style={{fontSize: 20}}>
                                {index + 1}). User Type {index + 1}
                              </Text>
                              {index > 0 && (
                                <Text
                                  style={{
                                    fontSize: 20,
                                    color: 'black',
                                    fontWeight: 700,
                                  }}
                                  onPress={() => arrayHelpers.remove(index)}>
                                  X
                                </Text>
                              )}
                            </View>
                            <View
                              style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                              }}>
                              <View style={{flex: 1, marginRight: 10}}>
                                <Text style={styles.labelText}>Title:</Text>
                                <TextInput
                                  style={[styles.input]}
                                  placeholder="Title"
                                  onChangeText={handleChange(
                                    `types.${index}.title`,
                                  )}
                                  onBlur={handleBlur(`types.${index}.title`)}
                                  value={values.types[index].title}
                                  mode="outlined"
                                />
                              </View>
                              <View style={{flex: 1}}>
                                <Text style={styles.labelText}>User Type</Text>
                                <CustomSelect
                                  options={USER_TYPE_OPTIONS}
                                  onChange={(val: any) =>
                                    setFieldValue(`types.${index}.type`, val)
                                  }
                                />
                              </View>
                            </View>
                            <View style={{width: '100%'}}>
                              <Text style={styles.labelText}>Description:</Text>
                              <TextInput
                                style={[styles.input, {width: '100%'}]}
                                placeholder="Description"
                                onChangeText={handleChange(
                                  `types.${index}.description`,
                                )}
                                onBlur={handleBlur(
                                  `types.${index}.description`,
                                )}
                                value={values.types[index].description}
                                mode="outlined"
                              />
                            </View>
                          </View>
                        ))}
                        <Button
                          onPress={() =>
                            arrayHelpers.push({
                              title: '',
                              type: '',
                              description: '',
                            })
                          }>
                          Add Type
                        </Button>
                      </View>
                    )}
                  />
                  <Button onPress={handleSubmit} style={styles.button}>
                    <Text style={styles.buttonText}>Create</Text>
                  </Button>
                </>
              )}
            </Formik>
          </Card>
        </View>
      </View>
    </ScrollView>
  );
};

export default UserTypeInfoForm;

const styles = StyleSheet.create({
  scrollViewContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF80',
  },
  innerDiv: {
    paddingHorizontal: 20,
  },
  card: {
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    width: 500,
  },
  titleText: {
    fontSize: 32,
    color: 'black',
    fontWeight: '700',
    textAlign: 'center',
  },
  labelText: {
    fontSize: 16,
    marginVertical: 10,
    color: '#202224',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    marginBottom: 10,
  },
  button: {
    marginTop: 15,
    padding: 5,
    borderRadius: 5,
    alignItems: 'center',
    backgroundColor: '#E83030',
    width: 200,
    alignSelf: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
