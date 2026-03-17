import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import {Modal} from 'react-native';
import {TouchableWithoutFeedback} from 'react-native';
import {Formik} from 'formik';
import {TextInput} from 'react-native-paper';
import CustomSelect from '../Forms/CustomSelect';
import {moderateScale} from '../../styles/responsiveSize';
import {LedgerContext} from '../../context/LedgerContext';

const AddFieldCatalogue = ({
  modalVisible,
  closeModal,
  columns,
  data,
}: {
  columns: any;
  data: any;
  modalVisible: any;
  closeModal: any;
}) => {
  const [options, setOptions] = useState();

  useEffect(() => {
    if (columns && data) {
      const columnOptions = columns
        .filter((column: any) => {
          const {field_name} = column;
          const value = data[field_name];
          return field_name !== 'qr_code';
        })
        .map((column: any) => {
          const {field_name, name} = column;
          return {label: name, value: field_name};
        });

      setOptions(columnOptions);
    }
  }, [columns, data]);

  const {updateProductCatalogue} = useContext(LedgerContext);

  const handleSubmit = async (values: any, {resetForm}: any) => {
    const dataObjt = {
      field_name: values.field,
      name: values.name,
      productId: modalVisible.productId,
      app_user_info_id: modalVisible.userId,
    };

    await updateProductCatalogue(dataObjt);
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
              <Text style={styles.modalTitle}>Add New Field With Value</Text>
              <Formik
                enableReinitialize
                initialValues={{
                  field: 0,
                }}
                onSubmit={handleSubmit}>
                {({handleSubmit, values, touched, errors, setFieldValue}) => (
                  <>
                    <View style={{width: moderateScale(200)}}>
                      <Text style={styles.labelText}>Field</Text>
                      <CustomSelect
                        options={options || []}
                        onChange={(val: any) => {
                          setFieldValue('field', val);
                          setFieldValue(
                            'name',
                            options?.find(item => item.value === val).label,
                          );
                        }}
                        fieldValue={values.field}
                      />
                      {errors.field && touched.field && (
                        <Text style={styles.errorText}>{errors.field}</Text>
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

export default AddFieldCatalogue;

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
