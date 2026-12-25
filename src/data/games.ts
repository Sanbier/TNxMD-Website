import {
  CatalogGameItem,
  Game,
  GameDetailItem,
  HeroGameItem,
  RelatedGameItem,
} from "@/types/game";
import { DEFAULT_CONTACT_CHANNELS } from "@/config/contacts";
import { buildSearchIndex, normalizeVi } from "@/lib/search";

export { DEFAULT_CONTACT_CHANNELS };

export const GAMES: Game[] = [
  {
    "id": "riorise-tro-choi-cua-cuoc-song",
    "slug": "riorise-tro-choi-cua-cuoc-song",
    "title": "RioRise – Trò Chơi Của Cuộc Sống",
    "category": "Di động",
    "genre": "Thế Giới Mở Hành Động & Đua Xe",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Thế giới mở đua xe và hành động đầy phiêu lưu với nhiệm vụ, multiplayer; bản tích hợp bổ sung Auto Aim, ESP 2D, Bone ESP, tăng tốc và Stream Mode.",
    "fullDescription": "RioRise – Trò Chơi Của Cuộc Sống đưa bạn vào thế giới mở rộng lớn nơi đua xe, hành động và phiêu lưu hòa quyện: lái xe qua những thành phố nhộn nhịp, tùy chỉnh xe, hoàn thành nhiệm vụ, khám phá kho báu và chơi multiplayer cùng bạn bè. Bản tích hợp dành cho iOS bổ sung bộ công cụ hỗ trợ ngắm và ESP: Auto Aim, khóa tâm 2, kiểm tra vật cản, lọc đồng đội theo màu tên, Aim địch theo phe (Sói/Cảnh Sát/Quân Đội), aim đón đầu, no recoil, ESP 2D, Bone ESP, tia định vị, tăng tốc nhân vật, tùy chỉnh FOV/tâm 2 và Stream Mode.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/d4/49/ea/d449ea6c-7c66-f4f4-408b-18682c86d2c5/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/7a/de/b4/7adeb446-5fe2-ff72-f33f-474aaed02daf/F1_1.png/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/7a/de/b4/7adeb446-5fe2-ff72-f33f-474aaed02daf/F1_1.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b9/80/a8/b980a85b-ee81-2438-a4c9-61b439c9c030/f2_1.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/89/4b/88/894b885b-1e0a-4cbc-f842-a63fbf487efc/F4_1.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/71/6b/2e/716b2ea9-716a-3c3a-f222-4350abdf0335/F4_2.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/71/5c/07/715c0711-b70c-9d50-00cc-7573240bf20d/F5_1.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/36/3a/78/363a7892-060c-d88c-09fd-eebb1e7dc9e0/F6_1.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/5a/19/c4/5a19c439-da02-ccbe-bc1c-c2e7ac2f7326/F7_1.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/54/0f/33/540f33d0-ce76-e9fe-08af-2f429563323b/F8_1.png/1920x1920bb.jpg"
    ],
    "isHot": false,
    "rating": 4.5,
    "version": "v2.13.0",
    "releaseDate": "Mới Cập Nhật",
    "developer": "Novabits Ltd",
    "status": "Mới Cập Nhật",
    "features": [
      "Hỗ Trợ Ngắm & Không Giật: Hiện Nút Nổi Auto Aim Ngoài Màn Hình",
      "Hỗ Trợ Ngắm & Không Giật: Auto Aim Tự Động (Nhấn Là Aim)",
      "Hỗ Trợ Ngắm & Không Giật: Aim Khóa Tâm 2 Khi Nhấn Bắn",
      "Hỗ Trợ Ngắm & Không Giật: Kiểm Tra Vật Cản (Wall Check)",
      "Hỗ Trợ Ngắm & Không Giật: Lọc Đồng Đội Theo Màu Tên Trên Đầu",
      "Hỗ Trợ Ngắm & Không Giật: Chế Độ Màu Tên Địch / Đồng Đội (Trên Đầu): Tự Động (Khác Màu Mình + Khóa Màu Địch) / Chỉ Aim Địch Xanh Lá Đậm (Sói) / Chỉ Aim Địch Xanh Đậm (Cảnh Sát) / Chỉ Aim Địch Nâu Đậm (Quân Đội) / Chỉ Aim Địch: Sói + Cảnh Sát + Quân Đội / Chỉ Aim Địch Tên Màu Đỏ / Bỏ Qua Đồng Đội Xanh Lá / Sói / Bỏ Qua Đồng Đội Xanh Dương / Cảnh Sát / Bỏ Qua Đồng Đội Nâu / Vàng / Cam / Bỏ Qua Đồng Đội Tím / Hồng / Tự Động + Bỏ Qua Cùng Skin Nhân Vật",
      "Hỗ Trợ Ngắm & Không Giật: Aim Địch Xanh Lá Đậm (Sói)",
      "Hỗ Trợ Ngắm & Không Giật: Aim Địch Xanh Đậm (Cảnh Sát)",
      "Hỗ Trợ Ngắm & Không Giật: Aim Địch Nâu Đậm (Quân Đội)",
      "Hỗ Trợ Ngắm & Không Giật: Khóa Cứng Địch Đang Bắn (Chống Nhảy Tâm)",
      "Hỗ Trợ Ngắm & Không Giật: Aim Đón Đầu Theo Tốc Độ Chạy Nhân Vật",
      "Hỗ Trợ Ngắm & Không Giật: Vị Trí Xương Aim (Target): Đầu (Head) / Cổ (Neck) / Ngực (Chest)",
      "Hỗ Trợ Ngắm & Không Giật: Không Giật & Không Nở Tâm (No Recoil)",
      "Hiển Thị ESP 2D • Khung Xương & Tốc Độ: Khung Hiển Thị ESP 2D Tối Giản",
      "Hiển Thị ESP 2D • Khung Xương & Tốc Độ: Hiện Khung Xương Thật (Bone ESP)",
      "Hiển Thị ESP 2D • Khung Xương & Tốc Độ: Tia Định Vị Toàn Bộ & Ngoài Màn Hình",
      "Hiển Thị ESP 2D • Khung Xương & Tốc Độ: Tăng Tốc Nhân Vật (Speed)",
      "Hiển Thị ESP 2D • Khung Xương & Tốc Độ: Hệ Số Tốc Độ Chạy",
      "Thông Số Vòng FOV Aim & Tốc Độ: Bán Kính FOV Aim (pt)",
      "Thông Số Vòng FOV Aim & Tốc Độ: Tốc Độ Bám Tâm Camera (%)",
      "Thông Số Vòng FOV Aim & Tốc Độ: Độ Đón Đầu Khi Địch Chạy (ms)",
      "Thông Số Vòng FOV Aim & Tốc Độ: Hệ Số Tốc Độ Chạy",
      "Tùy Chỉnh Vòng FOV & Tâm 2: Hiện Vòng FOV & Tâm 2 Phụ Trợ",
      "Tùy Chỉnh Vòng FOV & Tâm 2: Tinh Chỉnh Tâm 2 Trục X",
      "Tùy Chỉnh Vòng FOV & Tâm 2: Tinh Chỉnh Tâm 2 Trục Y",
      "Hiển Thị & Quay Màn Hình: Chế Độ Ẩn Quay Phim (Stream Mode)"
    ],
    "systemRequirements": {
      "os": "iOS 15.6 trở lên / iPadOS 15.6+",
      "processor": "Apple A11 Bionic trở lên",
      "memory": "Tối thiểu 3 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 3 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/vn/app/riorise-tr%C3%B2-ch%C6%A1i-c%E1%BB%A7a-cu%E1%BB%99c-s%E1%BB%91ng/id6754635946?l=vi",
    "tags": [
      "RioRise",
      "Trò Chơi Của Cuộc Sống",
      "Thế Giới Mở",
      "Đua Xe",
      "Hành Động",
      "Auto Aim",
      "ESP 2D"
    ]
  },
  {
    "id": "anh-hung-bat-diet",
    "slug": "anh-hung-bat-diet",
    "title": "Anh Hùng Bất Diệt",
    "category": "Di động",
    "genre": "Nhập Vai Idle Farm Đồ",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Game mobile RPG idle farm đồ với chiến đấu tự động, rơi đồ đầy màn hình; bản tích hợp mở khóa bất tử, một đòn kết liễu, no CD, auto đúc đồ, FPS 120 và anti-ban 5 tầng.",
    "fullDescription": "Anh Hùng Bất Diệt là tựa game mobile RPG idle farm đồ của MOCGAME, đưa người chơi vào hành trình săn trang bị qua các bí cảnh Ám Năng, đánh Boss, tự động chiến đấu và tranh tài PvP cùng Guild. Bản tích hợp dành cho iOS bổ sung bộ công cụ toàn diện: nhân sát thương, một đòn kết liễu, bất tử, đóng băng quái, bạo kích/liên kích/né đòn/phản kích 100%, không hồi chiêu, vô hạn nộ khí, tự đúc và xử lý trang bị rơi, tự đánh Boss/bí cảnh/đào mỏ, tùy chỉnh FPS 60/120, thu phóng camera, nhật ký chẩn đoán và lá chắn anti-ban 5 tầng.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/70/96/68/709668bf-2fae-57c3-89c5-3144661da855/AppIcon-0-0-1x_U007epad-0-11-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/32/88/15/328815b3-509a-b6ba-cac1-6398deaae944/1.jpg/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/32/88/15/328815b3-509a-b6ba-cac1-6398deaae944/1.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/85/b9/74/85b974c9-a6de-a12d-f7c6-f17c3073cf74/2.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/30/cb/6b/30cb6bb2-aa37-ea3a-2b77-3ef867b9bcd6/3.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f8/99/3a/f8993a2d-f808-09c9-aa7d-0959e393c7e0/4.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e5/39/67/e53967fa-4bc7-0dba-03b7-8f173c22f722/5.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/34/b1/97/34b197a2-5b82-ca6f-0725-6cb82bbbc5e0/6.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/49/6f/1c/496f1cb9-f097-dd23-b867-e5b7add1bf2d/7.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3c/41/39/3c413951-a87a-ecc0-2969-4db24c857998/8.jpg/1920x1920bb.jpg"
    ],
    "isHot": false,
    "rating": 4.9,
    "version": "v1.2.4",
    "releaseDate": "Mới Cập Nhật",
    "developer": "MOCGAME JOINT STOCK PTE. LTD.",
    "status": "Mới Cập Nhật",
    "features": [
      "Sát Thương & Phòng Thủ: Nhân Sát Thương",
      "Sát Thương & Phòng Thủ: Một Đòn Kết Liễu",
      "Sát Thương & Phòng Thủ: Bất Tử",
      "Sát Thương & Phòng Thủ: Xóa Áp Chế Lực Chiến Vượt Cấp",
      "Sát Thương & Phòng Thủ: Đóng Băng Quái",
      "Sát Thương & Phòng Thủ: Tự Động Quét Sạch Quái",
      "Sát Thương & Phòng Thủ: Bạo Kích 100%",
      "Sát Thương & Phòng Thủ: Liên Kích 100%",
      "Sát Thương & Phòng Thủ: Né Đòn 100%",
      "Sát Thương & Phòng Thủ: Phản Kích 100%",
      "Kỹ Năng, Nộ Khí & Tầm Đánh: Không Hồi Chiêu Kỹ Năng (No CD)",
      "Kỹ Năng, Nộ Khí & Tầm Đánh: Vô Hạn Nộ Khí (Xoay Kiếm Vô Tận)",
      "Kỹ Năng, Nộ Khí & Tầm Đánh: Tầm Đánh Kỹ Năng (0 = Tắt)",
      "Kỹ Năng, Nộ Khí & Tầm Đánh: Tốc Độ Đánh & Chiêu (0 = Tắt)",
      "Kỹ Năng, Nộ Khí & Tầm Đánh: Tốc Độ Di Chuyển (0 = Tắt)",
      "Tốc Độ & Phúc Lợi Server: Tốc Độ Trận Đấu (0 = Tắt)",
      "Tốc Độ & Phúc Lợi Server: Miễn Quảng Cáo (Nhận Thưởng Ngay)",
      "Tốc Độ & Phúc Lợi Server: Hút Vật Phẩm Rơi Tức Thì",
      "Tốc Độ & Phúc Lợi Server: Nhận Ngay Quà AFK, Thư & Shop 0Đ",
      "Tự Động Hóa Toàn Phần: Mở Khóa Auto Đúc Đồ & Tốc Độ Lv.1",
      "Tự Động Hóa Toàn Phần: Tự Đúc & Xử Lý Trang Bị Rơi (Tắt / Tự Đúc + Mặc Tăng Lực Chiến & Tách / Tự Đúc + Chỉ Tách Đồ Thấp / Tự Đúc (Dừng Khi Có Đồ Mạnh))",
      "Tự Động Hóa Toàn Phần: Tự Đánh Boss & Nhận Quà Chương",
      "Tự Động Hóa Toàn Phần: Tự Đánh & Chọn Cửa Bí Cảnh",
      "Tự Động Hóa Toàn Phần: Tự Đào Mỏ & Gom Khoáng VIP",
      "Đồ Họa, Camera & Hiệu Năng: Mở Khóa Khung Hình (FPS) (Mặc Định (Gốc) / 60 FPS (Mượt) / 120 FPS (Tối Đa))",
      "Đồ Họa, Camera & Hiệu Năng: Giảm Lag Treo Máy (Ẩn Đạn & Rung)",
      "Đồ Họa, Camera & Hiệu Năng: Bỏ Qua Hoạt Ảnh Rút Thẻ & Tân Thủ",
      "Đồ Họa, Camera & Hiệu Năng: Thu Phóng Camera Rộng (0 = Tắt)",
      "Chẩn Đoán Runtime & Crash: Ghi Nhật Ký Đột Biến 4 Bước",
      "Chẩn Đoán Runtime & Crash: Xem Trạng Thái V8 & Log Mới Nhất",
      "Chẩn Đoán Runtime & Crash: Xuất Báo Cáo Đầy Đủ Ra Documents",
      "Chẩn Đoán Runtime & Crash: Kiểm Tra Lịch Sử Crash AppKillLog",
      "Kiểm Định & Bộ Đệm Log: Chạy Tự Kiểm Định 4 Bước V8",
      "Kiểm Định & Bộ Đệm Log: Xóa Bộ Đệm Nhật Ký Phiên Này",
      "Lá Chắn Anti-Ban 5 Tầng: Lá Chắn Anti-Ban & Chặn Telemetry",
      "Lá Chắn Anti-Ban 5 Tầng: Tự Ngắt Mod Mạnh Khi Vào PvP",
      "Lá Chắn Anti-Ban 5 Tầng: Đồng Bộ Lại Cầu Nối V8 Ngay",
      "Giao Diện: Tùy Chọn Màu",
      "Giao Diện: Kích Thước (100% / 125% / 150% / 200%)",
      "Giao Diện: Ẩn/Hiện Khi Quay/Chụp Màn Hình",
      "Giao Diện: Chế Độ",
      "Cấu Hình: Tên Cấu Hình",
      "Cấu Hình: Lưu Cấu Hình",
      "Cấu Hình: Tải Cấu Hình",
      "Cấu Hình: Đặt Lại Cấu Hình Gốc",
      "Cấu Hình: Tự Động Lưu Cấu Hình"
    ],
    "systemRequirements": {
      "os": "iOS 14.0 trở lên / iPadOS 14.0+",
      "processor": "Apple A11 Bionic trở lên",
      "memory": "Tối thiểu 3 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 6 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/vn/app/anh-h%C3%B9ng-b%E1%BA%A5t-di%E1%BB%87t/id6751106279?l=vi",
    "tags": [
      "Anh Hùng Bất Diệt",
      "Idle RPG",
      "Nhập Vai",
      "Farm Đồ",
      "MOCGAME",
      "Anti-Ban 5 Tầng"
    ]
  },
  {
    "id": "zingspeed-mobile",
    "slug": "zingspeed-mobile",
    "title": "ZingSpeed Mobile",
    "category": "Di động",
    "genre": "Đua Xe Tốc Độ 3D Esports",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Đấu trường đua xe tốc độ 3D huyền thoại của VNG với bộ tinh chỉnh động cơ, auto CWW/WCW, mở khóa Cơ Giáp T-Series và auto đua 120 map replay.",
    "fullDescription": "ZingSpeed Mobile mang đến những đường đua rực lửa đòi hỏi kỹ năng Drift và kiểm soát N2O điêu luyện. Bản tích hợp nâng cấp toàn diện hệ thống truyền động xe đua, hỗ trợ tự động bắn Boost CWW/WCW chuẩn xác, đồng bộ kho Siêu Xe và Cơ Giáp T-Series ra sảnh lẫn trong trận, kèm hệ thống Auto Replay 120 bản đồ cày trận tự động 24/7 trên iOS.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b3/37/b6/b337b68e-aa18-c58f-27ad-10b2027b3d73/AppIcon-1x_U007emarketing-0-10-0-85-220-0.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/19/c8/54/19c85421-ca55-5a1a-f75e-a60efa6cdd62/1.jpg/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/19/c8/54/19c85421-ca55-5a1a-f75e-a60efa6cdd62/1.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/13/28/2a/13282a8f-5694-45a2-b3ee-3878b7e31491/2.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/36/b4/fd/36b4fd2d-92aa-356c-a605-3e2fe3ce4972/3.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/18/02/39/180239e0-9664-cf6c-f257-970e603eb61c/4.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/8c/19/46/8c1946e0-e02c-9a9b-054b-043dc6465d71/7.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/8d/93/0c/8d930c5f-6ff3-b9a2-95cb-bff7887c1b69/5.jpg/1920x1920bb.jpg"
    ],
    "isHot": true,
    "rating": 4.9,
    "version": "v1.55.027341",
    "releaseDate": "Mới Cập Nhật",
    "developer": "VNG CORPORATION",
    "status": "HOT",
    "features": [
      "Động Cơ & Lái: Cường Hóa Động Cơ & Gia Tốc Xe (Tùy Chỉnh Hệ Số 1.0x – 2.5x)",
      "Động Cơ & Lái: Giữ Tốc Độ Tối Đa Khi Vào Cua Gắt, Chống Tụt Tốc",
      "Động Cơ & Lái: Chống Đứt Drift Khi Va Quệt & Tăng Độ Nhạy Đánh Lái",
      "Boost Nhỏ & N2O Lớn: Mở Khóa Boost Nhỏ Liên Tục (Tiểu Phun / Không Phun / Song Phun / Lạc Địa)",
      "Boost Nhỏ & N2O Lớn: Tự Động Bắn Boost Nhỏ & Kích Hoạt 1 Chạm Thành CWW / WCW",
      "Boost Nhỏ & N2O Lớn: Tăng Tốc Tích Khí N2O Lớn Khi Drift (Tùy Chỉnh 1.0x – 5.0x)",
      "Boost Nhỏ & N2O Lớn: Bảo Toàn 100% Thanh N2O Khi Va Tường & Tự Động Bơm Đầy Bình N2O Liên Tục",
      "Siêu Xe & Cơ Giáp: Mở Khóa Toàn Bộ Siêu Xe, Cơ Giáp T-Series & Skin Hiếm Trong Kho Xe",
      "Siêu Xe & Cơ Giáp: Tự Động Mang Xe & Skin Đang Xem Ra Sảnh Chính Và Vào Trận Đua",
      "Siêu Xe & Cơ Giáp: Đồng Bộ Chỉ Số Động Cơ & Gia Tốc Theo Chuẩn Siêu Xe / Cơ Giáp Đang Chọn",
      "Siêu Xe & Cơ Giáp: Biến Hình Robot Cơ Giáp / Giải Giáp Tức Thì, Bung Cánh Gió, Mở Cửa & Đèn Neon 7 Màu",
      "Auto Đua .REP (Full 120 Map): Tích Hợp Sẵn Kho 120 Map Replay Chuẩn Top 1 Trong Bản Cài",
      "Auto Đua .REP (Full 120 Map): Tự Động Đua Bám Đường, Tự Drift Tích N2O, Tự Bắn CWW Về Đích",
      "Tự Động Cày Trận 24/7: Tự Tìm Trận, Tự Sẵn Sàng, Tự Đua Tiếp & Tự Ghép Lại (Đua Đơn / Đua Đội / Phòng Chờ)"
    ],
    "systemRequirements": {
      "os": "iOS 13.0 trở lên / iPadOS 13.0+",
      "processor": "Apple A12 Bionic trở lên",
      "memory": "Tối thiểu 3 GB RAM (Khuyên dùng 4 GB+)",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 8 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/vn/app/zingspeed-mobile/id1435297178?l=vi",
    "tags": [
      "ZingSpeed Mobile",
      "Đua Xe 3D",
      "VNG",
      "Cơ Giáp T-Series",
      "Auto CWW",
      "Auto Replay 120 Map"
    ],
    "views": "134.2K"
  },
  {
    "id": "gambit-hero",
    "slug": "gambit-hero",
    "title": "Gambit Hero: Vận Mệnh Anh Hùng",
    "category": "Di động",
    "genre": "Chiến Thuật Đấu Trường Anh Hùng",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Đấu trường chiến thuật Gambit Hero với khả năng dọn quái 1 đòn, bạo kích 100%, gia tốc trận đấu x30, tự thắng PvP và rút thưởng miễn phí.",
    "fullDescription": "Gambit Hero: Vận Mệnh Anh Hùng kết hợp chiều sâu chiến thuật dàn trận cùng nhịp độ giao tranh dồn dập. Bản tích hợp hỗ trợ tối đa sức mạnh đội hình với hệ số nhân sát thương x10, bạo kích tuyệt đối 100%, không hồi chiêu, tự động giành chiến thắng PvP, tốc độ trận đấu x30 và tính năng rút thưởng miễn phí siêu nổ hũ.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/19/47/09/19470939-13bf-69d0-d12b-52389877ebb5/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/29/06/5b/29065b82-d631-41f6-2e26-097681d3b956/5.png/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/29/06/5b/29065b82-d631-41f6-2e26-097681d3b956/5.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/58/a4/78/58a478ac-f4bb-3b18-3461-6c9c077f3db4/4.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/12/a8/9b/12a89b7a-c417-a4d2-0c99-6b3d428f4629/1.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/65/58/96/655896e5-6d64-9f4f-28e3-9d70cfe2ed69/3.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/eb/79/bb/eb79bb6e-bf30-151d-c2a4-5e42ee521d5b/2.png/1920x1920bb.jpg"
    ],
    "isHot": true,
    "rating": 4.8,
    "version": "v1.4.5",
    "releaseDate": "Mới Cập Nhật",
    "developer": "Gzone Group Company Limited",
    "status": "HOT",
    "features": [
      "Hạ Gục Mục Tiêu 1 Đòn (Diệt Quái Tức Thì Với 1 Chạm)",
      "Bật Tăng Sát Thương & Hệ Số Nhân Sát Thương (x10)",
      "Luôn Bạo Kích 100% (Chí Mạng Tuyệt Đối Mọi Đòn Đánh)",
      "Tăng Tốc Đánh Cực Đại & Xóa Thời Gian Hồi Chiêu",
      "Chế Độ Bất Tử Toàn Đội Hình Trong Trận",
      "Bất Tử Kết Hợp Tự Động Thắng Đấu Trường PvP",
      "Bật Ghi Đè Tốc Độ Trận Đấu & Hệ Số Gia Tốc x30",
      "[Nhấn] Thắng Trận Ngay Tức Thì",
      "[Nhấn] Dọn Sạch Toàn Bộ Quái Trên Màn Hình",
      "Rút Thưởng Miễn Phí (Rút Thưởng Không Tốn Lượt) & Mở Khóa VIP",
      "Rút Thưởng Bùng Nổ (Tăng Tỷ Lệ Siêu Nổ Hũ)"
    ],
    "systemRequirements": {
      "os": "iOS 13.0 trở lên / iPadOS 13.0+",
      "processor": "Apple A11 Bionic trở lên",
      "memory": "Tối thiểu 3 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 2.5 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/vn/app/gambit-hero-v%E1%BA%ADn-m%E1%BB%87nh-anh-h%C3%B9ng/id6760814949",
    "tags": [
      "Gambit Hero",
      "Vận Mệnh Anh Hùng",
      "Chiến Thuật",
      "Auto PvP",
      "Rút Thưởng Miễn Phí"
    ],
    "views": "64.7K"
  },
  {
    "id": "magic-defense",
    "slug": "magic-defense",
    "title": "Magic Defense: Pháp Sư Co-op",
    "category": "Di động",
    "genre": "Thủ Thành Phép Thuật Co-op TD",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Bảo vệ Tháp Phép Thuật cùng đồng đội trong Magic Defense với sát thương x100, mở khóa toàn bộ tướng Lv15, phép thuật thức tỉnh và bộ skin đỏ.",
    "fullDescription": "Magic Defense: Co-op Wizard TD đưa người chơi vào cuộc chiến bảo vệ tòa tháp ma thuật cuối cùng trước binh đoàn quái vật bóng tối. Bản tích hợp cung cấp sức mạnh toàn diện: nhân sát thương lên tới 100x, đóng băng quái, tự động thắng màn, mở khóa toàn bộ anh hùng cấp 15, thức tỉnh phép thuật tối đa, mở full skin cùng đặc quyền VVIP không quảng cáo.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/df/65/f3/df65f3a0-d07a-87b4-1279-b90e4619a932/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/45/51/b0/4551b07b-ca5e-4e82-81cb-bc411b9eed1e/ASO_EN_IOS_shot1.png/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/45/51/b0/4551b07b-ca5e-4e82-81cb-bc411b9eed1e/ASO_EN_IOS_shot1.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/db/38/6d/db386ded-50cc-859b-e20c-84b56df9e996/ASO_EN_IOS_shot2.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/1a/3a/f5/1a3af59c-ed4c-a4ad-a10f-aa225e8b181b/ASO_EN_IOS_shot3.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/42/b5/9b/42b59bb0-e72e-78d8-eaae-370015053b5d/ASO_EN_IOS_shot6.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3d/09/66/3d09664d-a996-a48d-405d-a0dee700d7b8/ASO_EN_IOS_shot4.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/4c/99/a8/4c99a809-d1dd-4252-0fbb-7062ba951379/ASO_EN_IOS_shot5.png/1920x1920bb.jpg"
    ],
    "isHot": true,
    "rating": 4.9,
    "version": "v1.1.11",
    "releaseDate": "Mới Cập Nhật",
    "developer": "Teamsparta Inc.",
    "status": "HOT",
    "features": [
      "Chiến Đấu & Phòng Thủ: Hạ Gục 1 Đòn & Hệ Số Nhân Sát Thương (1x–100x)",
      "Chiến Đấu & Phòng Thủ: 100% Bạo Kích & Cường Hóa Kỹ Năng Phép Thuật",
      "Chiến Đấu & Phòng Thủ: Bất Tử (God Mode) & Đóng Băng Toàn Bộ Quái Vật",
      "Chiến Đấu & Phòng Thủ: Tăng Tốc Chiến Đấu & Tùy Chỉnh Tốc Độ Game (1x–10x)",
      "Chiến Đấu & Phòng Thủ: Dọn Sạch Quái Toàn Màn & Tự Động Thắng (AutoWin)",
      "Triệu Hồi & Phép Thuật: Mở Khóa Đầy Đủ Anh Hùng Triệu Hồi (Full Hero Summon)",
      "Triệu Hồi & Phép Thuật: Mở Khóa Toàn Bộ Phép Thuật (Full Spells)",
      "Mở Khóa & Nâng Cấp: Full Anh Hùng Cấp 15, Max Level & Thức Tỉnh Phép Thuật",
      "Mở Khóa & Nâng Cấp: Mở Khóa Full Trang Phục (Skins) & Dòng Thuộc Tính Đỏ (Red Traits)",
      "VIP & Tiện Ích: Mở Khóa VIP/VVIP, Loại Bỏ Quảng Cáo (Ad-Free) & Tối Ưu Cài Đặt IPA"
    ],
    "systemRequirements": {
      "os": "iOS 13.0 trở lên / iPadOS 13.0+",
      "processor": "Apple A11 Bionic trở lên",
      "memory": "Tối thiểu 3 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 2 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/vn/app/magic-defense-ph%C3%A1p-s%C6%B0-co-op/id6778703795",
    "tags": [
      "Magic Defense",
      "Pháp Sư Co-op",
      "Tower Defense",
      "Full Hero",
      "VVIP Unlock"
    ],
    "views": "58.3K"
  },
  {
    "id": "zawar-survival-vn",
    "slug": "zawar-survival-vn",
    "title": "ZAWar: Survival VN",
    "category": "Di động",
    "genre": "Sinh Tồn Tận Thế & Ghép Balo Chiến Thuật",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Sinh tồn giữa đại dịch đột biến bằng chiến thuật sắp xếp Balo vũ khí kết hợp 1 hit diệt quái, đóng băng mục tiêu, thêm vàng và auto ghép đồ.",
    "fullDescription": "ZAWar: Survival VN đặt bạn vào vai chiến binh cuối cùng bảo vệ căn cứ nhân loại trước làn sóng quái vật cơ khí và đột biến. Bản tích hợp giúp tối ưu hoàn toàn trải nghiệm: 1 hit diệt quái, bất tử, đóng băng quái vật, không giới hạn hồi chiêu, mở rộng tầm bắn tối đa, cộng vàng trực tiếp trong trận, tự động chọn thẻ kỹ năng và tự ghép trang bị.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b2/19/c8/b219c873-a232-53bc-7810-3344ccba22e8/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/34/96/01/34960132-9ad7-e20c-8b61-e974bb39547b/1242x2688_-_DO_HOA_CHIBI_TAN_THE__U2013_DA_TAY_U002c_DA_MAT__U200b_copy.jpg/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/34/96/01/34960132-9ad7-e20c-8b61-e974bb39547b/1242x2688_-_DO_HOA_CHIBI_TAN_THE__U2013_DA_TAY_U002c_DA_MAT__U200b_copy.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0f/8b/2d/0f8b2d8c-c324-310f-c0b8-c1be68e1ff4c/1242x2688_-_BALO_CHIEN_THUAT_-_GHEP_VU_KHI_CUC_DA__U200b_copy.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/75/79/e7/7579e75a-591b-2536-a474-498fa29425b9/1242x2688_-_TIEN_HOA_ANH_HUNG_-_MO_KHOA_SUC_MANH_MOI__U200b_copy.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f5/9f/b6/f59fb62e-edd8-9ca9-acff-85230e37b10e/1242x2688_-_RA_DON_THAN_TOC__U2013_QUYET_DINH_TRONG_TICH_TAC_copy.jpg/1920x1920bb.jpg"
    ],
    "isHot": false,
    "rating": 4.8,
    "version": "v5.0",
    "releaseDate": "Mới Cập Nhật",
    "developer": "ZIE VN COMPANY LIMITED",
    "status": "Mới Cập Nhật",
    "features": [
      "Hạ Gục Quái Vật 1 Hit Tức Thì",
      "Tùy Chỉnh Hệ Số Sát Thương Linh Hoạt",
      "Chế Độ Bất Tử Bảo Vệ Cứ Điểm Tuyệt Đối",
      "Tùy Chỉnh Gia Tốc Tốc Độ Trận Đấu",
      "Đóng Băng Toàn Bộ Quái Vật Trên Bản Đồ",
      "Tự Động Tiêu Diệt Quái Vật Liên Tục",
      "Không Giới Hạn Thời Gian Hồi Chiêu Kỹ Năng",
      "Tăng Tầm Kỹ Năng & Phạm Vi Tấn Công Tối Đa",
      "Thêm Vàng Trực Tiếp Ngay Trong Trận Đấu",
      "Auto Chọn Thẻ Kỹ Năng & Auto Ghép Trang Bị Trong Trận",
      "Loại Bỏ Hoàn Toàn Quảng Cáo"
    ],
    "systemRequirements": {
      "os": "iOS 13.0 trở lên / iPadOS 13.0+",
      "processor": "Apple A11 Bionic trở lên",
      "memory": "Tối thiểu 2 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 1.5 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/vn/app/zawar-survival-vn/id6760102204?l=vi",
    "tags": [
      "ZAWar Survival",
      "Balo Chiến Thuật",
      "Sinh Tồn",
      "Auto Ghép Đồ",
      "Thêm Vàng"
    ],
    "views": "49.1K"
  },
  {
    "id": "pixel-defenders",
    "slug": "pixel-defenders",
    "title": "Pixel Defenders: Merge TD Game",
    "category": "Di động",
    "genre": "Thủ Thành Hợp Nhất Chiến Thuật Pixel",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Thủ thành hợp nhất anh hùng phong cách Pixel với 1 hit quái và boss, bội số sát thương x50, qua wave nhanh, thắng hoàn hảo 3 sao và tốc độ x10.",
    "fullDescription": "Pixel Defenders: Merge TD Game mang đến thế giới thủ thành pixel đầy màu sắc lấy cảm hứng từ Fortias Saga, nơi bạn triệu hồi và hợp nhất đội hình anh hùng chống lại những đợt quái bất tận. Bản tích hợp hỗ trợ 1 hit hạ gục cả quái lẫn Boss, nhân sát thương x50, bất tử, chuyển wave tức thì, đạt chiến thắng hoàn hảo 3 sao và bỏ qua quảng cáo nhận thưởng.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/ed/dd/31/eddd31db-8ed8-799e-d668-e18d3c32a727/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c8/49/81/c849811a-2c66-5a78-6454-60d1b40d4302/1.1290x2796.png/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c8/49/81/c849811a-2c66-5a78-6454-60d1b40d4302/1.1290x2796.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/71/12/01/71120114-1257-dd7a-0151-48db0da267fe/3.1290x2796.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/18/1c/83/181c838d-3029-98e7-b1fc-45ee5f25d909/4.1290x2796.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/04/c2/b1/04c2b168-d884-d21a-d7fb-7efbf57f3b86/7.1290x2796.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/12/5f/2b/125f2b30-0305-4335-1c04-2cf530f4d5d8/6.1290x2796.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/84/06/cf/8406cf93-1a20-4b90-dca9-61ac99b2e8ee/5.1290x2796.png/1920x1920bb.jpg"
    ],
    "isHot": false,
    "rating": 4.8,
    "version": "v1.0.13",
    "releaseDate": "Mới Cập Nhật",
    "developer": "ONDI TECHNOLOGY JSC",
    "status": "Mới Cập Nhật",
    "features": [
      "1 Hit Hạ Gục Quái Vật & Boss Cấp Cao",
      "Tùy Chỉnh Bội Số Sát Thương (x1 – x50)",
      "Tự Động Diệt Sạch Toàn Bộ Quái Trên Màn Hình",
      "Chế Độ Bất Tử Thành Lũy & Đội Hình",
      "Tùy Chỉnh Chiến Thắng & Đẩy Nhanh Tiến Độ Ải",
      "Chuyển Nhanh Qua Đợt Quái (Wave) Kế Tiếp",
      "Đạt Thắng Hoàn Hảo 3 Sao Mọi Màn Chơi",
      "Kích Hoạt Tăng Tốc Game & Tùy Chỉnh Tốc Độ (x1 – x10)",
      "Bỏ Qua Quảng Cáo & Nhận Ngay Phần Thưởng Miễn Phí"
    ],
    "systemRequirements": {
      "os": "iOS 13.0 trở lên / iPadOS 13.0+",
      "processor": "Apple A11 Bionic trở lên",
      "memory": "Tối thiểu 2 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 1.5 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/vn/app/pixel-defenders-merge-td-game/id6761761522?l=vi",
    "tags": [
      "Pixel Defenders",
      "Merge TD",
      "Thủ Thành Pixel",
      "Thắng 3 Sao",
      "Speed x10"
    ],
    "views": "43.6K"
  },
  {
    "id": "soul-knight-prequel",
    "slug": "soul-knight-prequel",
    "title": "Kỵ Sĩ Nguyên Khí Tiền Truyện",
    "category": "Di động",
    "genre": "Nhập Vai Hành Động ARPG Pixel",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Phiêu lưu hành động ARPG pixel đỉnh cao trong thế giới Soul Knight với bộ công cụ chiến đấu toàn diện, auto dungeon Pandora, loot đồ đỏ và tối ưu đồ họa.",
    "fullDescription": "Kỵ Sĩ Nguyên Khí Tiền Truyện (Soul Knight Prequel) đưa người chơi vào thế giới pixel hoài cổ đầy cuốn hút với lối chơi cày cuốc ARPG chặt chém thời gian thực. Bản tích hợp cao cấp hỗ trợ đầy đủ 6 phân hệ tính năng: từ bất tử, no CD, one hit, tùy chỉnh sát thương đến tự động tele, auto đánh, tự nhặt trang bị Thái Cổ/Viễn Cổ/Tai Họa, vượt ải Pandora cấp tốc và công cụ tối ưu FPS mượt mà cho mọi dòng máy iOS.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/3e/1a/77/3e1a771e-f679-4d71-5140-b89060b34f4c/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/1a/6a/f9/1a6af976-cbd5-bf1f-121b-2ddf7c1435bb/ios_2796_1290__U82f1.jpg/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/1a/6a/f9/1a6af976-cbd5-bf1f-121b-2ddf7c1435bb/ios_2796_1290__U82f1.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e9/22/46/e922460d-de1b-8bcf-99b5-f0c02e68bb9f/1.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f6/5b/81/f65b81d1-82b5-e3d9-5b67-cbffe46aee44/2.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/bb/97/4a/bb974aa6-8ae7-7866-783c-23f20f24e414/3.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d5/62/1d/d5621d57-94fa-96ff-c27b-d3c603184440/6.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/49/cb/40/49cb40a8-5f11-2b40-8da5-9de335869d57/4.jpg/1920x1920bb.jpg"
    ],
    "isHot": true,
    "rating": 4.9,
    "version": "v1.13.0",
    "releaseDate": "Mới Cập Nhật",
    "developer": "ChillyRoom Inc. / Banking Technology",
    "status": "HOT",
    "features": [
      "Chiến Đấu: Bất Tử, No CD, Tầm Đánh Toàn Màn Hình, Vô Hạn Mana",
      "Chiến Đấu: Tùy Chỉnh Mức Dame, One Hit 1 HP, Tốc Đánh x100.0, Tốc Chạy x2.0, Tốc Game x2.0",
      "Tự Động: Tự Tele Độc Lập (30ms), Tự Diệt Toàn Bộ Quái MAX Độc Lập",
      "Tự Động: Tự Đánh (Nhịp 120ms, Giữ 40ms), Tự Xuất Kỹ Năng (Nhịp 2.0s)",
      "Tự Động: Tự Nhặt & Bộ Lọc Loot Thông Minh (Chỉ Thu Thập Đồ Cam + Đỏ)",
      "Tự Động: Phân Loại Cao Cấp Chỉ Loot Trang Bị Viễn Cổ / Thái Cổ / Tai Họa & Lưu Cài Đặt",
      "Dungeon: Hiển Thị Quái Vật, Bộ Lọc Chỉ Hiện Boss, Tự Động Vượt Ải Nhanh (Pandora Lv6 1–1000 Lượt)",
      "Dungeon: Tùy Chỉnh Trễ Dungeon (20.8s), Hỗ Trợ Map Thường (Đồng Cỏ Phía Nam), Tự Vào Map",
      "Dungeon: Auto Bug Logic 2 (1–1000 Boss, Delay 0.1s), Auto Pandora & Auto Pandora VIP",
      "Dungeon: Di Chuyển Xuyên Tường (Noclip), Dừng Sương Mù & Xóa Toàn Bộ Sương Che",
      "Setup Duyên: Tự Thu Thập Duyên Thường, Kỹ Năng Duyên, Duyên Trong Mơ, Lọc Phẩm Cấp (Lam, Cam, Đỏ)",
      "Setup Duyên: Quét Bộ Nhớ Danh Sách Duyên Thực Thời, Thu Thập Duyên Tai Họa 4 Ô Độc Quyền",
      "Tối Ưu: Tự Động Theo Cấu Hình Máy, Chế Độ Máy Yếu, Giảm Render (0.6), Giảm Texture, Xóa Map, Ẩn Quái",
      "Tối Ưu: Preset Wave Lớn (Low + 55% + 30 FPS + Mid1 + Ẩn), Kiểm Tra Sửa Lag, Quản Lý Hook Log & Log Vàng",
      "Phòng Lab: Xả Trang Bị Scene Thực Tế, Tùy Biến Chu Kỳ Nguyên Liệu, Thử Nghiệm Số Lượng 999,999"
    ],
    "systemRequirements": {
      "os": "iOS 13.0 trở lên / iPadOS 13.0+",
      "processor": "Apple A11 Bionic trở lên",
      "memory": "Tối thiểu 3 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 3.5 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/vn/app/k%E1%BB%B5-s%C4%A9-nguy%C3%AAn-kh%C3%AD-ti%E1%BB%81n-truy%E1%BB%87n/id6742478967?l=vi",
    "tags": [
      "Soul Knight",
      "ARPG",
      "Pixel Art",
      "Chiến Đấu",
      "Auto Loot",
      "Pandora VIP",
      "Setup Duyên",
      "Tối Ưu FPS"
    ],
    "views": "112.4K"
  },
  {
    "id": "mini-world-royale",
    "slug": "mini-world-royale",
    "title": "Mini World Royale",
    "category": "Di động",
    "genre": "Bắn Súng Sinh Tồn 3D",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Đấu trường sinh tồn phong cách Mini World sống động trên iOS với hệ thống ngắm bắn và định vị quang học nâng cao.",
    "fullDescription": "Mini World Royale mang thế giới khối hộp độc đáo vào đấu trường sinh tồn kịch tính. Người chơi tham gia các trận chiến thời gian thực, thu thập trang bị và sinh tồn giữa hàng chục đối thủ trên nền tảng iOS.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/e6/db/35/e6db3559-bfa7-081c-7210-329187a8dc2b/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5e/c8/5b/5ec85be0-3bd1-a464-2928-5476ae82becf/A_U0309NH_1_VI.png/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5e/c8/5b/5ec85be0-3bd1-a464-2928-5476ae82becf/A_U0309NH_1_VI.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a1/47/56/a1475661-fd50-9a77-7ff3-799095e32d39/A_U0309NH_2_VI.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d8/e5/c5/d8e5c5bc-5b0d-0a3f-19cd-e281c70934e7/2.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/94/87/57/94875755-1911-7a05-e164-a5240e5343c7/_U538b_U7f29.png/1920x1920bb.jpg"
    ],
    "isHot": true,
    "rating": 4.9,
    "version": "v1.0.71",
    "releaseDate": "Mới Cập Nhật",
    "developer": "Hainan Mengxing Technology Co.,Ltd",
    "status": "HOT",
    "features": [
      "Tự Dẫn Đạn Chuẩn Xác (Không Xoay Màn Hình)",
      "Tự Xoay Tâm Ngắm (Tự Động Khóa Mục Tiêu)",
      "Kiểm Tra Vật Cản Thực (Không Khóa Xuyên Tường)",
      "Ưu Tiên Khóa Đầu 100% & Tùy Chỉnh Cao Độ Tâm",
      "Tùy Chỉnh Bán Kính Vòng Ngắm (FOV) & Độ Nhạy Tâm",
      "Độ Giật 0% & Chuẩn Tâm Tuyệt Đối 100%",
      "Tăng Tốc Độ Di Chuyển (Speed Boost Lên Đến x5)",
      "Nhảy Cao Siêu Cấp (Jump High Tùy Chỉnh x10)",
      "Hiển Thị Khung Định Vị ESP, Tia Radar, Thanh Máu & Cự Ly (1000m)",
      "Phân Biệt Màu Mục Tiêu: Lộ Diện (Đỏ) / Sau Tường (Cam) / Đồng Đội (Xanh)",
      "Dựng Khung Xương 3D Chuẩn (15 Khớp Động)",
      "Tùy Chọn Ẩn/Hiện Hiển Thị Đồng Đội"
    ],
    "systemRequirements": {
      "os": "iOS 13.0 trở lên / iPadOS 13.0+",
      "processor": "Apple A11 Bionic trở lên",
      "memory": "Tối thiểu 3 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 3 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/vn/app/mini-world-royale/id6736969466",
    "tags": [
      "Mini World",
      "Sinh Tồn",
      "Shooter",
      "iOS Exclusive"
    ],
    "views": "64.2K"
  },
  {
    "id": "dau-nho-noi-gian",
    "slug": "dau-nho-noi-gian",
    "title": "Đậu Nhỏ Nổi Giận",
    "category": "Di động",
    "genre": "Chiến Thuật Thủ Thành",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Tựa game thủ thành chiến thuật bảo vệ thành lũy vui nhộn với đồ họa sống động và hệ thống hợp nhất đậu độc đáo trên iOS.",
    "fullDescription": "Đậu Nhỏ Nổi Giận đưa người chơi vào các trận chiến phòng thủ căng thẳng trước làn sóng quái vật. Hợp nhất, nâng cấp các giống đậu chiến binh và triển khai kỹ năng tối thượng để giữ vững căn cứ.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/18/95/54/189554fb-f695-1003-b43f-7f9c51edf044/AppIcon-0-0-1x_U007epad-0-1-85-220.jpeg/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/32/f8/21/32f821f9-e80c-3506-969e-d82fa15c11e1/01.jpg/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/32/f8/21/32f821f9-e80c-3506-969e-d82fa15c11e1/01.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/86/bc/47/86bc4704-f33e-bf8b-4040-2b6c0b8c69de/02.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3a/c2/37/3ac237e2-60a9-76dd-7422-59ebd33bf88d/03.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/4b/c8/da/4bc8da9f-216c-f496-c89a-227910c7e734/04.jpg/1920x1920bb.jpg"
    ],
    "isHot": true,
    "rating": 4.8,
    "version": "v1.0",
    "releaseDate": "Mới Cập Nhật",
    "developer": "CMN VIETNAM ONLINE JOINT STOCK COMPANY",
    "status": "HOT",
    "features": [
      "Hạ Địch 1 Chạm (One-Hit KO)",
      "Khuếch Đại Hệ Số Sát Thương Đột Phá",
      "Hệ Số Tỉ Lệ Đòn Đánh Chí Mạng",
      "Bất Tử Thành Lũy & Căn Cứ Phòng Thủ",
      "Tự Động Hồi Sinh Miễn Phí",
      "Phạm Vi Tấn Công Toàn Bộ Bản Đồ",
      "Đóng Băng Toàn Bộ Làn Sóng Quái Vật",
      "Làm Chậm Tốc Độ Di Chuyển Quái (80%)",
      "Dọn Sạch Toàn Bộ Quái Trên Màn Hình",
      "Thắng Nhanh Màn Chơi Hiện Tại",
      "Kỹ Năng & Hồi Chiêu Đậu 0 Giây",
      "Tăng Cấp Sao Toàn Bộ Đậu (+1 Star)",
      "Mở Khóa Toàn Bộ Ô Trồng Cây",
      "Luôn Cho Phép Hợp Nhất Không Giới Hạn",
      "Triển Khai Đậu Miễn Phí (0 Nắng Tiêu Thụ)",
      "Tăng Tốc Trận Đấu Mượt Mà",
      "Tùy Chỉnh Mức Tốc Độ Trận Đấu",
      "Khuếch Đại Hệ Số Kinh Nghiệm (EXP)",
      "Lên Cấp Lập Tức Chọn Thẻ Kỹ Năng",
      "Mở Khóa Vòng Quay May Mắn",
      "Mở Cửa Hàng Ánh Nắng Tự Do",
      "Mở Khóa Toàn Bộ Đặc Quyền & Bỏ Qua Quảng Cáo"
    ],
    "systemRequirements": {
      "os": "iOS 12.0 trở lên / iPadOS 12.0+",
      "processor": "Apple A10 Fusion trở lên",
      "memory": "Tối thiểu 2 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 2 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/vn/app/%C4%91%E1%BA%ADu-nh%E1%BB%8F-n%E1%BB%95i-gi%E1%BA%ADn/id6792679853?l=vi",
    "tags": [
      "Đậu Nhỏ",
      "Thủ Thành",
      "Chiến Thuật",
      "iOS Exclusive"
    ],
    "views": "49.5K"
  },
  {
    "id": "thu-cung-bao-dan",
    "slug": "thu-cung-bao-dan",
    "title": "Thú Cưng Bão Đạn",
    "category": "Di động",
    "genre": "Bắn Súng Đạn Mạc / Roguelite",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Dũng Sĩ Vịt cùng dàn thú cưng bắn súng Gatling thủ thành, kết hợp chiến đấu Roguelite, sự kiện và nông trại tự động trên iOS.",
    "fullDescription": "Thú Cưng Bão Đạn đưa bạn vào thế giới dị giới trong vai Dũng Sĩ Vịt cầm súng máy Gatling, ký khế ước cùng dàn thú cưng và các nàng công chúa để chống lại từng đợt ma vật. Bản tích hợp cung cấp bộ công cụ toàn diện: hệ số sát thương/chí mạng, bất tử, vô hạn đạn, xuyên thấu quái, no CD, đóng băng quái, tự chọn thẻ và đặc quyền trong trận; tự động hóa sự kiện Cổ Bảo, Câu Cá, Trường Bóng Bay, Xếp Bóng và nông trại; kèm lớp bảo mật chống phát hiện, tường lửa mạng, chống gỡ lỗi và giao diện tùy biến.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/94/42/67/944267fc-c1e5-2066-4afc-b6103c7d2018/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c5/96/d1/c596d1e2-5f02-b202-f769-0460823fd08a/1-KV-1242x2688.jpg/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c5/96/d1/c596d1e2-5f02-b202-f769-0460823fd08a/1-KV-1242x2688.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3d/62/ac/3d62ac87-2cdd-8167-077a-4179bb524947/2-_U75db_U5feb_U7684_U6218_U6597-2688.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/20/b7/ff/20b7ff50-826e-3604-f280-52e03f2b0830/3-_U5ba0_U7269_U8fdb_U5316-2688.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/cb/c0/19/cbc0196e-b9f5-66e7-846d-fffb6b2f7832/4-_U8fd0_U6c14_U002b_U9009_U62e9-2688.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a1/06/36/a1063638-d8b8-904d-8eb7-c07134553366/5-_U8bf7_U9009_U62e9_U4f60_U7684_U540c_U4f34-2688.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/07/9a/0e/079a0ecd-4490-8b62-4a0f-7527e4c92c4d/6-_U5468_U9ed1_U9e2d-2688.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c7/20/f9/c720f939-0b5f-5a25-45e9-324de93fac9f/_U622a_U5c4f12422688.jpg/1920x1920bb.jpg"
    ],
    "isHot": true,
    "rating": 4.7,
    "version": "v1.1.0",
    "releaseDate": "Mới Cập Nhật",
    "developer": "Valar Technology Joint Stock Company",
    "status": "HOT",
    "features": [
      "Sát Thương & Phòng Thủ: Hệ Số Sát Thương",
      "Sát Thương & Phòng Thủ: Hệ Số Chí Mạng",
      "Sát Thương & Phòng Thủ: Bất Tử",
      "Sát Thương & Phòng Thủ: Vô Hạn Đạn",
      "Sát Thương & Phòng Thủ: Đạn Xuyên Thấu Quái [Nhân Vật]",
      "Sát Thương & Phòng Thủ: Không Hồi Chiêu Kỹ Năng",
      "Sát Thương & Phòng Thủ: Đóng Băng Quái",
      "Sát Thương & Phòng Thủ: Tự Động Dọn Sạch Quái",
      "Sát Thương & Phòng Thủ: Tự Động Chọn Thẻ",
      "Đặc Quyền: Loại Bỏ Quảng Cáo",
      "Đặc Quyền: [Trong Trận] Làm Mới Thẻ Kỹ Năng Vô Hạn",
      "Đặc Quyền: [Trong Trận] Tăng +1 Level",
      "Đặc Quyền: [Trong Trận] Mở Rương Kỹ Năng Bạc",
      "Đặc Quyền: [Trong Trận] Mở Rương Kỹ Năng Vàng",
      "Sự Kiện Thám Hiểm Cổ Bảo: Hiển Thị Vị Trí Cổ Bảo",
      "Sự Kiện Thám Hiểm Cổ Bảo: Quét Lại Bản Đồ Ngay",
      "Sự Kiện Câu Cá: Tự Động Chơi",
      "Sự Kiện Câu Cá: Chọn Cách Câu (Ngẫu Nhiên / Nhiều Sao Nhất)",
      "Sự Kiện Trường Bóng Bay: Tự Động Chơi",
      "Sự Kiện Xếp Bóng: Tự Động Chơi",
      "Nông Trại: Tự Động Mở Rộng Đất",
      "Nông Trại: Tự Động Trồng Hạt Giống",
      "Nông Trại: Tự Động Bón Phân",
      "Nông Trại: Tự Động Tưới Nước",
      "Nông Trại: Tự Động Thu Hoạch/Hái",
      "Nông Trại: Tự Động Ủy Thác",
      "Nông Trại: Tự Động Tăng Cấp Công Trình",
      "Nông Trại: Tự Động Hỗ Trợ/Trộm Cướp",
      "Vô Hiệu Hóa Kiểm Tra: Vô Hiệu Hóa Anti-Cheat",
      "Vô Hiệu Hóa Kiểm Tra: Chặn Gửi Snapshot Kiểm Tra",
      "Vô Hiệu Hóa Kiểm Tra: Khóa Cờ Tamper & Mirror (Anti-Ban)",
      "Vô Hiệu Hóa Kiểm Tra: Chặn Gói Cấm Ngầm & BI Chiến Đấu",
      "Tường Lửa Mạng: Chặn Host Báo Cáo & Cấm",
      "Tường Lửa Mạng: Chặn Telemetry & Phân Tích",
      "Tường Lửa Mạng: Chặn Kiểm Tra Chống Nghiện",
      "Chống Gỡ Lỗi: Chống Gỡ Lỗi (Anti-Debug)",
      "Chống Gỡ Lỗi: Ẩn Dấu Vết Mod & Quét Bộ Nhớ",
      "Giao Diện: Tùy Chọn Màu",
      "Giao Diện: Kích Thước (100% / 125% / 150% / 200%)",
      "Giao Diện: Ẩn/Hiện Khi Quay/Chụp Màn Hình",
      "Cấu Hình: Tên Cấu Hình",
      "Cấu Hình: Lưu Cấu Hình",
      "Cấu Hình: Tải Cấu Hình",
      "Cấu Hình: Đặt Lại Cấu Hình Gốc",
      "Cấu Hình: Tự Động Lưu Cấu Hình"
    ],
    "systemRequirements": {
      "os": "iOS 15.6 trở lên / iPadOS 15.6+",
      "processor": "Apple A11 Bionic trở lên",
      "memory": "Tối thiểu 3 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 2.5 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/vn/app/th%C3%BA-c%C6%B0ng-b%C3%A3o-%C4%91%E1%BA%A1n/id6762122743?l=vi",
    "tags": [
      "Thú Cưng Bão Đạn",
      "Roguelite",
      "Bắn Súng",
      "Nông Trại",
      "Tự Động Hóa",
      "Anti-Cheat"
    ],
    "views": "42.1K"
  },
  {
    "id": "lien-quan-mobile",
    "slug": "lien-quan-mobile",
    "title": "Garena Liên Quân Mobile",
    "category": "Di động",
    "genre": "Đấu Trường Chiến Thuật MOBA 5v5",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Đấu trường MOBA 5v5 số 1 Việt Nam trên nền tảng iOS với đồ họa ProMotion 120 FPS và thao tác điều khiển mượt mà.",
    "fullDescription": "Garena Liên Quân Mobile khẳng định vị thế đỉnh cao Esports di động. Hơn 110 tướng chiến thuật với bộ kỹ năng độc nhất, liên tục cập nhật mùa giải mới và các đấu trường xếp hạng khốc liệt trên iPhone và iPad.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5c/2a/f4/5c2af473-1c0e-e7cc-a3ad-d06c442c1b0b/AppIcon-1x_U007emarketing-0-11-0-85-220-0.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/63/fa/bf/63fabfdf-cdaa-1d6a-d9c5-df41c151e21b/1.jpg/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/63/fa/bf/63fabfdf-cdaa-1d6a-d9c5-df41c151e21b/1.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/81/ca/83/81ca83ab-27ad-5964-d4c3-f793086ea48b/2.png/1920x1920bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b5/1c/4f/b51c4f67-c03c-e23f-d3a6-8c0467a87c4a/3.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/23/16/f9/2316f9ac-c387-5d76-98bd-3859f16847d3/4.png/1920x1920bb.png"
    ],
    "isHot": true,
    "rating": 4.9,
    "version": "v1.64.1.11",
    "releaseDate": "Mùa Giải Mới",
    "developer": "Vietnam Esports and Entertainment Joint Stock Company",
    "status": "HOT",
    "features": [
      "Mở Rộng Bản Đồ Toàn Cảnh (Góc Nhìn Radar Chiến Thuật)",
      "Định Vị Tầm Nhìn Thực (Hiển Thị Vị Trí Tướng Địch & Rừng)",
      "Hỗ Trợ Tự Động: Tốc Biến, Bộc Phá, Bổ Trợ Chuẩn Xác",
      "Tự Động Bán Đồ Khi Đổi Trang Bị (Quick Swap)",
      "Tự Động Khóa Chiêu Thức Định Hướng Ưu Tiên",
      "Mod Full Skin 3S Đầy Đủ Hiệu Ứng (Tối Ưu Ổn Định Theo Máy)",
      "Kiểm Tra Tố Cáo Sau Trận Đấu",
      "Tùy Chọn Chế Độ Hỗ Trợ Đấu Trận Thân Thiện",
      "Module Bảo Vệ Tài Khoản Kín & Ẩn Chữ Ký An Toàn"
    ],
    "systemRequirements": {
      "os": "iOS 13.0 trở lên / iPadOS 13.0+",
      "processor": "Apple A12 Bionic trở lên (iPhone XS trở lên)",
      "memory": "Tối thiểu 3 GB RAM (Khuyên dùng 4 GB+)",
      "graphics": "Apple 4-Core GPU tích hợp Metal",
      "storage": "Tối thiểu 10 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/vn/app/garena-li%C3%AAn-qu%C3%A2n-mobile/id1150288115",
    "tags": [
      "Liên Quân Mobile",
      "AOV",
      "MOBA 5v5",
      "iOS Exclusive"
    ],
    "views": "112.5K"
  },
  {
    "id": "mech-war",
    "slug": "mech-war",
    "title": "Mech Wars - Online Robot Battles",
    "category": "Di động",
    "genre": "Bắn Súng Robot Đấu Trường 3D",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Chiến trường đại chiến robot cơ giới 6v6 hoành tráng với hỏa lực tối tân và hiệu ứng đồ họa 3D sống động trên iOS.",
    "fullDescription": "Mech Wars đưa bạn vào buồng lái của các chiến binh robot vũ trang hạng nặng. Nâng cấp vũ khí, tùy biến hỏa lực tầm xa và thống trị các đấu trường sinh tử nhiều người chơi trên iPhone và iPad.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/04/d8/11/04d81160-faa9-01fd-8620-3bf47549fc6c/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/20/16/c8/2016c8a0-c7a1-873c-c0e0-42afe55f79df/3.png/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/20/16/c8/2016c8a0-c7a1-873c-c0e0-42afe55f79df/3.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/8c/a9/0b/8ca90bc0-a4d5-ca42-73aa-ede439ebb611/4.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/4c/3d/e7/4c3de7ad-e945-4037-b1e7-0d03a84c1389/5.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/bf/19/3c/bf193c7b-b932-d3db-14ce-16b564f30b6b/1.png/1920x1920bb.jpg"
    ],
    "isHot": true,
    "rating": 4.8,
    "version": "v1.490.004",
    "releaseDate": "Mới Cập Nhật",
    "developer": "MOMEND GAMES TEKNOLOJI ANONIM SIRKETI",
    "status": "HOT",
    "features": [
      "Bất Tử Khóa Giáp & Máu Robot",
      "Kỹ Năng Hỏa Lực Không Hồi Chiêu (0s Cooldown)",
      "Hồi Sinh Nhanh Tức Thì",
      "Bay Tự Do Không Tiêu Tốn Nhiên Liệu",
      "Hỏa Lực Bắn Liên Tục Không Bị Quá Nhiệt Nòng",
      "Tăng Tốc Độ Bay & Cơ Động Di Chuyển",
      "Tùy Biến Tài Nguyên Hợp Lệ (Vàng, Bạc, Vé Ticket...)",
      "Mở Khóa Tiến Trình BattlePass",
      "Mở Khóa Trải Nghiệm Robot & Vũ Khí Toàn Bộ Sảnh"
    ],
    "systemRequirements": {
      "os": "iOS 13.0 trở lên / iPadOS 13.0+",
      "processor": "Apple A11 Bionic trở lên",
      "memory": "Tối thiểu 3 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 3 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/us/app/id1450397793",
    "tags": [
      "Mech Wars",
      "Robot",
      "Bắn Súng 3D",
      "iOS Exclusive"
    ],
    "views": "53.6K"
  },
  {
    "id": "otherworld-legends",
    "slug": "otherworld-legends",
    "title": "Otherworld Legends",
    "category": "Di động",
    "genre": "Hành Động Roguelike Beat 'Em Up",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Tuyệt phẩm nhập vai hành động Roguelike nhịp độ cao từ ChillyRoom với đồ họa Pixel vẽ tay đỉnh cao trên iOS.",
    "fullDescription": "Otherworld Legends đưa các chiến binh từ không gian và thời gian khác nhau đến thử thách ảo ảnh của Asurendra. Làm chủ võ thuật, thu thập cổ vật huyền bí và đánh bại những đối thủ tàn bạo nhất trong thế giới Roguelike đặc sắc.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/90/64/0b/90640b42-cb5c-f889-4938-65dd6087a231/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/38/1c/30/381c30bf-963c-8e7d-336e-85f415099d95/1.jpg/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/38/1c/30/381c30bf-963c-8e7d-336e-85f415099d95/1.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d8/4e/bd/d84ebde0-51df-c7ef-5297-4e8ef6a68cc3/3.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/26/25/e9/2625e9e4-5c0e-f148-fcee-6d042295da52/4.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/77/9a/58/779a5844-4cef-4f88-5f41-76075cc94e4d/6.jpg/1920x1920bb.jpg"
    ],
    "isHot": true,
    "rating": 4.9,
    "version": "v3.7.0",
    "releaseDate": "Mới Cập Nhật",
    "developer": "ChillyRoom Inc.",
    "status": "HOT",
    "features": [
      "Tùy Biến Tài Nguyên & Cửa Hàng Khả Dụng Có Lưu",
      "Mở Khóa Toàn Bộ Skin Trang Phục, Tướng & Thú Cưng Pet",
      "Tùy Biến Realm Soul: Bổ Sung Thuộc Tính Vô Hạn & Hệ Số x10",
      "Mở Khóa Đầy Đủ Vật Phẩm Khu Vườn Garden & 200 Slot Cấm",
      "Tự Động Quét Sạch Mục Tiêu Quái Vật (Auto Kill)",
      "Module Bảo Vệ Phiên Chơi Thế Hệ Mới An Toàn"
    ],
    "systemRequirements": {
      "os": "iOS 12.0 trở lên / iPadOS 12.0+",
      "processor": "Apple A11 Bionic trở lên",
      "memory": "Tối thiểu 3 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 2 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/vn/app/otherworld-legends/id1439772060?l=vi",
    "tags": [
      "Otherworld Legends",
      "ChillyRoom",
      "Roguelike",
      "iOS Exclusive"
    ],
    "views": "61.8K"
  },
  {
    "id": "banecraft-idle-rpg",
    "slug": "banecraft-idle-rpg",
    "title": "Banecraft : Idle RPG",
    "category": "Di động",
    "genre": "Nhập Vai Nhàn Rỗi / Idle RPG",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Hành trình phiêu lưu nhập vai rèn đúc trang bị và phát triển sức mạnh nhàn rỗi bất tận trên iOS.",
    "fullDescription": "Banecraft : Idle RPG đưa người chơi vào vương quốc huyền bí nơi bạn chế tạo vũ khí huyền thoại, bồi dưỡng nhân vật và tự động thu thập chiến lợi phẩm ngay cả khi offline trên iPhone và iPad.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/7a/d6/df/7ad6df38-c89d-3115-8c9c-0c38005ba6fe/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/04/85/26/048526cb-13d4-6ba1-b241-0cdb1c08eeed/cd_1000_en_1242x2208_ios5.5_hms_260819-1.png/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/04/85/26/048526cb-13d4-6ba1-b241-0cdb1c08eeed/cd_1000_en_1242x2208_ios5.5_hms_260819-1.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/1a/61/93/1a61937e-af85-5bda-902a-3ed5b1f03304/cd_1000_en_1290x2796_ios6.9_hms_260819-2.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f4/9a/c8/f49ac87c-5d9a-d0da-020a-301d4070f96b/cd_1000_en_1290x2796_ios6.9_hms_260819-3.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/12/9b/19/129b19a6-2a6d-ec8e-133c-946131ae1f28/cd_1000_en_1290x2796_ios6.9_hms_260819-4.png/1920x1920bb.jpg"
    ],
    "isHot": true,
    "rating": 4.8,
    "version": "v2.24.0",
    "releaseDate": "Mới Cập Nhật",
    "developer": "Game Duo Co.,Ltd.",
    "status": "HOT",
    "features": [
      "Mở Khóa Toàn Bộ Mua Sắm Miễn Phí (Free Shop)",
      "Tùy Chọn Bơm & Khóa Tài Nguyên Khả Dụng Có Lưu Dữ Liệu"
    ],
    "systemRequirements": {
      "os": "iOS 13.0 trở lên / iPadOS 13.0+",
      "processor": "Apple A11 Bionic trở lên",
      "memory": "Tối thiểu 3 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 2 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/vn/app/banecraft-idle-rpg/id6757404400?l=vi",
    "tags": [
      "Banecraft",
      "Idle RPG",
      "Nhập Vai",
      "iOS Exclusive"
    ],
    "views": "38.7K"
  },
  {
    "id": "au-2-audition-mobile",
    "slug": "au-2-audition-mobile",
    "title": "Au 2 - Chuẩn Audition Mobile",
    "category": "Di động",
    "genre": "Âm Nhạc / Thời Trang / Vũ Đạo 3D",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Thế giới vũ đạo, âm nhạc và thời trang đỉnh cao chuẩn Audition Mobile từ VTC Game với đồ họa 3D lộng lẫy, kết nối bạn bè và sàn nhảy sôi động trên iOS.",
    "fullDescription": "Au 2 là tựa game âm nhạc và vũ đạo thời trang số 1 trên di động do VTC Game phát hành. Người chơi đắm chìm trong các giai điệu hot trend hàng đầu, thỏa sức so tài vũ đạo với hàng loạt chế độ nhảy huyền thoại và kho thời trang lộng lẫy hàng triệu phong cách.\n\nCơ chế ghép đôi, kết hôn, sảnh chờ 3D tự do và hệ thống thú cưng đa dạng mang đến trải nghiệm giao lưu xã hội tuyệt vời nhất trên iOS.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f2/f9/a9/f2f9a93d-8d68-b769-475b-79718573e812/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/8d/31/8a/8d318ad9-c5f1-e9c5-10b5-3847a4bb27a0/1b89af93-9702-4868-a721-e114fbc3d349_1._Game_Am_Nhac.png/1920x1920bb.png",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/8d/31/8a/8d318ad9-c5f1-e9c5-10b5-3847a4bb27a0/1b89af93-9702-4868-a721-e114fbc3d349_1._Game_Am_Nhac.png/1920x1920bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/82/a3/8c/82a38cb3-1074-7b56-b41b-8ef80f53590c/96741a5f-c1d7-463f-b5ed-28ee3bef8a07_2._Mode_nhay.png/1920x1920bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/69/5b/ad/695bad2e-826d-a4f2-ed9a-aac391fe10c5/6c5bce6f-0b9e-4b8f-aff4-1e3bb1b88345_3._Ket_hon.png/1920x1920bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/e0/e4/5c/e0e45cb1-4726-ff20-f40d-653c8796026b/cc05cfad-9c3c-4dbd-a69b-eb221ad14a65_4._Baby.png/1920x1920bb.png"
    ],
    "isHot": true,
    "rating": 4.9,
    "version": "v23.4",
    "releaseDate": "Mới Cập Nhật",
    "developer": "VTC - GAME COMPANY LIMITED",
    "status": "HOT",
    "features": [
      "Auto Nhảy 11 Chế Độ (Truyền Thống, BurstAu, Dynamic, Quỹ Đạo, Taiko, Bong Bóng, VOS...)",
      "Luôn Đạt Perfect Tuyệt Đối & Giữ Chuỗi Combo Showtime",
      "Nhân Đôi Điểm Sàn Nhảy (Hệ số x2 Score)",
      "Tăng Tốc Chạy Phòng Chờ 3D (Tùy chỉnh x1.0 -> x3.0)",
      "Mở Rộng Góc Nhìn Camera 3D Toàn Cảnh (FOV Zoom Out)",
      "Bỏ Qua Hướng Dẫn Tân Thủ (Skip Tutorial 1 Chạm)",
      "Mod Skin Mặc Ảo Tại Sảnh & Phòng Chờ (Giữ nguyên trang phục qua mọi ván nhảy)",
      "Tự Động Mặc Ảo Khi Bấm Thử Đồ Ở Shop & Đồ Giám",
      "Khóa Cứng Hiển Thị Cấp Độ VIP 18 (Max SVIP Hiệu Ứng Hoàng Gia)",
      "Random ALL 1 Chạm: Tự phối ngẫu nhiên 38 hạng mục (SVIP, Thức Tỉnh, Cánh, Ngai Vàng, Pet, Danh Hiệu...)",
      "Bộ Lọc Chuẩn Giới Tính Nam/Nữ & Luôn Giữ VIP 18 Khi Random",
      "Hoàn Tác Lịch Sử Phối Đồ (Quay lại ngay bộ trang phục vừa bấm qua)",
      "Tự Động Random ALL Bộ Đồ Mới Sau Mỗi Ván Nhảy",
      "Tủ Đồ Cá Nhân 10 Ô (Lưu vĩnh viễn 10 set đồ yêu thích để mặc lại bất kỳ lúc nào)",
      "Đầy Đủ 38 Danh Sách Đồ & Phụ Kiện 100% Tiếng Việt (Hỗ trợ tìm theo tên & mặc theo ID)"
    ],
    "systemRequirements": {
      "os": "iOS 12.0 trở lên / iPadOS 12.0+",
      "processor": "Apple A11 Bionic trở lên (iPhone 8 Plus trở lên)",
      "memory": "Tối thiểu 3 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 5 GB dung lượng trống trên thiết bị"
    },
    "contactUrl": "https://apps.apple.com/vn/app/au-2-chu%E1%BA%A9n-audition-mobile/id1431610213",
    "tags": [
      "Au 2",
      "Audition Mobile",
      "VTC Game",
      "Âm Nhạc",
      "Vũ Đạo 3D",
      "iOS Exclusive"
    ],
    "views": "58.2K"
  },
  {
    "id": "soul-strike-tan-the",
    "slug": "soul-strike-tan-the",
    "title": "Soul Strike: Tận Thế",
    "category": "Di động",
    "genre": "Hành Động Nhập Vai Hack & Slash",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Tựa game hành động Roguelike Hack & Slash đỉnh cao từ Com2uS với nhịp độ chiến đấu vũ bão, đồ họa anime hiện đại và hệ thống kỹ năng biến ảo trên iOS.",
    "fullDescription": "Soul Strike: Tận Thế là siêu phẩm nhập vai hành động Roguelike nhịp độ cao đưa người chơi vào chiến trường diệt quái bất tận. Tự do kết hợp hàng trăm kỹ năng, trang bị và đồng minh để càn quét các đợt quái vật hung bạo.\n\nTối ưu hóa mượt mà cho các thiết bị iPhone và iPad với tốc độ khung hình cao, cơ chế chiến đấu nhanh và phong cách đồ họa đặc sắc.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/2c/16/12/2c1612f7-8317-01d6-9e77-bf6db24fad71/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d6/b8/5b/d6b85b80-0577-5c19-9701-eb4885e70bf4/iphone_2688x1242_en_01.png/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d6/b8/5b/d6b85b80-0577-5c19-9701-eb4885e70bf4/iphone_2688x1242_en_01.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/84/6c/f5/846cf585-93cc-2686-c774-adb7f044efd8/1_IPHONE_65.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2a/84/62/2a846232-f000-dad9-0ef2-8e3506913c5b/2_IPHONE_65.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/af/ae/2a/afae2af0-8021-d8e7-6fb3-77c842cf9d9d/3_IPHONE_65.png/1920x1920bb.jpg"
    ],
    "isHot": false,
    "rating": 4.8,
    "version": "v3.3.5",
    "releaseDate": "Đang Bảo Trì",
    "developer": "Com2uS Holdings Corporation",
    "status": "Bảo Trì",
    "features": [
      "Bất Tử (Khóa Máu & Bất Bại Trận Đấu)",
      "Kỹ Năng Không Hồi Chiêu (0s Cooldown & 100% MP)",
      "Hệ Số Sát Thương Đột Phá (Damage Multiplier & 1-Hit Kill)",
      "Hiện Khung ESP Radar (Định vị quái vật & Boss thời gian thực)",
      "Tự Động Khóa Mục Tiêu Ưu Tiên (Smart Auto-Aim Target)",
      "Tăng Tốc Độ Di Chuyển (Thanh trượt mượt 1.0x -> 5.0x)",
      "Bơm & Khóa Tài Nguyên Khả Dụng Có Lưu (Vàng, Bạc, Năng Lượng & Vé Phó Bản Hợp Lệ)",
      "Tùy Chọn Mức Cộng Linh Hoạt (Preset an toàn tránh quét tài khoản)",
      "Khởi Động Tự Động Kích Hoạt Bypass Toàn Diện (Full Stealth Anti-Cheat)",
      "Chế Độ Stream / Quay Màn Hình (Ẩn hoàn toàn Menu Mod khi livestream & quay video)"
    ],
    "systemRequirements": {
      "os": "iOS 13.0 trở lên / iPadOS 13.0+",
      "processor": "Apple A12 Bionic trở lên (iPhone XS trở lên)",
      "memory": "Tối thiểu 3 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 4 GB dung lượng trống trên thiết bị"
    },
    "contactUrl": "https://apps.apple.com/us/app/soul-strike-t%E1%BA%ADn-th%E1%BA%BF/id6458981827?l=vi",
    "tags": [
      "Soul Strike",
      "Com2uS",
      "Hack and Slash",
      "Roguelike",
      "iOS Exclusive"
    ],
    "views": "46.8K"
  }
];

