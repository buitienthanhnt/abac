import { useState } from "react";
import { Keyboard, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from "react-native";
import useEcomStock from "../hooks/useEcomStock";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";

const StockManageScreen = () => {
  const [sku, setSku] = useState('');
  const [number, setNumber] = useState(0);
  const [description, setDescription] = useState('');
  const tabBarHeight = useBottomTabBarHeight();
  const { products, importProduct, removeProduct } = useEcomStock();

  return (
    <View style={styles.container}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={{ gap: 4 }}>
          <View style={{
            gap: 4,
            flexDirection: 'row',
          }}>
            <TextInput
              placeholder="Mã sản phẩm"
              style={[styles.inputStyle, { flex: 1 }]}
              value={sku}
              onChangeText={(val) => setSku(val)}
            />
            <TextInput
              placeholder="Số lượng"
              style={[styles.inputStyle, { flex: 1 }]}
              value={number as unknown as string}
              keyboardType="number-pad"
              onChangeText={(val) => setNumber(Number(val))}
            />
          </View>
          <TextInput
            placeholder="Mô tả"
            style={styles.inputStyle}
            value={description}
            onChangeText={(val) => setDescription(val)}
          />
          <TouchableOpacity style={styles.btnStyle} onPress={() => {
            importProduct({
              sku, number, description
            })
          }
          }>
            <Text style={{ fontSize: 18, fontWeight: 'semibold', color: 'white' }}>Thêm hàng nhập</Text>
          </TouchableOpacity>
        </View>
      </TouchableWithoutFeedback>
      <View style={{ height: 2, backgroundColor: 'black', marginVertical: 4 }}></View>
      <View style={{ flex: 1, display: 'flex', }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold', marginVertical: 2 }}>
          Lịch sử nhập, xuất
        </Text>
        {products &&
          <ScrollView contentContainerStyle={{
            display: 'flex',
            flexGrow: 1,
            gap: 4,
          }}>
            {products.map(product => (
              <View key={product.key} style={{
                borderWidth: 1,
                padding: 4,
                borderRadius: 8,
              }}>
                <Text style={{ alignSelf: 'flex-end', fontWeight: '600', padding: 2 }}>{product.time}</Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontWeight: '600', fontSize: 18, color: '#8626d4ff' }}>{product.sku}</Text>
                  <Text style={{ fontWeight: '600', fontSize: 18, color: 'white' }}>{product.number}</Text>
                </View>
                {product?.description && <Text style={{ fontSize: 16, color: 'green' }}>{product.description}</Text>}
              </View>
            ))}
            <View style={{ height: tabBarHeight }}></View>
          </ScrollView>
        }
      </View>
    </View >

  )
}

export default StockManageScreen;

const styles = StyleSheet.create({
  container: {
    padding: 4,
    display: 'flex',
    flex: 1,
    backgroundColor: '#a2c2ecff'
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
    display: 'flex',
    // flex: 1,
  },
  inputLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#29b965ff',
  },
  btnStyle: {
    backgroundColor: '#9046f1ff',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
})