Để tạo và lưu lại bản vá (patch) cho một thư viện bên thứ ba trong React Native, 
bạn nên dùng patch-package (với npm hoặc Yarn v1) hoặc lệnh patch có sẵn của trình quản lý gói (với Yarn Berry, pnpm, hoặc Bun).

<!-- Cách 1: Dùng patch-package (npm / Yarn 1) -->
<!-- Đây là cách phổ biến nhất cho các dự án React Native dùng npm hoặc Yarn bản cũ. -->

• Cài đặt thư viện. Thêm patch-package và postinstall-postinstall (bắt buộc nếu dùng Yarn) vào devDependencies.bash
# Dùng npm
npm install --save-dev patch-package

# Dùng Yarn
yarn add --dev patch-package postinstall-postinstall

• Tự động chạy patch khi cài đặt. Thêm script postinstall vào file package.json để các thành viên khác trong nhóm hoặc hệ thống CI/CD tự động áp dụng bản vá khi chạy lệnh cài đặt.json
"scripts": {
  "postinstall": "patch-package"
}


• Chỉnh sửa code thư viện. Mở thư mục node_modules/<tên-thư-viện>/ và sửa trực tiếp code tại đó (áp dụng cho cả file JavaScript lẫn file native iOS/Android bên trong node_modules).
• Tạo file patch. Chạy lệnh sau kèm đúng tên thư viện bạn vừa sửa.bash
npx patch-package <tên-thư-viện>

• Commit file patch lên Git. Một file .patch mới sẽ xuất hiện trong thư mục patches/ ở thư mục gốc dự án. Bạn chỉ cần commit thư mục này lên Git.

<!-- Cách 2: Dùng lệnh Patch tích hợp sẵn (Yarn 2+, pnpm, Bun) -->

Các trình quản lý gói hiện đại đã hỗ trợ tạo patch trực tiếp mà không cần cài thêm patch-package.

Trình quản lý gói	Bước 1: Mở thư mục sửa code	Bước 2: Xuất file Patch
Yarn (v2+)	yarn patch <tên-thư-viện>	yarn patch-commit -s <đường-dẫn-thư-mục-tạm>
pnpm	pnpm patch <tên-thư-viện>	pnpm patch-commit <đường-dẫn-thư-mục-tạm>
Bun	bun patch <tên-thư-viện>	bun patch --commit <tên-thư-viện>

(Lưu ý: Sau khi chạy lệnh ở Bước 1, terminal sẽ hiện ra một đường dẫn thư mục tạm. Bạn hãy sửa code trong thư mục tạm đó rồi mới chạy Bước 2.)

Lưu ý quan trọng trong React Native

• Sửa code native cần build lại app. Nếu bạn sửa các file .java, .kt, .m, .mm, hoặc .swift bên trong node_modules, bạn bắt buộc phải build lại ứng dụng native (npx react-native run-android / run-ios hoặc npx expo prebuild) thì thay đổi mới có hiệu lực.
• Với Expo CNG (prebuild). Nếu bạn muốn vá lỗi trực tiếp ở thư mục gốc android/ hoặc ios/ do Expo tự sinh ra (thay vì trong node_modules), hãy dùng công cụ patch-project của Expo.
Bạn đang muốn patch một thư viện cụ thể nào, đang dùng Expo, hay gặp lỗi gì khi tạo file patch? Hãy cho mình biết để mình hướng dẫn chi tiết hơn nhé.

khi chay npm i lam sao de nhan duoc package cu

Để đảm bảo khi chạy npm i luôn nhận được đúng phiên bản package cũ và giữ nguyên bản vá (patch) bạn đã tạo, bạn cần khóa cứng phiên bản thư viện trong package.json và thiết lập script tự động chạy patch-package.

<!-- 1. Khóa cứng phiên bản cũ của thư viện -->

Mặc định, package.json thường có dấu ^ hoặc ~ trước số phiên bản (ví dụ: "^1.2.3"), khiến npm i tự động tải bản cập nhật mới hơn và làm hỏng file patch.
• Xóa dấu ^ hoặc ~ trong package.json. Mở file package.json và sửa lại số phiên bản thành cố định tuyệt đối.json
"dependencies": {
  "ten-thu-vien": "1.2.3"
}

• Giữ lại file package-lock.json. Luôn commit file package-lock.json lên Git và không xóa nó trước khi cài đặt. File này ép buộc npm i tải đúng chính xác phiên bản cũ và các gói phụ thuộc đi kèm như lúc bạn tạo patch.

<!-- 2. Tự động áp dụng bản vá (Patch) khi chạy npm i -->

Để code đã sửa của bạn tự động được đè lên package cũ ngay sau khi npm i chạy xong, hãy kiểm tra 2 điều sau:
• Khai báo script postinstall. Đảm bảo trong package.json đã có dòng lệnh này:json
"scripts": {
  "postinstall": "patch-package"
}

