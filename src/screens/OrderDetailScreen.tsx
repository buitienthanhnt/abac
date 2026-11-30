import { FunctionComponent, useCallback, useEffect, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
// @ts-ignore
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { getDatabase, onValue, ref, remove } from "@react-native-firebase/database";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { orderItem, orderItems } from "../query/ecom";
import { sortBy } from 'lodash';
import { InvoidType } from "@/types/OrderEcom";
import { localDateNow } from "../untils/timeHelper";
import useLocalStorage from "../hooks/useLocalStorage";

const OrderDetailScreen: FunctionComponent<any> = ({ route: { params } }) => {
  const navigation = useNavigation();
  const tabBarHeight = useBottomTabBarHeight();
  const { order } = params;
  const [invoids, setInvoids] = useState<any[]>([]);

  const onCreateInvoid = useCallback(() => {
    // @ts-ignore
    navigation.navigate('InvoidPage', {
      order: order
    });
  }, [navigation, order])

  const onDeleteInvoid = useCallback((invoid: any) => {
    const db = getDatabase();
    remove(ref(db, orderItem(order.time, invoid.key)));
  }, [order.time])

  useEffect(() => {
    navigation?.setOptions({
      headerRight: () => <Pressable onPress={onCreateInvoid}>
        <Ionicons name="add-circle" size={36} color="black" />
      </Pressable>,
      title: order.time,
    });
  }, [onCreateInvoid, navigation, order.time])

  useEffect(() => {
    const db = getDatabase();
    const unsubscribe = onValue(ref(db, orderItems(order.time)), snapshot => {
      // console.log('data: ', snapshot.val());
      const object = snapshot.val();
      let data = [];
      if (snapshot.exists()) {
        for (const key in object) {
          if (!Object.hasOwn(object, key)) continue;
          data.push({ ...object[key], key });
        }
        // console.log('......', data);
        // sortBy(data, 'time');
        setInvoids(sortBy(data, (item) => new Date(item.time)));
      }
    });
    // Stop listening for updates when no longer required
    return () => unsubscribe();
  }, [order.time]);

  if (!order || !tabBarHeight) {
    return null;
  }

  return (
    <View style={[styles.constainer]}>
      <InvoidItems items={invoids} onDeleteInvoid={onDeleteInvoid} />
      <InvoidTotal items={invoids} />
      <ShippingDetail invoids={invoids} time={order.time}></ShippingDetail>
      <View style={{ height: tabBarHeight }}></View>
    </View>
  )
}

const InvoidItems = ({ items, onDeleteInvoid }: { items: InvoidType[], onDeleteInvoid: (invoid: InvoidType) => void }) => {

  const inVoidStatus = useCallback((invoid) => {
    switch (invoid.type) {
      case 'create':
        return 'Đơn ra'
      case 'cancel':
        return 'Đơn hủy'
      case 'return':
        return 'Đơn hoàn'
      case 'export':
        return 'Đơn xuất'
      default:
        break;
    }
  }, [])

  const itemColor = useCallback((invoid) => {
    switch (invoid.type) {
      case 'create':
        return '#7b82e0ff'
      case 'cancel':
        return '#e63630ff'
      case 'return':
        return '#ddbe57ff'
      case 'export':
        return '#61cf74ff'
      default:
        break;
    }
  }, [])

  const typeStyleLabel = useCallback((type) => {
    switch (type) {
      case 'spx':
        return 'Shopee express'
      case 'sp-now':
        return 'Shopee hỏa tốc'
      case 'vtp':
        return 'Viettel Post'
      case 'ghn':
        return 'Giao hàng nhanh'
      default:
        break;
    }
  }, [])

  if (!items) {
    return null;
  }

  return (
    <View style={{ flex: 1, }}>
      <FlatList contentContainerStyle={{ rowGap: 4, }}
        data={items}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => <View style={[
          styles.invoidItem,
          { backgroundColor: itemColor(item) }
        ]}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <TouchableOpacity style={{ padding: 4 }} onLongPress={() => onDeleteInvoid(item)}>
              <Ionicons name="trash" size={24} color="black" />
            </TouchableOpacity>
            <Text style={[styles.invoidLabel, { alignSelf: 'flex-end' }]}>{item.time}</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={styles.invoidLabel}>{inVoidStatus(item)}</Text>
            <Text style={[styles.invoidLabel, { fontSize: 20, color: '#fff' }]}>{item.number}</Text>
          </View>
          {!!item.typeStyle && <Text style={styles.invoidLabel}>{typeStyleLabel(item.typeStyle)}</Text>}
          <Text>{item.description}</Text>
        </View>}
      />
    </View>
  )
}

