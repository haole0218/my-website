# iOS 打包说明

原 index.html 未修改。将本目录内容放入仓库根目录，保留隐藏目录 .github。GitHub Actions 中选择 Build unsigned iOS IPA，手动运行 Run workflow。成功后在 Artifacts 下载压缩文件，解压得到未签名 IPA。

未签名 IPA 不能直接安装；需使用符合 Apple 账户资格和设备要求的开发签名。不要将 Apple 密码或证书上传到仓库。免费签名有有效期限制。

使用 Capacitor 7，目标 iOS 15.0，优先验证 iPhone 13，再验证 iPhone 7。实际构建未运行；网络接口、跨域、后台播放、锁屏控制、音质和存储迁移均未真机验证。原网站使用第三方音乐 API，请确保内容授权。网页与 App 的本地存储不自动共享。
