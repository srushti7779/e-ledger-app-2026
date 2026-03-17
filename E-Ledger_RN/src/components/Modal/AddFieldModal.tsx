import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useContext} from 'react';
import {Modal} from 'react-native';
import {TouchableWithoutFeedback} from 'react-native';
import {Formik} from 'formik';
import {TextInput} from 'react-native-paper';
import * as yup from 'yup';
import {BranchContext} from '../../context/BranchContext';

const validationSchema = yup.object().shape({
  name: yup.string().required('Username is required'),
});

const AddFieldModal = ({
  modalVisible,
  closeModal,
}: {
  modalVisible: any;
  closeModal: any;
}) => {
  const {handleAddField} = useContext(BranchContext);

  const handleSubmit = async (values: any, {resetForm}: any) => {
    const dataObjt = {
      name: values.name.toString().toLowerCase().split(' ').join('_'),
      column_name: values.name,
      userId: modalVisible.userid,
    };

    await handleAddField(dataObjt);
    resetForm();
    closeModal();
  };
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible.visibel}
      onRequestClose={closeModal}>
      <TouchableWithoutFeedback onPress={closeModal}>
        <View style={styles.modalBackground}>
          <TouchableWithoutFeedback>
            <View style={styles.modalContainer}>
              <Text style={styles.modalTitle}>Add New Field</Text>
              <Formik
                enableReinitialize
                validationSchema={validationSchema}
                initialValues={{
                  name: '',
                }}
                onSubmit={handleSubmit}>
                {({
                  handleChange,
                  handleBlur,
                  handleSubmit,
                  values,
                  touched,
                  errors,
                }) => (
                  <>
                    <View style={{width: '50%', marginTop: 20}}>
                      <Text style={styles.labelText}>Field Name</Text>
                      <TextInput
                        style={styles.input}
                        placeholder="Enter a Name"
                        onChangeText={handleChange('name')}
                        onBlur={handleBlur('name')}
                        value={values.name}
                        mode="outlined"
                      />
                      {errors.name && touched.name && (
                        <Text style={styles.errorText}>{errors.name}</Text>
                      )}
                    </View>
                    <TouchableOpacity
                      style={styles.button}
                      onPress={handleSubmit}>
                      <Text style={styles.buttonText}>Add</Text>
                    </TouchableOpacity>
                  </>
                )}
              </Formik>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default AddFieldModal;

const styles = StyleSheet.create({
  titleText: {
    fontSize: 32,
    color: 'black',
    fontWeight: '700',
    textShadowColor: 'black',
    textShadowOffset: {width: 10, height: 10},
    fontFamily: 'NunitoSans-Regular',
    textAlign: 'center',
  },
  subTitleText: {
    fontSize: 18,
    marginTop: 5,
    marginBottom: 30,
    color: '#202224AA',
  },
  labelText: {
    fontSize: 20,
    marginBottom: 10,
    color: '#202224',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    width: '100%',
  },
  button: {
    marginTop: 15,
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    backgroundColor: '#E83030',
    width: 200,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  errorText: {
    color: 'red',
    marginBottom: 5,
  },
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    width: '50%',
    height: 'auto',
    padding: 20,
    backgroundColor: '#FFF',
    borderRadius: 10,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  closeButton: {
    backgroundColor: '#FF0000',
    padding: 10,
    borderRadius: 5,
    marginTop: 20,
  },
  closeButtonText: {
    color: '#FFF',
    fontSize: 16,
  },
});