const InvoidTotal = ({ items }) => {

  const totalInvoid = useCallback((type = 'create') => {
    if (!items) {
      return 0;
    }

    let total = 0;
    for (const item of items) {
      if (item.type === type) {
        total += item.number;
      }
    }
    return total;

  }, [items])

  if (!items) {
    return;
  }

  return (
    <View style={styles.totalContainer}>
      <View style={styles.totalItem}>
        <Text style={styles.totalTitle}>Tổng ra</Text>
        <Text style={styles.totalTitle}>{totalInvoid()}</Text>
      </View>
      <View style={styles.totalItem}>
        <Text style={styles.totalTitle}>Hủy</Text>
        <Text style={styles.totalTitle}>{totalInvoid('cancel')}</Text>
      </View>
      <View style={styles.totalItem}>
        <Text style={styles.totalTitle}>Xuất</Text>
        <Text style={styles.totalTitle}>{totalInvoid('export')}</Text>
      </View>
      <View style={styles.totalItem}>
        <Text style={styles.totalTitle}>Hoàn</Text>
        <Text style={styles.totalTitle}>{totalInvoid('return')}</Text>
      </View>
      <View style={styles.totalItem}>
        <Text style={styles.totalTitle}>Còn lại</Text>
        <Text style={styles.totalTitle}>{totalInvoid() - totalInvoid('export') - totalInvoid('cancel')}</Text>
      </View>
    </View>
  )
}

const ShippingDetail = ({ invoids, time }: { invoids: InvoidType[], time: string }) => {
  const [value, saveData] = useLocalStorage('ecom' + "=" + time, true);

  const [ghn, setGhn] = useState(value?.ghn || 0);
  const [vtp, setVtp] = useState(value?.vtp || 0);

  const totalInvoid = useCallback((type = 'create') => {
    if (!invoids) {
      return 0;
    }

    let total = 0;
    for (const item of invoids) {
      if (item.type === type) {
        total += item.number;
      }
    }
    return total;

  }, [invoids])

  useEffect(() => {
    if (value) {
      setGhn(value?.ghn);
      setVtp(value?.vtp);
    }
  }, [value])

  const onSaveGhn = useCallback((val: string) => {
    saveData({
      ...(value || {}),
      ghn: val,
    })
  }, [saveData, value])

  const onSaveVtp = useCallback((val: string) => {
    saveData({
      ...(value || {}),
      vtp: val,
    })
  }, [saveData, value])

  const saved = totalInvoid() - totalInvoid('export') - totalInvoid('cancel');
  return (
    <View className="gap-y-1">
      <View className="flex-row items-center justify-between">
        <Text className="text-md font-semibold text-red-600">Viettel Post còn: </Text>
        <TextInput
          className="border rounded-md text-sm p-1 px-4 w-12 font-bold"
          value={vtp?.toString()}
          keyboardType="number-pad"
          onChangeText={value => onSaveVtp(Number(value))}
        />
      </View>
      <View className="flex-row items-center justify-between">
        <Text className="text-md font-semibold text-green-500">Giao hàng nhanh còn:</Text>
        <TextInput
          className="border rounded-md text-sm p-1 px-4 w-12 font-bold"
          value={ghn?.toString()}
          keyboardType="number-pad"
          onChangeText={value => onSaveGhn(Number(value))}
        />
      </View>
      <Text className="text-md font-bold text-orange-600">Shopee express còn: {saved - (vtp || 0) - (ghn || 0)}</Text>
    </View>
  )
}

export default OrderDetailScreen

const styles = StyleSheet.create({
  constainer: {
    flex: 1,
    paddingHorizontal: 4,
    // backgroundColor: '#264250ff',
  },
  invoidContainer: {
    padding: 8,
    // paddingVertical: 16,
    borderRadius: 5,
    gap: 4
  },
  invoidItem: {
    backgroundColor: '#8449d1ff',
    padding: 4,
    paddingHorizontal: 8,
    borderRadius: 5,
  },
  invoidLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  totalContainer: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding: 4,
    width: '100%',
    gap: 4,
  },
  totalItem: { flex: 1, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderRadius: 8, padding: 4, },
  totalTitle: { fontSize: 18, fontWeight: 'bold' },
})