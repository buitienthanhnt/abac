import { useCallback, useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native"
import { localDateNow } from "../untils/timeHelper";
import { getDatabase, ref, set } from "@react-native-firebase/database";
import { useNavigation } from '@react-navigation/native';
import { orderDetail } from "../query/ecom";

const OrderActionScreen = ({ route }) => {
  const { orders } = route.params;
  const navigation = useNavigation();
  const [title, setTitle] = useState('');
  const db = getDatabase();

  const onCreateOrder = useCallback(() => {
    const now = localDateNow();
    if (orders.find(order => order.time === now)) {
      Alert.alert('Lịch sử giao dịch đã tồn tại, không thể thêm nữa!');
      return;
    }

    set(ref(db, orderDetail(now)), {
      title: title,
      time: now,
      status: 'pending',
      items: null,
    }).then(() => {
      navigation?.goBack();
    });
  }, [db, navigation, orders, title])

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput placeholder="ghi chú" style={styles.inputStyle} value={title} numberOfLines={3} multiline onChangeText={(val) => setTitle(val)} />
      </View>
      <TouchableOpacity onPress={onCreateOrder} style={styles.btnStyle}>
        <Text>Save</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#becee0ff',
    padding: 8,
    paddingVertical: 4,
    gap: 10,
  },
  inputContainer: {
    width: '100%',
    gap: 10
  },
  inputStyle: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 8,
    paddingVertical: 16,
    fontSize: 16,
    fontWeight: 'semibold',
  },
  inputLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#29b965ff',
  },
  btnStyle: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
})

export default OrderActionScreen;