export function getGameBySlug(slug: string): Game | undefined {
  return GAMES.find((g) => g.slug === slug);
}

export function getAllGameSlugs(): string[] {
  return GAMES.map((g) => g.slug);
}

const TOP_6_HERO_CONFIG: Array<Omit<HeroGameItem, "coverImage" | "version">> = [
  {
    slug: "zingspeed-mobile",
    displayTitle: "ZingSpeed Mobile",
    collapsedPos: "50% 42%",
    activePos: "50% 44%",
    baseScale: 1.04,
  },
  {
    slug: "mini-world-royale",
    displayTitle: "Mini World Royale",
    collapsedPos: "54% 45%",
    activePos: "50% 48%",
    baseScale: 1.04,
  },
  {
    slug: "lien-quan-mobile",
    displayTitle: "Liên Quân Mobile",
    collapsedPos: "74% 42%",
    activePos: "50% 46%",
    baseScale: 1.04,
  },
  {
    slug: "thu-cung-bao-dan",
    displayTitle: "Thú Cưng Bão Đạn",
    collapsedPos: "38% 44%",
    activePos: "50% 48%",
    baseScale: 1.04,
  },
  {
    slug: "soul-knight-prequel",
    displayTitle: "Kỵ Sĩ Nguyên Khí",
    collapsedPos: "48% 48%",
    activePos: "50% 48%",
    baseScale: 1.05,
  },
  {
    slug: "dau-nho-noi-gian",
    displayTitle: "Đậu Nhỏ Nổi Giận",
    collapsedPos: "45% 42%",
    activePos: "50% 44%",
    baseScale: 1.22,
  },
];

