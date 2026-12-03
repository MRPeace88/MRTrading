// Cấu hình dùng chung cho mọi người mở chart từ link GitHub.
// Sau khi tạo Cloudflare Worker, thay dòng dưới bằng link Worker của bạn rồi Commit.
// Ai đã tự điền proxy riêng trong Cài đặt thì vẫn dùng proxy riêng của họ.
window.CHART_CONFIG = {
  proxy: 'https://chart-proxy.ten-ban.workers.dev'
};