• Kiểm tra tên file trong thư mục patches/. Tên file patch bắt buộc phải khớp với phiên bản bạn đã khóa ở Bước 1 (ví dụ: ten-thu-vien+1.2.3.patch). Nếu phiên bản cài đặt khác với tên file này, patch-package sẽ báo lỗi và bỏ qua bản vá.

<!-- 3. Lệnh cài đặt chuẩn cho đồng đội hoặc CI/CD -->

• Dùng npm ci thay cho npm i khi deploy hoặc chia sẻ code. Lệnh npm ci (Clean Install) sẽ đọc trực tiếp từ package-lock.json, cài đặt đúng 100% các phiên bản cũ mà không bao giờ tự ý nâng cấp, sau đó tự động chạy postinstall để áp dụng patch.
Bạn đang gặp tình trạng npm i tự động nâng cấp thư viện làm mất patch, hay bị báo lỗi phiên bản không khớp khi chạy postinstall? Hãy cho mình biết để mình giúp bạn xử lý cụ thể nhé.

yarn patch react-native-text-recognition
yarn run v1.22.22
error Command "patch" not found.
info Visit https://yarnpkg.com/en/docs/cli/run for documentation about this command.

Lỗi error Command "patch" not found xảy ra vì dự án của bạn đang dùng Yarn 1 (Classic - v1.22.22), trong khi lệnh yarn patch chỉ có sẵn từ bản Yarn 2 (Berry) trở lên.
Với Yarn 1, bạn cần cài và dùng thư viện patch-package theo các bước sau cho gói react-native-text-recognition:

Các bước tạo patch cho react-native-text-recognition trên Yarn 1

• Bước 1: Cài đặt patch-package. Chạy lệnh sau để cài đặt công cụ tạo patch vào devDependencies:bash
yarn add --dev patch-package postinstall-postinstall

• Bước 2: Thêm script tự động chạy patch. Mở file package.json và thêm dòng "postinstall" vào mục "scripts":json
"scripts": {
  "postinstall": "patch-package"
}

• Bước 3: Sửa code trực tiếp trong node_modules. Mở thư mục node_modules/react-native-text-recognition/ và thực hiện các chỉnh sửa bạn muốn.
• Bước 4: Xuất file patch. Chạy lệnh sau để lưu lại toàn bộ thay đổi của bạn thành file .patch:bash
yarn patch-package react-native-text-recognition

(Hoặc dùng npx patch-package react-native-text-recognition đều được).

Lưu ý để giữ bản patch khi cài lại thư viện

• Khóa phiên bản trong package.json. Xóa dấu ^ hoặc ~ trước phiên bản của react-native-text-recognition (ví dụ đổi "^0.1.0" thành "0.1.0").
• Commit lên Git. Đảm bảo bạn commit cả file yarn.lock và thư mục patches/ mới được tạo ra lên Git để sau này khi chạy yarn install, bản vá của bạn sẽ tự động được áp dụng lại.
Bạn vừa chạy xong bước cài patch-package chưa, hay có gặp lỗi gì khác khi sửa code bên trong react-native-text-recognition không?

pnpm patch react-native-text-recognition
Error: ERR_PNPM_OTHER_PM_EXPECTED

  × This project is configured to use yarn
  help: Run a one-off command with "pnpm dlx yarn <command>", or link a yarn command that follows this project's pin with "pnpm shim add yarn".

Lỗi ERR_PNPM_OTHER_PM_EXPECTED xuất hiện vì dự án của bạn đã được cấu hình khóa cứng dùng Yarn 1 (thường thông qua trường "packageManager": "yarn@1.22.22" trong package.json và file yarn.lock). Vì vậy, bạn không thể dùng lệnh của pnpm hay yarn patch (của Yarn 2+).
Bạn chỉ cần dùng đúng bộ lệnh của Yarn 1 + patch-package dưới đây để tạo patch cho react-native-text-recognition:

<!-- --------------- Các bước thực hiện chuẩn cho dự án này --------------------- -->

<!-- • Bước 1: Cài đặt patch-package bằng Yarn. Chạy đúng lệnh sau trong terminal:bash -->
# yarn add -D patch-package postinstall-postinstall

<!-- • Bước 2: Cấu hình tự động chạy khi cài gói. Mở file package.json và thêm "postinstall": "patch-package" vào phần "scripts":json -->
	"scripts": {
		"postinstall": "patch-package"
	}

<!-- • Bước 3: Chỉnh sửa code. Mở thư mục node_modules/react-native-text-recognition/ trong trình soạn thảo code (như VS Code) và sửa trực tiếp các file bạn cần. -->
<!-- • Bước 4: Tạo file patch. Chạy lệnh sau để xuất ra file .patch:bash -->
# yarn patch-package react-native-text-recognition