export function getHeroGames(): HeroGameItem[] {
  const result: HeroGameItem[] = [];
  for (const cfg of TOP_6_HERO_CONFIG) {
    const found = GAMES.find((g) => g.slug === cfg.slug);
    if (found) {
      result.push({
        ...cfg,
        coverImage: found.coverImage,
        version: found.version,
      });
    }
  }
  return result;
}

export function getCatalogGames(): CatalogGameItem[] {
  return GAMES.map((g) => ({
    id: g.id,
    slug: g.slug,
    title: g.title,
    genre: g.genre,
    shortDescription: g.shortDescription,
    coverImage: g.coverImage,
    isHot: g.isHot,
    rating: g.rating,
    version: g.version,
    releaseDate: g.releaseDate,
    developer: g.developer,
    status: g.status,
    contactUrl: g.contactUrl,
    views: g.views,
    searchIndex: buildSearchIndex([
      g.title,
      g.slug.replace(/-/g, " "),
      g.genre,
      g.developer,
      g.status,
      ...g.tags,
    ]),
  }));
}

export function toGameDetailItem(g: Game): GameDetailItem {
  return {
    id: g.id,
    slug: g.slug,
    title: g.title,
    category: g.category,
    genre: g.genre,
    coverImage: g.coverImage,
    bannerImage: g.bannerImage,
    gallery: g.gallery,
    isHot: g.isHot,
    rating: g.rating,
    version: g.version,
    developer: g.developer,
    status: g.status,
    features: g.features,
    contactUrl: g.contactUrl,
    ...(g.contactChannels ? { contactChannels: g.contactChannels } : {}),
  };
}

