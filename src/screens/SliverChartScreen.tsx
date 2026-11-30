/* eslint-disable react-native/no-inline-styles */
import React, { useCallback, useMemo, useState } from "react";
import SliverChart from "../components/SliverChart";
import { useSliverChartData } from "../hooks/useSliverData";
import { StyleProp, StyleSheet, Text, TextStyle, TouchableOpacity, useWindowDimensions, View, ViewStyle } from "react-native";
import { formatCurrency } from "../untils/formatApexChartData";
import { SafeAreaView } from "react-native-safe-area-context";
import { TabBar, TabView } from 'react-native-tab-view';

const routes = [
  { key: 'onday', title: 'Hôm nay' },
  { key: 'sevendays', title: '7 ngày' },
  { key: 'thirtydays', title: '30 ngày' },
];

const SliverChartScreen = () => {
  const layout = useWindowDimensions();

  // const [type, setType] = useState<'L' | 'C' | 'KG'>('L');
  const [type, setType] = useState<1 | 2 | 3>(1);
  const [index, setIndex] = React.useState(0);

  const { data: onDayData, } = useSliverChartData('1D', type);
  const { data: sevenDayData } = useSliverChartData('7D', type);
  const { data: thirtyDayData, } = useSliverChartData('1M', type);


  const economicData = useMemo(() => {
    if (!onDayData || !onDayData.data) {
      return null;
    }
    const lastValue = onDayData.data.BAC.pricePointInfoList;
    const sellPrice = Math.round(lastValue[lastValue.length - 1].priceOut / 1000);
    const buyPrice = Math.round(lastValue[lastValue.length - 1].priceIn / 1000);
    return {
      sellPrice,
      buyPrice,
      profit: sellPrice - buyPrice,
      // changeRate: onDayData.data.BAC.changeRate,
    };
  }, [onDayData])

  const changeRateValue = useCallback((value: any) => {
    return value?.data.BAC.changeRate || null;
  }, [])

  // return null;

  return <SafeAreaView style={{ flex: 1, paddingVertical: 5 }}>
    <View style={styles.viewType}>
      <TouchableOpacity style={[btnStyle(type, 1)]} onPress={() => setType(1)}>
        <Text style={styles.btnTitle}>L</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[btnStyle(type, 2)]} onPress={() => setType(2)}>
        <Text style={styles.btnTitle}>C</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[btnStyle(type, 3)]} onPress={() => setType(3)}>
        <Text style={styles.btnTitle}>KG</Text>
      </TouchableOpacity>
    </View>
    <TabView
      navigationState={{ index, routes }}
      // Sử dụng renderTabBar để tùy chỉnh màu sắc thanh tab
      renderTabBar={props => (
        <TabBar
          {...props}
          activeColor="#FFFFFF"    // Màu chữ của Tab đang chọn
          inactiveColor="black"  // Màu chữ của Tab chưa chọn
          // 1. Thay đổi màu nền của toàn bộ thanh Tab Bar ở đây
          style={{ backgroundColor: '#6d74d4ff' }}
          // 2. (Tùy chọn) Thay đổi màu thanh indicator (thanh gạch chân bên dưới tab hiện tại)
          indicatorStyle={{ backgroundColor: 'white' }}
        />
      )}

      renderScene={
        ({ route }) => {
          switch (route.key) {
            case 'onday':
              return (<View key="1" style={styles.pageItemStyle}>
                {onDayData && <View style={styles.economicType}>
                  <Text style={[styles.economicTitlte, { color: 'red' }]}>Giá mua vào: {formatCurrency((economicData?.buyPrice || 0) * 1000, `vnđ/${type === 1 ? 'Lượng' : type === 2 ? 'Chỉ' : 'Kilogram'}`)} </Text>
                  <Text style={[styles.economicTitlte, { color: 'green' }]}>Giá bán ra: {formatCurrency((economicData?.sellPrice || 0) * 1000, `vnđ/${type === 1 ? 'Lượng' : type === 2 ? 'Chỉ' : 'Kilogram'}`)}</Text>
                  <Text style={styles.economicTitlte}>Chênh lệch: {formatCurrency((economicData?.profit || 0) * 1000 || 0, `vnđ/${type === 1 ? 'Lượng' : type === 2 ? 'Chỉ' : 'Kilogram'}`)}</Text>
                </View>}
                {onDayData &&
                  <Text style={{
                    fontSize: 20,
                    fontWeight: 'bold',
                    paddingHorizontal: 10,
                    paddingVertical: 5,
                    width: '100%',
                    textAlign: 'right',
                    color: changeRateValue(onDayData) > 0 ? 'green' : 'red',
                  }}>
                    {changeRateValue(onDayData) > 0 ? '+' : ''} {changeRateValue(onDayData)}
                  </Text>
                }

                {
                  onDayData &&<SliverChart
                  chartData={onDayData.data}
                  chartTitle={`Biến động giá bạc trong ngày(nghìn vnđ/${type === 1 ? 'Lượng' : type === 2 ? 'Chỉ' : 'Kilogram'})`}
                />
                }
              </View>);
            case 'sevendays':
              return <View key="2" style={styles.pageItemStyle}>
                {sevenDayData &&
                  <Text style={{
                    fontSize: 20,
                    fontWeight: 'bold',
                    paddingHorizontal: 10,
                    paddingVertical: 5,
                    width: '100%',
                    textAlign: 'right',
                    color: changeRateValue(sevenDayData) > 0 ? 'green' : 'red',
                  }}>
                    {changeRateValue(sevenDayData) > 0 ? '+' : ''} {changeRateValue(sevenDayData)}
                  </Text>
                }
                {sevenDayData &&<SliverChart
                  chartData={sevenDayData.data}
                  chartTitle={`Biến động giá bạc trong 7 ngày(nghìn vnđ/${type === 1 ? 'Lượng' : type === 2 ? 'Chỉ' : 'Kilogram'})`}
                />}
              </View>;
            case 'thirtydays':
              return (<View key="3" style={styles.pageItemStyle}>
                {thirtyDayData &&
                  <Text style={{
                    fontSize: 20,
                    fontWeight: 'bold',
                    paddingHorizontal: 10,
                    paddingVertical: 5,
                    width: '100%',
                    textAlign: 'right',
                    color: changeRateValue(thirtyDayData) > 0 ? 'green' : 'red',
                  }}>
                    {changeRateValue(thirtyDayData) > 0 ? '+' : ''} {changeRateValue(thirtyDayData)}
                  </Text>
                }
                {thirtyDayData &&
                  <SliverChart
                  chartData={thirtyDayData.data}
                  chartTitle={`Biến động giá bạc trong 30 ngày(nghìn vnđ/${type === 1 ? 'Lượng' : type === 2 ? 'Chỉ' : 'Kilogram'})`}
                />
                }
              </View>)
            default:
              return null;
          }
        }
      }
      onIndexChange={setIndex}
      initialLayout={{ width: layout.width }}
    />
  </SafeAreaView>
}

