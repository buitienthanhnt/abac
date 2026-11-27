import { FunctionComponent, useCallback, useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
// @ts-ignore
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { getDatabase, onValue, ref } from "@react-native-firebase/database";
import { orderList } from "../query/ecom";
// @ts-ignore
import { sortBy } from 'lodash';

const EcomScreen: FunctionComponent = () => {
  const navigation = useNavigation();
  const [orders, setOrders] = useState<any[]>([]);

  const onCreateOrder = useCallback(() => {
    // @ts-ignore
    navigation.navigate('OrderActionPage', {
      orders: orders
    });
  }, [navigation, orders])

  const onOpenDetail = useCallback((order: any) => {
    // @ts-ignore
    navigation.navigate('OrderDetailPage', {
      order: order
    });
  }, [navigation])

  useEffect(() => {
    const db = getDatabase();
    const unsubscribe = onValue(ref(db, orderList()), snapshot => {
      // console.log('data: ', snapshot.val());
      const object = snapshot.val();
      let data = [];
      if (snapshot.exists()) {
        for (const key in object) {
          if (!Object.hasOwn(object, key)) continue;
          data.push(object[key]);
        }
        // console.log('......', data);
        setOrders(sortBy(data, (item: any) => new Date(item.time)).reverse());
      }
    });
    // Stop listening for updates when no longer required
    return () => unsubscribe();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <View>
        <Pressable style={styles.btn} onPress={() => {
          // @ts-ignore
          navigation?.navigate('StockManagePage');
        }}>
          <Text style={styles.headerTitle}>Kiểm soát hàng</Text>
        </Pressable>
      </View>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Lịch sử hoạt động</Text>
        <TouchableOpacity onPress={onCreateOrder}>
          <Ionicons name="add-circle" size={36} color="#2f2f3dff" />
        </TouchableOpacity>
      </View>
      {!!orders.length && <View style={styles.orderList}>
        {orders.map((item, index) => (
          <OrderItem key={index} order={item} onOpenDetail={onOpenDetail} />
        ))}
      </View>}
    </ScrollView>
  )
}

const OrderItem = ({ order, onOpenDetail }: { order: any, onOpenDetail?: (order: any) => void }) => {
  return (
    <TouchableOpacity onPress={() => onOpenDetail?.(order)} style={styles.orderContainer}>
      <View>
        <Text style={styles.itemLabel}>{order.time}</Text>
        {order.title && <Text style={{
          fontSize: 16,
          fontWeight: 'semibold',
          color: '#2f2f3dff',
        }}>{order.title}</Text>}
      </View>
      <Ionicons name="arrow-forward" size={32} color="#2f2f3dff"></Ionicons>
    </TouchableOpacity>
  )
}

export default EcomScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#becee0ff',
    padding: 4,
    paddingVertical: 4,
  },
  orderContainer: {
    backgroundColor: '#fff',
    padding: 8,
    paddingVertical: 10,
    borderRadius: 5,
    gap: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 18,
    color: '#6229beff',
    fontWeight: 'bold',
    // textAlign: 'center',
    marginVertical: 5,
  },
  orderList: {
    flex: 1,
    backgroundColor: '#becee0ff',
    // padding: 8,
    paddingVertical: 8,
    gap: 5,
  },
  itemLabel: {
    fontSize: 20,
    fontWeight: 'semibold',
  },
  btn: {
    padding: 8,
    paddingHorizontal: 16,
    backgroundColor: '#4ed692ff',
    borderRadius: 8,
    alignItems: 'center',
    display: 'flex',
  },
})