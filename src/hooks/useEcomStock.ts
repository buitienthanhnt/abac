import { getDatabase, onValue, push, ref, set } from "@react-native-firebase/database";
import { useCallback, useEffect, useState } from "react";
import { importProductAddress } from "../query/ecom";
// @ts-ignore
import { sortBy } from 'lodash';
import { timeNow } from "../untils/timeHelper";

interface ProductImport {
  sku: string;
  number: number;
  time: string;
  key?: string,
  description?: string;
}

const useEcomStock = () => {
  const db = getDatabase();
  const [products, setProducts] = useState<ProductImport[]>([]);

  const importProduct = useCallback((value: any) => {
    if (!value.sku || !value.number) {
      return;
    }
    const now = timeNow();
    const productImport: ProductImport = {
      time: now,
      sku: value.sku,
      number: value.number,
      description: value.description,
    };

    const newReference = push(ref(db, importProductAddress));
    set(newReference, productImport).then(() => {
    });
  }, [db])

  const removeProduct = useCallback(() => {

  }, [])

  useEffect(() => {
    const unsubscribe = onValue(ref(db, importProductAddress), snapshot => {
      const object = snapshot.val();
      let data = [];
      if (snapshot.exists()) {
        for (const key in object) {
          if (!Object.hasOwn(object, key)) continue;
          data.push({ ...object[key], key });
        }
        setProducts(sortBy(data, (item: ProductImport) => new Date(item.time)).reverse());
      }
    });
    // Stop listening for updates when no longer required
    return () => unsubscribe();
  }, [db]);

  return {
    products,
    importProduct,
    removeProduct,
  }
}

export default useEcomStock;