const styles = StyleSheet.create({
  viewType: {
    flexDirection: 'row',
    // flex: 1,
    // backgroundColor: 'red',
    gap: 4,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  economicType: {
    // flex: 1,
    // backgroundColor: 'red',
    gap: 4,
    paddingHorizontal: 10,
    // marginBottom: 20,
  },
  economicTitlte: {
    fontWeight: 'bold',
    fontSize: 18,
    // textAlign: 'center',
  },
  // Define button style as a function that returns an object
  btnTitle: {
    // color: '#fff',
    fontWeight: 'bold',
    fontSize: 20,
  },
  pagerView: {
    flex: 1,
    // backgroundColor: '#7ca6d6ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageItemStyle: {
    // alignItems: 'center',
    // justifyContent: 'center',
    flex: 1,
    // backgroundColor: '#37c232ff',
  },
});

const btnStyle = (type: number, activeType: number): StyleProp<ViewStyle> => ({
  backgroundColor: type === activeType ? '#8492e0ff' : 'white',
  borderWidth: 1,
  borderColor: '#4bbae6ff',
  padding: 12,
  borderRadius: 8,
  alignItems: 'center',
  flex: 1,
});

const percentTitleStyle = (htmlContent: string): StyleProp<TextStyle> => ({
  fontSize: 20,
  fontWeight: 'bold',
  paddingHorizontal: 10,
  paddingVertical: 5,
  width: '100%',
  textAlign: 'right',
  color: getStyleByRegex(htmlContent, 'fs-3'),

})

const getContentByRegex = (html: string, className: string) => {
  // Tạo pattern tìm kiếm thẻ div có class tương ứng
  const regex = new RegExp(`<span[^>]*class=["']${className}["'][^>]*>([\\s\\S]*?)<\/span>`, 'i');
  const match = html.match(regex);

  if (match && match[1]) {
    // Loại bỏ các thẻ HTML con bên trong nếu có để lấy text thuần
    return match[1].replace(/<[^>]*>/g, '').trim();
  }
  return "";
};

const getStyleByRegex = (html: string, className: string) => {
  // Regex tìm thẻ div có class chỉ định và trích xuất thuộc tính style bên trong thẻ đó
  const regex = new RegExp(`<span[^>]*class=["']${className}["'][^>]*style=["']([^"']*)["'][^>]*>`, 'i');
  const match = html.match(regex);

  // match[1] sẽ chứa nội dung nằm trong dấu nháy của style=""
  return match ? match[1].split(" ")[1] : "";
};

export default SliverChartScreen;

// https://giabac.vn/SilverInfo/FilterData lasy gia mua vao, ban ra
// https://giabac.vn/SilverInfo/GetPricePercentFromSQLPartial?days=7 lay bien dong tang giam
