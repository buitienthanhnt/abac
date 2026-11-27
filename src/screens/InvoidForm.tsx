import { getDatabase, push, ref, set } from "@react-native-firebase/database";
import { useCallback, useState } from "react";
import { Image, Keyboard, StyleSheet, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from "react-native"
import { timeNow } from "../untils/timeHelper";
import { Dropdown } from 'react-native-element-dropdown';
import { useNavigation } from '@react-navigation/native';
import { orderItems } from "../query/ecom";

const InvoidForm = ({ route: { params } }) => {
  const navigation = useNavigation();
  const db = getDatabase();
  const { order } = params;

  /**
   * type: 'create' | 'cancel' | 'return' | 'export'
   */
  const [isFocus, setIsFocus] = useState(false);
  const [type, setType] = useState('create');
  /**
   * 'spx' | 'vtp' | 'ghn'
   */
  const [typeStyle, setTypeStyle] = useState('');
  const [number, setNumber] = useState<number>(0);
  const [description, setDescription] = useState('');

  const onCreateInvoid = useCallback(() => {
    const now = timeNow();
    const invoid = {
      description: description,
      time: now,
      type: type,
      typeStyle: typeStyle,
      number: number,
    };

    const newReference = push(ref(db, orderItems(order.time)));
    set(newReference, invoid).then(() => {
      navigation?.goBack();
    });

  }, [db, description, navigation, number, order.time, type, typeStyle])

  return (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      <View style={styles.container}>
        <View style={styles.inputContainer}>
          <Dropdown
            style={[styles.dropdown, isFocus && { borderColor: 'blue' }]}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            data={[
              { label: 'Đơn ra', value: 'create', image: { uri: '', }, },
              { label: 'Đơn hủy', value: 'cancel', image: { uri: '', }, },
              { label: 'Đơn xuất', value: 'export', image: { uri: '', }, },
              { label: 'Đơn hoàn', value: 'return', image: { uri: '', }, },
            ]}
            maxHeight={300}
            labelField="label"
            valueField="value"
            placeholder={!isFocus ? 'Chọn ngân hàng' : '...'}
            searchPlaceholder="Tìm kiếm..."
            value={type}
            onFocus={() => setIsFocus(true)}
            onBlur={() => setIsFocus(false)}
            onChange={item => {
              setType(item.value);
              setIsFocus(false);
            }}
            renderItem={renderItem}
          />

          {type !== 'create' && <Dropdown
            style={[styles.dropdown]}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            data={[
              { label: 'Chọn phương thức...', value: '', image: { uri: '', }, },
              { label: 'Shopee express', value: 'spx', image: { uri: '', }, },
              { label: 'Viettel post', value: 'vtp', image: { uri: '', }, },
              { label: 'Giao hang nhanh', value: 'ghn', image: { uri: '', }, },
              { label: 'Shopee hỏa tốc', value: 'sp-now', image: { uri: '', }, },
            ]}
            maxHeight={300}
            labelField="label"
            valueField="value"
            searchPlaceholder="Tìm kiếm..."
            value={typeStyle}
            onChange={item => {
              setTypeStyle(item.value);
            }}
            renderItem={renderItem}
          />}

          <TextInput
            placeholder="số lượng"
            style={styles.inputStyle}
            value={number as unknown as string}
            keyboardType="number-pad"
            onChangeText={(val) => setNumber(Number(val))}
          />
          <TextInput
            placeholder="ghi chú"
            style={styles.inputStyle}
            value={description}
            numberOfLines={3}
            multiline
            onChangeText={(val) => setDescription(val)}
          />
        </View>
        <TouchableOpacity style={styles.btnStyle} onPress={onCreateInvoid}>
          <Text style={styles.btnLabel}>Lưu vào</Text>
        </TouchableOpacity>
      </View>
    </TouchableWithoutFeedback>
  );
}

const renderItem = (item: any) => {
  return (
    <View style={styles.item}>
      <Text style={styles.textItem}>{item.label}</Text>
      {!!item.image.uri && <Image style={styles.iconStyle} source={item.image} />}
    </View>
  );
};

export default InvoidForm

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
  dropdown: {
    height: 50,
    borderColor: 'black',
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  placeholderStyle: {
    fontSize: 16,
  },
  selectedTextStyle: {
    fontSize: 16,
  },
  iconStyle: {
    width: 42,
    height: 42,
    resizeMode: 'contain',
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  imageStyle: {
    width: 24,
    height: 24,
  },
  item: {
    padding: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textItem: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'semibold',
  },
  btnLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
})