const GENRE_STOP_WORDS = new Set(["va", "tren", "ios", "di", "dong", "game"]);

function extractKeywords(text: string): Set<string> {
  const words = normalizeVi(text)
    .split(" ")
    .filter((w) => w.length >= 2 && !GENRE_STOP_WORDS.has(w));
  return new Set(words);
}

export function getRelatedGames(current: Game, limit = 8): RelatedGameItem[] {
  const currentGenreWords = extractKeywords(current.genre);
  const currentTags = new Set(current.tags.map((t) => normalizeVi(t)));
  const currentTagWords = extractKeywords(current.tags.join(" "));
  const currentDev = normalizeVi(current.developer);

  return GAMES.filter((g) => g.id !== current.id)
    .map((candidate) => {
      let score = 0;

      // Đưa game đang bảo trì xuống cuối danh sách gợi ý
      if (candidate.status === "Bảo Trì") {
        score -= 1000;
      }

      // Chấm điểm trùng khớp từ khóa trong genre
      const candGenreWords = extractKeywords(candidate.genre);
      for (const w of candGenreWords) {
        if (currentGenreWords.has(w)) score += 6;
      }

      // Chấm điểm trùng khớp tags (chính xác & từ khóa con)
      for (const rawTag of candidate.tags) {
        const normTag = normalizeVi(rawTag);
        if (currentTags.has(normTag)) {
          score += 10;
        }
      }
      const candTagWords = extractKeywords(candidate.tags.join(" "));
      for (const w of candTagWords) {
        if (currentTagWords.has(w)) score += 3;
      }

      // Cùng danh mục / nhà phát hành / độ HOT
      if (candidate.category === current.category) score += 2;
      if (currentDev && normalizeVi(candidate.developer) === currentDev) {
        score += 4;
      }
      if (candidate.isHot) score += 3;
      score += candidate.rating;

      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ candidate: g }) => ({
      id: g.id,
      slug: g.slug,
      title: g.title,
      category: g.category,
      version: g.version,
      coverImage: g.coverImage,
      status: g.status,
      isHot: g.isHot,
    }));
}