Lưu ý khi dùng yarn để giữ bản vá

• Đừng xóa file yarn.lock. File yarn.lock sẽ tự động khóa chặt phiên bản cũ của react-native-text-recognition mỗi khi bạn hoặc đồng đội chạy lệnh yarn (tương đương yarn install).
• Build lại app nếu sửa file native. Nếu bạn sửa code trong thư mục android/ hoặc ios/ bên trong node_modules/react-native-text-recognition/, hãy chạy lại yarn android hoặc yarn ios để cập nhật phần native.
Bạn chạy lệnh yarn add -D patch-package postinstall-postinstall ở Bước 1 có thành công không, hay terminal có báo thêm lỗi nào khác?



# ====================== Nếu gặp lỗi(khi chạy yarn install ):  =========================================================
Applying patches...

**ERROR** Failed to apply patch for package react-native-text-recognition at path
  
    node_modules/react-native-text-recognition

  This error was caused because patch-package cannot apply the following patch file:

    patches/react-native-text-recognition+1.0.2.patch

  Try removing node_modules and trying again. If that doesn't work, maybe there was
  an accidental change made to the patch file? Try recreating it by manually
  editing the appropriate files and running:
  
    patch-package react-native-text-recognition
  
  If that doesn't work, then it's a bug in patch-package, so please submit a bug
  report. Thanks!

    https://github.com/ds300/patch-package/issues
    

---
patch-package finished with 1 error(s).

# thì do:
# file patch:
diff --git a/node_modules/react-native-text-recognition/.npmignore b/node_modules/react-native-text-recognition/.gitignore
similarity index 100%
rename from node_modules/react-native-text-recognition/.npmignore
rename to node_modules/react-native-text-recognition/.gitignore
diff --git a/node_modules/react-native-text-recognition/android/build.gradle b/node_modules/react-native-text-recognition/android/build.gradle
index b76e895..5c02a97 100644
--- a/node_modules/react-native-text-recognition/android/build.gradle
+++ b/node_modules/react-native-text-recognition/android/build.gradle
@@ -2,7 +2,7 @@ buildscript {
     if (project == rootProject) {
         repositories {
             google()
-            jcenter()
+            mavenCentral()
         }
 
         dependencies {
@@ -49,7 +49,7 @@ repositories {
         url("$rootDir/../node_modules/react-native/android")
     }
     google()
-    jcenter()
+    // jcenter()
     mavenCentral()
 }

 # Tìm ra nguyên nhân chính xác 100% rồi! Lỗi nằm ở 4 dòng đầu tiên trong tệp patch của bạn:
 <!-- diff --git a/node_modules/react-native-text-recognition/.npmignore b/node_modules/react-native-text-recognition/.gitignore
similarity index 100%
rename from node_modules/react-native-text-recognition/.npmignore
rename to node_modules/react-native-text-recognition/.gitignore -->

# Tại sao lại bị lỗi này?

• Khi gói react-native-text-recognition được xuất bản lên npm, hệ thống tự động đổi tên tệp .gitignore thành .npmignore.
• Khi bạn chạy lệnh patch-package trên máy Windows của mình, nó quét thư mục và vô tình ghi nhận việc đổi tên .npmignore thành .gitignore vào tệp patch.
• Tuy nhiên, khi Yarn cài đặt lại gói từ đầu và chạy patch-package, tệp .gitignore hoặc .npmignore không khớp trạng thái nên patch-package từ chối áp dụng toàn bộ tệp patch.

# Cách khắc phục dứt điểm (Chỉ mất 10 giây)

# Bạn chỉ cần xóa bỏ 4 dòng đầu tiên liên quan đến .npmignore / .gitignore đi là xong!
• Bước 1: Mở tệp patches/react-native-text-recognition+1.0.2.patch.
• Bước 2: Xóa toàn bộ nội dung cũ và thay thế bằng đoạn mã sạch dưới đây:

diff --git a/node_modules/react-native-text-recognition/android/build.gradle b/node_modules/react-native-text-recognition/android/build.gradle
index b76e895..5c02a97 100644
--- a/node_modules/react-native-text-recognition/android/build.gradle
+++ b/node_modules/react-native-text-recognition/android/build.gradle
@@ -2,7 +2,7 @@ buildscript {
     if (project == rootProject) {
         repositories {
             google()
-            jcenter()
+            mavenCentral()
         }
 
         dependencies {
@@ -49,7 +49,7 @@ repositories {
         url("$rootDir/../node_modules/react-native/android")
     }
     google()
-    jcenter()
+    // jcenter()
     mavenCentral()
 }
Hãy thận trọng khi sử dụng mã.
# • Bước 3: Lưu tệp lại (đảm bảo góc dưới bên phải VS Code vẫn đang là LF) và chạy thử lệnh yarn patch-package trong Terminal. Lỗi sẽ biến mất hoàn toàn!