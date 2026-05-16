// LogoutModal.js

import React from 'react';

import { Modal, View, Text, StyleSheet, TouchableOpacity } from 'react-native';

type Props = {
  visible: boolean;
  onClose: () => void;
  onLogout: () => void;
};

export default function LogoutModal({ visible, onClose, onLogout }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      {/* OVERLAY */}
      <View style={styles.overlay}>
        {/* MODAL */}
        <View style={styles.modalContainer}>
          {/* TOP HANDLE */}
          <View style={styles.handle} />

          {/* TITLE */}
          <Text style={styles.logoutTitle}>Logout</Text>

          {/* DIVIDER */}
          <View style={styles.divider} />

          {/* TEXT */}
          <Text style={styles.message}>Are you sure you want to log out?</Text>

          {/* BUTTONS */}
          <View style={styles.buttonRow}>
            {/* CANCEL */}
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>

            {/* LOGOUT */}
            <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
              <Text style={styles.logoutText}>Yes, Logout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },

  modalContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    paddingHorizontal: 24,
    paddingTop: 14,
    paddingBottom: 34,
  },

  handle: {
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#D8D8D8',
    alignSelf: 'center',
    marginBottom: 26,
  },

  logoutTitle: {
    textAlign: 'center',
    fontSize: 30,
    fontWeight: '700',
    color: '#FF4D4F',
    marginBottom: 24,
  },

  divider: {
    height: 1,
    backgroundColor: '#EFEFEF',
    marginBottom: 34,
  },

  message: {
    textAlign: 'center',
    fontSize: 22,
    lineHeight: 32,
    color: '#111',
    fontWeight: '600',
    marginBottom: 34,
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  cancelButton: {
    flex: 1,
    height: 60,
    backgroundColor: '#F1E7FF',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  cancelText: {
    color: '#7B2CF5',
    fontSize: 18,
    fontWeight: '700',
  },

  logoutButton: {
    flex: 1,
    height: 60,
    backgroundColor: '#7B2CF5',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#7B2CF5',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },

  logoutText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});
