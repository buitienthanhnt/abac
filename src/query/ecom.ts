export const dataAddress = '/ecom';

export const orderAddress = dataAddress + '/orders';

export const stockAddress = dataAddress + '/stock';

export const importProductAddress = stockAddress + '/importProduct';

export const orderList = () => {
  return orderAddress;
}

export const orderDetail = (key: string) => {
  return orderAddress + '/' + key;
}

export const orderItems = (key: string) => {
  return orderAddress + '/' + key + '/items';
}

export const orderItem = (orderKey: string, itemKey: string) => {
  return orderAddress + '/' + orderKey + '/items/' + itemKey;
}