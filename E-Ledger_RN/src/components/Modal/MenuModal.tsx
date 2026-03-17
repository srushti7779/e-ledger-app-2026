import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
  TouchableWithoutFeedback,
} from 'react-native';
import React from 'react';
import {
  moderateScale,
  moderateScaleVertical,
} from '../../styles/responsiveSize';

const MenuModal = ({
  modalVisible,
  closeModal,
}: {
  modalVisible: any;
  closeModal: any;
}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible.visible}
      onRequestClose={closeModal}>
      <TouchableWithoutFeedback onPress={closeModal}>
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={{...styles.modalTitle, color: 'black'}}>
              Select an option to perform
            </Text>
            <View
              style={{
                flexDirection: 'row',
                gap: 30,
                justifyContent: 'center',
              }}>
              {modalVisible.fn?.onUpdate && (
                <TouchableOpacity
                  style={{
                    ...styles.buttoncomponent,
                    backgroundColor: 'lightgreen',
                    borderColor: 'lightgreen',
                  }}
                  onPress={() => modalVisible.fn?.onUpdate?.()}>
                  <Text style={{color: 'black', fontSize: 15}}>Update</Text>
                </TouchableOpacity>
              )}
              {modalVisible.fn?.onDelete && (
                <TouchableOpacity
                  style={styles.buttoncomponent}
                  onPress={() => modalVisible.fn?.onDelete?.()}>
                  <Text
                    style={{color: 'white', textAlign: 'center', fontSize: 15}}>
                    Delete
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default MenuModal;

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    width: '40%',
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
  labelText: {
    fontSize: 18,
    color: 'black',
    fontWeight: '600',
  },
  itemContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderWidth: 1,
    borderRadius: 5,
    margin: 5,
  },
  buttoncomponent: {
    alignSelf: 'center',
    marginTop: moderateScaleVertical(40),
    borderWidth: 1,
    paddingVertical: 15,
    paddingHorizontal: 60,
    // height: moderateScaleVertical(40),
    // width: moderateScale(85),
    borderRadius: 6,
    backgroundColor: '#E83030',
    borderColor: '#E83030',
  },
});
