import axios from "axios"
import { giabac, phuquybac } from "../network/url";

export const fetchSliverChartData = async (days: number | string, type = 1) => {
  // try {
  //   // 1. Thực hiện gọi API bằng fetch gốc
  // const response = await fetch(`${giabac}/SilverInfo/GetGoldPriceChartFromSQLData?type=${type}&days=${days}`, {
  //   method: 'GET',
  //   headers: {
  //     'Accept': 'application/json',
  //     'Content-Type': 'application/json',
  //     // Giả lập trình duyệt di động để tránh bị server chặn header mặc định
  //     'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
  //   },
  // });
  // console.log('====>', response);


  //   // 2. Fetch không tự throw lỗi khi status != 200, ta phải tự bắt
  //   if (!response.ok) {
  //     throw new Error(`HTTP error! status: ${response.status}`);
  //   }

  //   // 3. Chuyển đổi dữ liệu sang JSON (tương đương với response.data bên Axios)
  //   const data = await response.json();

  //   // Trả về dữ liệu giống cấu trúc bạn đang dùng
  //   return data;

  // } catch (error: any) {
  //   // Log lỗi chi tiết ra console để kiểm tra
  //   console.log("sliver.ts:23 Không kết nối được server bằng fetch:", error.message || error);
  //   throw error;
  // }

  try {
    // https://fake-json-api.mock.beeceptor.com/users
    const response = await axios.get(phuquybac, {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'sec-fetch-site': 'same-site',
        // Giả lập trình duyệt di động để tránh bị server chặn header mặc định
        'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
      },
      params: {
        type: type,
        duration: days,
      }
    });

    return response.data;
  } catch (error: any) {
    if (error.response) {
      // Server có phản hồi nhưng trả về mã lỗi (Ví dụ: 403, 500)
      console.error("Lỗi từ Server:", error.response.status, error.response.data);
    } else if (error.request) {
      // Không nhận được phản hồi (Vẫn bị Network Error)
      console.error("Không kết nối được server:", error.request);
    } else {
      console.error("Lỗi cấu hình:", error.message);
    }
  }
}

export const fetchSliverPercentData = async (days: number) => {
  try {
    const response = await axios.get(`${giabac}/SilverInfo/GetPricePercentFromSQLPartial`, {
      params: {
        days: days,
      }
    });
    // console.log('===>', response);
    return response.data;
  } catch (error) {
    console.error(error);
  }
}