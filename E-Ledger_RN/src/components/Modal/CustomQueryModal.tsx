import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
  TouchableWithoutFeedback,
} from 'react-native';
import React from 'react';

interface CustomQueryModalProps {
  modalVisible: any;
  closeModal: () => void;
  setModalVisible: any;
}

const CustomQueryModal: React.FC<CustomQueryModalProps> = ({
  modalVisible,
  closeModal,
  setModalVisible,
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
              Select Field
            </Text>
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                justifyContent: 'center',
              }}>
              {modalVisible.rows?.map((item, index) => (
                <TouchableOpacity
                  onPress={() =>
                    setModalVisible({
                      visible: false,
                      value: item.value,
                      label: item.label,
                    })
                  }>
                  <View key={index} style={styles.itemContainer}>
                    <Text style={styles.labelText}>{item.label}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default CustomQueryModal;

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
});
