import React from 'react';
import {
  View,
  Text,
  Modal,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  ListRenderItem,
} from 'react-native';

export type UserType = {
  id: string;
  title: string;
  image: string;
};

type Props = {
  visible: boolean;
  onClose: () => void;
  users: UserType[];
  selectedUser: UserType | null;
  onSelect: (user: UserType) => void;
};

export const UserModal = ({
  visible,
  onClose,
  users,
  selectedUser,
  onSelect,
}: Props) => {
  const renderItem: ListRenderItem<UserType> = ({ item }) => {
    const isSelected = selectedUser?.id === item.id;

    return (
      <TouchableOpacity style={styles.userCard} onPress={() => onSelect(item)}>
        <Image
          source={{ uri: item.image }}
          style={[styles.avatar, isSelected && styles.selectedAvatar]}
        />

        <Text style={styles.name}>{item.title}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.title}>Choose User</Text>

          <FlatList
            data={users}
            horizontal
            renderItem={renderItem}
            keyExtractor={item => item?.id}
            showsHorizontalScrollIndicator={false}
          />

          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.btnText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalContainer: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
  },

  userCard: {
    alignItems: 'center',
    marginRight: 18,
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: 'transparent',
  },

  selectedAvatar: {
    borderColor: '#2563eb',
  },

  name: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '600',
  },

  closeBtn: {
    marginTop: 25,
    backgroundColor: '#ef4444',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },

  btnText: {
    color: '#fff',
    fontWeight: '700',
  },
});
