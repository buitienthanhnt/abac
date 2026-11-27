<!-- node:internal/fs/watchers:262 throw error; 
^ Error: ENOSPC: System limit for number of file watchers reached, 
watch '/media/thanhnt/m4700Hdd/ReactNative/cli/abac/node_modules/firebase/compat/analytics/dist/esm/compat/performance -->

# Lỗi này là do tràn bộ nhớ của vscode
# tắt bớt cửa sổ vscode thì sẽ hết lỗi
#  Lỗi này không phải do cấu hình babel-plugin-module-resolver bị sai, mà là do lỗi ENOSPC: System limit for number of file watchers reached quay trở lại.

Khi bạn cài thêm gói mới bằng npm hoặc yarn, hệ thống tạo thêm hàng trăm tệp trong node_modules và khi Metro chạy lại với --reset-cache, FallbackWatcher của Node.js phải quét lại toàn bộ dự án nên chạm ngưỡng giới hạn của Linux một lần nữa (có thể trước đó lệnh tăng giới hạn chưa được áp dụng hoặc chưa đủ lớn).
Bạn hãy làm theo 2 bước dứt điểm sau:

<!-- 1. Kiểm tra và tăng giới hạn inotify của Linux -->

Chạy lệnh này để xem mức giới hạn hiện tại máy bạn đang nhận là bao nhiêu:
bash
cat /proc/sys/fs/inotify/max_user_watches
Hãy thận trọng khi sử dụng mã.
Nếu con số trả về nhỏ (ví dụ 8192 hoặc 65536), hoặc ngay cả khi đã là 524288 nhưng bạn mở nhiều cửa sổ VS Code, hãy nâng lên mức tối đa an toàn là 1048576 và đồng thời tăng cả max_user_instances:
bash
echo "fs.inotify.max_user_watches=1048576" | sudo tee -a /etc/sysctl.conf
echo "fs.inotify.max_user_instances=1024" | sudo tee -a /etc/sysctl.conf
sudo sysctl -p
Hãy thận trọng khi sử dụng mã.

<!-- 2. Cài đặt Watchman để thay thế FallbackWatcher -->

Nhìn vào dòng lỗi FallbackWatcher.js:133:33, Metro đang phải dùng trình theo dõi dự phòng của Node.js vì máy bạn chưa có Watchman. Trình dự phòng này cực kỳ tốn bộ nhớ và dễ gây tràn file watchers trên ổ HDD.
Trên Ubuntu/Debian, bạn hãy cài Watchman bằng lệnh:
bash

sudo apt update && sudo apt install watchman -y
Hãy thận trọng khi sử dụng mã.
(Nếu dùng bản phân phối Linux khác hoặc bản Ubuntu cũ không có sẵn trong apt, bạn có thể cài qua Homebrew trên Linux bằng brew install watchman).

Sau khi cài xong Watchman và chạy sudo sysctl -p, bạn khởi động lại Metro:
bash
npx react-native start --reset-cache
Hãy thận trọng khi sử dụng mã.
Bạn đang dùng bản phân phối Linux nào (Ubuntu, Linux Mint, Fedora...)? Nếu lệnh apt install watchman báo không tìm thấy gói, hãy cho tôi biết phiên bản hệ điều hành để tôi gửi cách cài đặt phù hợp.

<!-- chinh xac roi, toi tat di 1 cua so vscode thi da het loi -->

<!-- Thật tuyệt vời, nguyên nhân đã được xác định chính xác! -->
VS Code chính là tác nhân ngốn nhiều file watchers nhất khi chạy song song với React Native vì nó mặc định theo dõi toàn bộ thư mục node_modules và .git của từng cửa sổ dự án đang mở.
Để bạn có thể mở thoải mái nhiều cửa sổ VS Code mà không bao giờ bị lỗi này làm phiền nữa, bạn chỉ cần thêm một cấu hình nhỏ để VS Code bỏ qua thư mục node_modules và thư mục build:

<!-- Cấu hình VS Code để tiết kiệm File Watchers -->

<!-- 1. Mở VS Code, nhấn tổ hợp phím Ctrl + , (hoặc Cmd + ,) để mở Settings. -->
<!-- 2. Gõ vào ô tìm kiếm từ khóa: files.watcherExclude. -->
<!-- 3. Nhấn Add Pattern và thêm các đường dẫn sau (hoặc bấm biểu tượng mở file settings.json ở góc trên bên phải và dán đoạn mã này vào): -->
json
"files.watcherExclude": {
  "**/.git/objects/**": true,
  "**/.git/subtree-cache/**": true,
  "**/node_modules/**": true,
  "**/android/build/**": true,
  "**/android/.gradle/**": true,
  "**/ios/Pods/**": true
}
Hãy thận trọng khi sử dụng mã.
Cấu hình này không ảnh hưởng gì đến tính năng gợi ý code (IntelliSense) của thư viện, nhưng sẽ giúp giảm tới 90% lượng file watchers mà VS Code chiếm dụng, đồng thời giúp máy chạy trên ổ HDD nhẹ và mượt hơn hẳn.
Bây giờ bạn có thể quay lại kiểm tra xem babel-plugin-module-resolver đã nhận đường dẫn rút gọn (alias) trong dự án của bạn chưa nhé. Nếu gặp vướng mắc gì khi cấu hình alias, cứ nhắn tôi!