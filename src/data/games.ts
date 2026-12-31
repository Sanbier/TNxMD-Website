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
    "id": "counter-flame",
    "slug": "counter-flame",
    "title": "Counter Flame",
    "category": "Di động",
    "genre": "FPS Chiến Thuật 5v5",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Game bắn súng chiến thuật 5v5 trên mobile với đấu rank, đấu tay đôi, chợ skin và chống cheat tức thì; bản tích hợp mở khóa Chams, ESP, Aimbot, Silent Aim, AimKill và Kho Skin VIP 409 skin.",
    "fullDescription": "CounterFlame là tựa game bắn súng chiến thuật 5v5 trên Android và iOS với các chế độ đấu rank, đấu tay đôi, chợ giao dịch skin giữa người chơi và hệ thống chống cheat tức thì. Bản tích hợp dành cho iOS bổ sung bộ công cụ toàn diện: Chams 3D/X-Ray, ESP & Aim cho bot, Aimbot, Silent Aim 360°, AimKill tự khóa, bộ tinh chỉnh chiến đấu (no recoil, no spread, rapid fire), thay đổi góc nhìn/FOV/FPS 144, cùng Kho Skin VIP 409 skin với Blue Gem, Fade, Doppler và StatTrak.",
    "coverImage": "/images/counter-flame/counter-flame-icon.png",
    "bannerImage": "/images/counter-flame/counter-flame-banner.jpg",
    "gallery": [
      "/images/counter-flame/counter-flame-banner.jpg"
    ],
    "isHot": false,
    "version": "v1.5.1",
    "releaseDate": "Mới Cập Nhật",
    "developer": "ScarletWork",
    "status": "Mới Cập Nhật",
    "features": [
      "Chams & ESP: Chams 3D Xuyên Tường",
      "Chams & ESP: Chams X-Ray",
      "Chams & ESP: Check Tường Đổi Màu",
      "Chams & ESP: Kiểu Chams: Đặc Xuyên Tường (Rõ Nhất) / X-Ray / Viền X-Ray / Đặc Thường",
      "Chams & ESP: Hiện Địch Ở Xa (Tượng 3D)",
      "Chams & ESP: ESP Tên, Máu, Mũi Tên & Sóng Âm",
      "Chams & ESP: Màu Chams: Đỏ / Xanh (Chuẩn) / Cyber Hồng / Xanh / Băng Giá / Hoàng Kim Gold / Tím Huyền Ảo / Trắng Nhiệt VIP / Nhịp Thở Neon / Cầu Vồng RGB",
      "Chams & ESP: Chams Đồng Đội",
      "Chams & ESP: Tâm Chữ Thập Giữa Màn",
      "Chams & ESP: ESP & Aim Cả Bot",
      "Chams & ESP: HUD Báo Địch Lộ & Aim",
      "Ngắm (Aim): Aimbot",
      "Ngắm (Aim): Vị Trí Ngắm: Đầu (Head) / Cổ (Neck) / Ngực (Chest) / Thông Minh (Tự Chọn)",
      "Ngắm (Aim): Check Tường (Wall Check)",
      "Ngắm (Aim): Bỏ Qua Địch Đã Hạ Gục",
      "Ngắm (Aim): Silent Aim",
      "Ngắm (Aim): Silent Aim 360° (Bỏ Giới Hạn FOV)",
      "Ngắm (Aim): Silent Wallbang",
      "Ngắm (Aim): AimKill Tự Khóa & Xả Đạn",
      "Ngắm (Aim): Kéo Tâm Khi AimKill",
      "Ngắm (Aim): Chế Độ AimKill: Xả Full Tốc Súng / Bắn Loạt 3 Viên / Bắn Tỉa Chuẩn Xa",
      "Ngắm (Aim): Bù Giật AimKill",
      "Ngắm (Aim): Tự Dừng Khi Bắn (Auto Stop)",
      "Ngắm (Aim): Chế Độ Kích Hoạt Aim: Khi Bấm Bắn / Tự Động Trong FOV / Khi Bắn Hoặc Ngắm Scope",
      "Ngắm (Aim): Vòng Tròn FOV",
      "Ngắm (Aim): Bán Kính FOV",
      "Ngắm (Aim): Độ Mượt Kéo Tâm",
      "Ngắm (Aim): Aim Scope Sniper",
      "Ngắm (Aim): Dự Đoán Hướng Chạy (Lead)",
      "Chiến Đấu: Khử Giật (No Recoil)",
      "Chiến Đấu: Đạn Chụm Tâm (No Spread)",
      "Chiến Đấu: Bắn Nhanh (Rapid Fire)",
      "Chiến Đấu: Nạp Đạn & Rút Súng Nhanh",
      "Chiến Đấu: Di Chuyển Tối Đa Khi Ngắm Scope",
      "Chiến Đấu: Đạn Vô Hạn (Phòng Tập & Đấu Bot)",
      "Chiến Đấu: Chống Flash (No Flash)",
      "Chiến Đấu: Xóa Khói (No Smoke)",
      "Chiến Đấu: Bỏ Viền Ống Ngắm Sniper",
      "Chiến Đấu: Radar Hiện Địch",
      "Chiến Đấu: Viền Sáng Quanh Địch",
      "Chiến Đấu: Hiện Quỹ Đạo Ném Lựu Đạn",
      "Hiển Thị & Di Chuyển: Tăng FOV Góc Nhìn",
      "Hiển Thị & Di Chuyển: Góc Nhìn Thứ 3 (Third Person)",
      "Hiển Thị & Di Chuyển: Tự Nhảy Liên Tục (Bhop)",
      "Hiển Thị & Di Chuyển: Không Chậm Khi Bị Bắn (No Tag)",
      "Hiển Thị & Di Chuyển: Tăng Tốc Độ Chạy (Phòng Tập & Đấu Bot)",
      "Hiển Thị & Di Chuyển: Mở Khóa FPS: 60 FPS / 120 FPS / 144 FPS",
      "Hiển Thị & Di Chuyển: Tăng Tốc Độ Game (Phòng Tập & Đấu Bot)",
      "Kho Skin VIP: 255 Súng · 117 Dao · 35 Găng · 2 Nhân Vật (Tổng 409 Skin)",
      "Kho Skin VIP: Lọc Theo Loại: Súng Đang Cầm / Tất Cả Súng (255) / Dao (117) / Găng Tay / Nhân Vật (2) / Toàn Bộ 409 Skin",
      "Kho Skin VIP: Lọc Theo Hạng: Tất Cả Hạng / ★ SSS Siêu Phẩm (82) / ★ SS Huyền Thoại (74) / ★ S Cực Đẹp (57)",
      "Kho Skin VIP: Ép Skin Lên Súng Đang Cầm",
      "Kho Skin VIP: Đổi Mẫu Dao: Karambit / Dao Bướm (Butterfly) / M9 Bayonet / Bayonet / Talon / Skeleton / Kukri / Flip Knife / Gut Knife / Huntsman / Shadow Daggers / Stiletto / Nomad / Paracord / Bowie / Falchion / Navaja / Ursus / Classic Knife / Survival Knife",
      "Kho Skin VIP: Pattern Seed: Giữ Seed Tự Chỉnh / #661 Blue Gem (AK) / #387 Blue Gem (Karambit) / #763 Full Fade 100% / #417 Doppler VIP / #0 Mặc Định",
      "Kho Skin VIP: Áp Dụng Cho Phe: Cả 2 Phe (CT & TR) / Chỉ Phe CT / Chỉ Phe TR",
      "Kho Skin VIP: StatTrak Đếm Mạng",
      "Kho Skin VIP: Trang Bị Full Set VIP (Súng + Dao + Găng + Nhân Vật)"
    ],
    "systemRequirements": {
      "os": "iOS 13.0 trở lên / iPadOS 13.0+",
      "processor": "Apple A11 Bionic trở lên",
      "memory": "Tối thiểu 3 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 4 GB dung lượng trống"
    },
    "contactUrl": "https://counterflame.com/en/download",
    "contactLabel": "Tải Game",
    "tags": [
      "Counter Flame",
      "CounterFlame",
      "FPS 5v5",
      "CS2 Mobile",
      "Chams",
      "Aimbot",
      "Kho Skin VIP"
    ]
  },
  {
    "id": "quac-quac-chien-binh",
    "slug": "quac-quac-chien-binh",
    "title": "Quác Quác Chiến Binh",
    "category": "Di động",
    "genre": "Phiêu Lưu Bắn Trứng / Giải Đố Vật Lý",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Phiêu lưu cùng Thuyền trưởng Vịt và đội quân chim siêu năng lực, bắn trứng nảy vật lý dọn quái; bản tích hợp mở khóa 1-Hit, bất tử, sát thương quân đoàn, aimlock bắn tỉa, tự động câu cá/lãnh địa và auto thắng.",
    "fullDescription": "Quác Quác Chiến Binh đưa bạn vào vai Thuyền trưởng Vịt trên con thuyền kỳ diệu, giải cứu những người bạn chim siêu năng lực và dùng máy bắn trứng bật nảy để tiêu diệt quái vật, thu thập tài nguyên, mở trứng và khám phá đại dương. Bản tích hợp dành cho iOS mở khóa 1-Hit, bất tử, sát thương quân đoàn, tăng số lượng đạn, sát thương chí mạng, đầy năng lượng tuyệt kỹ, không hồi chiêu Linh Hồn & Thần, đóng băng quái, tăng độ dài thước ngắm, đổi BUFF vô hạn & chọn cả 3 BUFF; dọn sạch đợt quái, tự động thắng/khiêu chiến, giải cứu mode, ESP/AimLock bắn tỉa, tự động câu cá/lãnh địa, thắng mini-game và mở khóa cổng hệ thống.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/d0/06/d7/d006d70a-3b14-51e2-4aeb-2da4bf95c75f/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/53/c9/f6/53c9f60a-1b53-32a4-f7d5-6ec667754e43/1.jpg/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/53/c9/f6/53c9f60a-1b53-32a4-f7d5-6ec667754e43/1.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/0b/eb/d5/0bebd54d-ce04-910c-af34-fd7af37bbb60/2.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/7d/b6/38/7db63849-b5a9-7eac-faaf-51241d436f64/3.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2d/03/8a/2d038a5e-2974-8fc7-1f4d-d16b701e851a/4.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a6/13/f1/a613f1a0-c509-87ee-7c58-86d864c75c80/5.jpg/1920x1920bb.jpg"
    ],
    "isHot": false,
    "rating": 4.9,
    "version": "v1.3.25",
    "releaseDate": "Mới Cập Nhật",
    "developer": "WEPLAY SOFTWARE CO., LIMITED",
    "status": "Mới Cập Nhật",
    "features": [
      "Sát Thương & Phòng Thủ: 1-Hit",
      "Sát Thương & Phòng Thủ: Bất Tử",
      "Sát Thương & Phòng Thủ: Sát Thương Quân Đoàn",
      "Sát Thương & Phòng Thủ: Tăng Số Lượng Đạn Bắn",
      "Sát Thương & Phòng Thủ: Sát Thương Chí Mạng",
      "Sát Thương & Phòng Thủ: Đầy Năng Lượng Tuyệt Kỹ",
      "Sát Thương & Phòng Thủ: Không Hồi Chiêu Linh Hồn & Thần",
      "Sát Thương & Phòng Thủ: Đóng Băng Quái",
      "Sát Thương & Phòng Thủ: Tăng Độ Dài Thước Ngắm",
      "Sát Thương & Phòng Thủ: [Cực Hạn] Đổi BUFF Vô Hạn & Chọn Cả 3 BUFF",
      "Sát Thương & Phòng Thủ: Tăng Tốc Độ Game",
      "Thắng Nhanh Diệt Gọn: Dọn Sạch Đợt Quái Hiện Tại",
      "Thắng Nhanh Diệt Gọn: Tự Động Thắng",
      "Thắng Nhanh Diệt Gọn: Tự Động Khiêu Chiến",
      "Giải Cứu Mode: Sát Thương & Chí Mạng",
      "Giải Cứu Mode: Bất Tử",
      "Giải Cứu Mode: Đạn Vô Hạn & Bắn Khi Di Chuyển",
      "Giải Cứu Mode: Tốc Độ Chạy",
      "Giải Cứu Mode: Dọn Sạch Quái",
      "Đặc Quyền & Chế Độ Phụ: Bỏ Qua Quảng Cáo (Nhận Quà 0s)",
      "Đặc Quyền & Chế Độ Phụ: ESP Định Vị Mục Tiêu Bắn Tỉa",
      "Đặc Quyền & Chế Độ Phụ: Tự Khóa Tâm Bắn Tỉa (AimLock)",
      "Đặc Quyền & Chế Độ Phụ: Tự Động Câu Cá",
      "Đặc Quyền & Chế Độ Phụ: Tự Động Lãnh Địa",
      "Đặc Quyền & Chế Độ Phụ: Thắng Ngay Mini-Game Đang Chơi",
      "Tốc Độ & Hệ Thống: Mở Khóa Cổng Hệ Thống (Client)",
      "Tốc Độ & Hệ Thống: Lá Chắn Chống Telemetry & Log"
    ],
    "systemRequirements": {
      "os": "iOS 15.0 trở lên / iPadOS 15.0+",
      "processor": "Apple A11 Bionic trở lên",
      "memory": "Tối thiểu 3 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 4 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/vn/app/qu%C3%A1c-qu%C3%A1c-chi%E1%BA%BFn-binh/id6771621945?l=vi",
    "tags": [
      "Quác Quác Chiến Binh",
      "Bắn Trứng",
      "Phiêu Lưu",
      "Giải Đố",
      "Auto Win",
      "AimLock"
    ]
  },
  {
    "id": "blood-strike",
    "slug": "blood-strike",
    "title": "Blood Strike",
    "category": "Di động",
    "genre": "Battle Royale FPS Tốc Độ Cao",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Battle Royale FPS tốc độ cao với hơn 15 chiến binh, 30+ vũ khí và 4 chế độ chính; bản tích hợp ESP, Aim Cảm Ứng, khử giật 100%, FOV, mod skin súng local và vùng nút bắn tùy chỉnh.",
    "fullDescription": "Blood Strike là game battle royale đa nền tảng với những trận đấu tốc độ cao, tối ưu mượt mà và các nhân vật sở hữu khả năng đặc biệt. Bản tích hợp dành cho iOS bổ sung bộ công cụ hỗ trợ toàn diện: ESP nhân vật/vật phẩm với khung xương, đường kẻ định hướng, thanh máu, cảnh báo sau lưng, vòng FOV và check tường; Aim Cảm Ứng với ghim tâm, khử giật 100%, đạn chùm hội tụ, dự đoán hướng chạy 3D, chống lắc scope; tùy chỉnh vùng nút bắn, chọn vị trí ngắm và Mod Skin Súng 100% local.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/1f/81/0a/1f810a35-8e70-6c6b-648b-8e8fb2f30c89/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/73/fa/0c/73fa0c5e-7968-a274-0b1b-8e62f49b1748/Holiday_Mode.jpg/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/73/fa/0c/73fa0c5e-7968-a274-0b1b-8e62f49b1748/Holiday_Mode.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/da/bc/47/dabc47d7-f164-aad7-0af3-ce5c43579731/Blood_Tide.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/1c/83/a5/1c83a54a-3068-6a33-c495-2747605417e6/2688x1242.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/21/0a/47/210a4711-d0c4-068e-faab-2c26dec092c4/Tokyo_Ghoul_Collaboration.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2d/19/cf/2d19cffa-9804-c2a4-6248-9b840eeef777/05_-_EN.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/cb/3f/73/cb3f7310-9922-d10b-00d6-defa12c7ef24/03_-_EN.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d3/8c/46/d38c4692-025e-65fc-0c54-9785cee13502/04_-_EN.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/43/e6/39/43e6397a-20a8-d66c-882d-650099d937b8/01_-_EN.png/1920x1920bb.jpg"
    ],
    "isHot": false,
    "rating": 4.0,
    "version": "v1.003.177",
    "releaseDate": "Mới Cập Nhật",
    "developer": "Valar Technology Joint Stock Company",
    "status": "Mới Cập Nhật",
    "features": [
      "Hiển Thị Mục Tiêu & Vật Phẩm: ESP Nhân Vật",
      "Hiển Thị Mục Tiêu & Vật Phẩm: Khung Xương (Mọi Tầm Xa)",
      "Hiển Thị Mục Tiêu & Vật Phẩm: Đường Kẻ Định Hướng",
      "Hiển Thị Mục Tiêu & Vật Phẩm: Chấm Tâm Đầu",
      "Hiển Thị Mục Tiêu & Vật Phẩm: Thanh Máu & Khoảng Cách",
      "Hiển Thị Mục Tiêu & Vật Phẩm: Cảnh Báo Sau Lưng",
      "Hiển Thị Mục Tiêu & Vật Phẩm: Lọc Đồng Đội",
      "Hiển Thị Mục Tiêu & Vật Phẩm: Check Tường Đổi Màu (ESP)",
      "Hiển Thị Mục Tiêu & Vật Phẩm: Vòng Tròn FOV",
      "Hiển Thị Mục Tiêu & Vật Phẩm: Tầm Xa Nhân Vật",
      "Hỗ Trợ Ngắm & Kiểm Soát Độ Giật: Aim Cảm Ứng",
      "Hỗ Trợ Ngắm & Kiểm Soát Độ Giật: Bỏ Qua Địch Sau Tường (Wall Check)",
      "Hỗ Trợ Ngắm & Kiểm Soát Độ Giật: Ghim Tâm Bám Dính",
      "Hỗ Trợ Ngắm & Kiểm Soát Độ Giật: Khử Giật Súng 100%",
      "Hỗ Trợ Ngắm & Kiểm Soát Độ Giật: Đạn Chùm Hội Tụ",
      "Hỗ Trợ Ngắm & Kiểm Soát Độ Giật: Dự Đoán Hướng Chạy (3D Lead)",
      "Hỗ Trợ Ngắm & Kiểm Soát Độ Giật: Chống Lắc Scope & Bù Zoom ADS",
      "Hỗ Trợ Ngắm & Kiểm Soát Độ Giật: Chấm Tâm Chiến Thuật & Báo Khóa",
      "Hỗ Trợ Ngắm & Kiểm Soát Độ Giật: Vị Trí Ngắm: Đầu / Cổ / Ngực / Thông Minh",
      "Hỗ Trợ Ngắm & Kiểm Soát Độ Giật: Chế Độ Kích Hoạt: Only Bắn (0 Vùng Chạm) / Tự Động Trong FOV / Chạm Nửa Phải Màn / Vùng Nút Bắn (Tự Chỉnh)",
      "Hỗ Trợ Ngắm & Kiểm Soát Độ Giật: Bán Kính FOV",
      "Hỗ Trợ Ngắm & Kiểm Soát Độ Giật: Độ Mượt Kéo Tâm",
      "Chỉnh Sửa Vùng Nút Bắn (Chế Độ Tự Chỉnh): Hiện Vòng Vùng Nút Bắn",
      "Chỉnh Sửa Vùng Nút Bắn (Chế Độ Tự Chỉnh): Bật Vùng Nút Bắn Trái",
      "Chỉnh Sửa Vùng Nút Bắn (Chế Độ Tự Chỉnh): Kích Thước Vòng Nút Bắn",
      "Chỉnh Sửa Vùng Nút Bắn (Chế Độ Tự Chỉnh): Đặt Vị Trí Nút Bắn Phải (Chạm 1 Lần)",
      "Chỉnh Sửa Vùng Nút Bắn (Chế Độ Tự Chỉnh): Đặt Vị Trí Nút Bắn Trái (Chạm 1 Lần)",
      "Mod Skin Súng Chính Chủ: Bật Mod Skin Súng (100% Local)",
      "Mod Skin Súng Chính Chủ: Chỉ Hiện Skin Đã Tải Sẵn [OK]",
      "Mod Skin Súng Chính Chủ: Loại Vũ Khí: Súng Trường (AR) / Tiểu Liên (SMG) / Súng Ngắm (Sniper / DMR) / Shotgun / Súng Máy (LMG) / Súng Lục (Pistol) / Cận Chiến (Melee)",
      "Mod Skin Súng Chính Chủ: Chọn Súng",
      "Mod Skin Súng Chính Chủ: Chọn Skin / Guise: 0. Mặc Định (Tắt Mod Khẩu Này) / …",
      "Mod Skin Súng Chính Chủ: Bắt Đúng Súng Đang Cầm Trên Tay",
      "Mod Skin Súng Chính Chủ: Áp Dụng Skin Ngay Lập Tức"
    ],
    "systemRequirements": {
      "os": "iOS 15.0 trở lên / iPadOS 15.0+",
      "processor": "Apple A12 Bionic trở lên",
      "memory": "Tối thiểu 4 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 4 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/vn/app/blood-strike-x-dj-snake/id6590610850?l=vi",
    "tags": [
      "Blood Strike",
      "Battle Royale",
      "FPS Mobile",
      "ESP",
      "Aim Assist",
      "Mod Skin Súng"
    ]
  },
  {
    "id": "duck-survival-dai-chien-zombie",
    "slug": "duck-survival-dai-chien-zombie",
    "title": "Duck Survival: Đại Chiến Zombie",
    "category": "Di động",
    "genre": "Sinh Tồn Thủ Thành / Nhập Vai Hành Động",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Sinh tồn thủ thành ngày đêm cùng biệt đội vịt chống xác sống; bản tích hợp mở khóa One-Hit Kill, bất tử, bạo kích 100%, xây tháp 0 vàng, auto battle và reroll thẻ vô hạn.",
    "fullDescription": "Duck Survival: Đại Chiến Zombie đưa bạn thành chỉ huy Căn cứ Người sống sót trên Đại lục Vịt: ban ngày thu thập tài nguyên, xây dựng và nâng cấp công trình phòng thủ, chiêu mộ các Anh hùng Vịt; ban đêm chống lại những đợt xác sống dồn dập để bảo vệ mái nhà cuối cùng. Bản tích hợp dành cho iOS bổ sung One-Hit Kill bão hòa HP thật, nhân sát thương, bất tử, bạo kích 100% (Siêu Bạo/Tuyệt Hảo), xuyên giáp, xây tháp 0 vàng, nam châm hút Exp & đồ rơi, đóng băng quái & Boss, Skip PVP 100%, thắng ngay màn hiện tại, ép phẩm chất thẻ BD, 99 ô kỹ năng, reroll thẻ vô hạn và Auto-Battle mọi chế độ.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/23/a7/cc/23a7cc54-4dd9-c17c-5b96-a570e966ab72/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/78/d2/eb/78d2eb0d-8c2a-c7e7-b582-4451adef5bdc/_U7f8e_U5999_U697c_U9876_U5927_U6218boss-2622x1206-VN.jpg/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/78/d2/eb/78d2eb0d-8c2a-c7e7-b582-4451adef5bdc/_U7f8e_U5999_U697c_U9876_U5927_U6218boss-2622x1206-VN.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/7d/14/01/7d14016b-e031-d7fd-fe70-2c05f8a83e30/02-2622x1206-VN.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/8c/07/da/8c07da02-ee0a-3e0b-05be-56ff89b97d7f/03-2622x1206-VN.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/68/3e/42/683e42b0-2438-0358-be22-8648b69dcfc9/04-2622x1206-VN.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/37/93/74/37937425-a570-dad9-016d-58c44d88e35f/05-2622x1206-VN.jpg/1920x1920bb.jpg"
    ],
    "isHot": false,
    "rating": 4.9,
    "version": "v1.1.6",
    "releaseDate": "Mới Cập Nhật",
    "developer": "NEW LIGHT ENTERTAINMENT AND TECHNOLOGY JOINT STOCK COMPANY",
    "status": "Mới Cập Nhật",
    "features": [
      "Sinh Tồn & Sát Thương: One-Hit Kill Bão Hòa HP Thật",
      "Sinh Tồn & Sát Thương: Nhân Sát Thương Phe Ta",
      "Sinh Tồn & Sát Thương: Bất Tử",
      "Sinh Tồn & Sát Thương: Đạn Xuyên Mục Tiêu",
      "Sinh Tồn & Sát Thương: Không Hồi Chiêu Kỹ Năng",
      "Sinh Tồn & Sát Thương: Tốc Độ Chạy",
      "Bạo Kích & Xuyên Phá: Chế Độ Bạo Kích: Tắt / 100% Chí Mạng / 100% Siêu Bạo (x3) / 100% Tuyệt Hảo (x10)",
      "Bạo Kích & Xuyên Phá: Nhân Sát Thương Bạo Kích",
      "Bạo Kích & Xuyên Phá: Xuyên Giáp + Chống Né + Xóa Phạt Lực Chiến",
      "Tiện Ích: Bỏ Qua Quảng Cáo & Nhận Thưởng Ngay (2 Lớp)",
      "Công Trình & Phòng Thủ: Xây & Nâng Cấp Tháp / Đập Búa 0 Vàng",
      "Tài Nguyên & Nam Châm: Vàng Trong Trận Không Giảm",
      "Tài Nguyên & Nam Châm: Hệ Số Vàng Nhặt Trong Trận",
      "Tài Nguyên & Nam Châm: Đầy 10/10 Nước Thánh Đua Top Anh Hùng",
      "Tài Nguyên & Nam Châm: Nam Châm Hút Exp & Đồ Rơi",
      "Tài Nguyên & Nam Châm: Thu Nhặt Tức Thì Không Đợi Bay",
      "Khống Chế Quái & Boss: Đóng Băng AI Quái & Boss",
      "Khống Chế Quái & Boss: Giảm Sát Thương Quái Gây Ra",
      "Chiến Thắng & Skip PVP: Mở Nút Skip PVP & Tỷ Lệ Thắng Skip 100%",
      "Chiến Thắng & Skip PVP: Quét Sạch Đợt Quái Hiện Tại",
      "Chiến Thắng & Skip PVP: Thắng Ngay Đêm/Màn Hiện Tại (Bảo Vệ 5 Tầng)",
      "Thẻ Kỹ Năng BD & Reroll: Ép Phẩm Chất Thẻ BD: Tắt / Từ Tím/Vàng+ / Luôn Cam/Đỏ (Cao Nhất) / Ưu Tiên Đề Xuất & Sao Cao",
      "Thẻ Kỹ Năng BD & Reroll: Nhận Cả 3/N Thẻ Kỹ Năng Khi Chọn",
      "Thẻ Kỹ Năng BD & Reroll: Mở Khóa 99 Ô Kỹ Năng BD Chủ Động & Bị Động",
      "Thẻ Kỹ Năng BD & Reroll: Reroll Thẻ Vô Hạn Miễn Phí (Bypass Server)",
      "Thẻ Kỹ Năng BD & Reroll: Bỏ Qua Hoạt Ảnh Vòng Quay & Hộp Thẻ",
      "Tốc Độ & Auto Thông Minh: Tốc Độ Trận Đấu Không Bị Reset",
      "Tốc Độ & Auto Thông Minh: Mở Khóa Auto-Battle Mọi Chế Độ",
      "Tốc Độ & Auto Thông Minh: AI Tự Chọn Thẻ BD Tối Ưu (0.05s)"
    ],
    "systemRequirements": {
      "os": "iOS 15.0 trở lên / iPadOS 15.0+",
      "processor": "Apple A11 Bionic trở lên",
      "memory": "Tối thiểu 3 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 3 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/vn/app/duck-survival-%C4%91%E1%BA%A1i-chi%E1%BA%BFn-zombie/id6810107259?l=vi",
    "tags": [
      "Duck Survival",
      "Đại Chiến Zombie",
      "Sinh Tồn Thủ Thành",
      "Nhập Vai",
      "Xây Căn Cứ",
      "Auto Battle"
    ]
  },
  {
    "id": "toc-chien",
    "slug": "toc-chien",
    "title": "Tốc Chiến",
    "category": "Di động",
    "genre": "MOBA 5v5 Liên Minh Huyền Thoại",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "MOBA 5v5 thuần kỹ năng trên di động từ Riot Games; bản tích hợp mở khóa ESP, Map Sáng, Cam Xa, Aim Định Hướng/Đón Đầu, Auto Dùng Chiêu, Auto Né Chiêu, Mod Skin Full Effect và Stream Mode.",
    "fullDescription": "Tốc Chiến (LMHT: Tốc Chiến) đưa bạn vào đấu trường MOBA 5v5 thuần kỹ năng và chiến thuật của Liên Minh Huyền Thoại trên thiết bị di động, với hàng loạt tướng, trang phục và nhịp độ giao tranh tốc độ cao. Bản tích hợp dành cho iOS bổ sung bộ công cụ hỗ trợ toàn diện: Map Sáng, Cam Xa, Vẽ ESP/Khung, ẩn khi lộ tầm nhìn, Minimap & hiển thị địch rìa màn hình, thông tin rank/tên/bổ trợ/hồi chiêu, Aim Định Hướng & Đón Đầu, Auto Bán Đồ, Mua Đồ Không Cần Biến Về, Auto Dùng Chiêu, Auto Né Chiêu, Auto Trừng Trị, Mod Skin & Runtime Full Effect, Mod Nút Bấm/Hiệu Ứng/Thông Báo Hạ, Stream Mode và Antiban kín.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/2d/ae/a3/2daea374-791c-2d94-8662-33b0aaf2a944/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e1/c0/58/e1c058f4-ebe6-ba55-b95d-8ef24439b878/6D_ASO_Screenshots-Hwei-2778-1284_vi_VN.jpg/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e1/c0/58/e1c058f4-ebe6-ba55-b95d-8ef24439b878/6D_ASO_Screenshots-Hwei-2778-1284_vi_VN.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/35/21/94/352194e6-6350-5b80-7c5b-9a81a52cfe7c/6D_ASO_Screenshots-Rank_Millo-2778-1284_vi_VN.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/bf/ab/1c/bfab1c6d-6e02-0b36-a586-f262416ce746/Copy_of_1._2778-1284-Jinx_vi_VN.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/de/73/d7/de73d78e-cc16-58e5-ab38-3522049101c5/Copy_of_2._2778-1284-Ashe_vi_VN.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/bb/0c/c6/bb0cc602-5c0f-fd52-90c2-b8dbe9e383fe/Copy_of_3._2778-1284-Ahri_vi_VN.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/bb/86/88/bb8688dd-e5d8-8a59-39fa-f0cc2861d18a/Copy_of_4._2778-1284-Lux_vi_VN.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ef/c9/ab/efc9abf1-9b45-5c9d-bac6-165c841f479c/Copy_of_5._2778-1284-Lee_Sin_vi_VN.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/22/8e/25/228e2598-27c2-3126-a208-ef9dee154b8b/Copy_of_6._2778-1284-Seraphine_vi_VN.jpg/1920x1920bb.jpg"
    ],
    "isHot": false,
    "rating": 3.7,
    "version": "v7.3.0",
    "releaseDate": "Mới Cập Nhật",
    "developer": "VNG CORPORATION",
    "status": "Mới Cập Nhật",
    "features": [
      "Map Sáng",
      "Cam Xa",
      "Vẽ ESP",
      "Vẽ Khung",
      "Ẩn Khi Lộ Tầm Nhìn",
      "Vẽ Minimap & Trong Trận",
      "Hiện Địch Rìa Màn Hình",
      "Hiển Thị Rank Kẻ Địch",
      "Bảng Thống Kê Ghép Trận",
      "Hiện Tên & Bổ Trợ",
      "Hiện Hồi Chiêu",
      "Bảng Hồi Chiêu",
      "Check Profile",
      "Aim Định Hướng",
      "Aim Đón Đầu",
      "Auto Bán Đồ (có cainit ảo liqi ít thôi)",
      "Mua Đồ Không Cần Biến Về (đã bảo ảo liqi ít thôi)",
      "Auto Dùng Chiêu",
      "Auto Né Chiêu",
      "Auto Trừng Trị",
      "Mod Skin & Mod Skin Runtime Full Effect",
      "Mod Nút Bấm & Hiệu Ứng Nút Bấm",
      "Mod Thông Báo Hạ & Hiệu Ứng Thông Báo Hạ",
      "Stream Mode",
      "Antiban kín, Nhấp Nhố mõm 9999 phiếu (Hãy chơi như 1 con người, đừng hóa thú)"
    ],
    "systemRequirements": {
      "os": "iOS 15.0 trở lên / iPadOS 15.0+",
      "processor": "Apple A11 Bionic trở lên",
      "memory": "Tối thiểu 3 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 4 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/vn/app/lmht-t%E1%BB%91c-chi%E1%BA%BFn/id1531280382?l=vi",
    "tags": [
      "Tốc Chiến",
      "LMHT: Tốc Chiến",
      "Liên Minh Huyền Thoại",
      "Wild Rift",
      "MOBA 5v5",
      "ESP",
      "Aim"
    ]
  },
  {
    "id": "sausage-man",
    "slug": "sausage-man",
    "title": "Sausage Man v7.4 SVKey",
    "category": "Di động",
    "genre": "Battle Royale Bắn Súng Hoạt Hình",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Battle Royale bắn súng hoạt hình vui nhộn; bản tích hợp SVKey v7.4 mở khóa ESP 120 FPS, Triggerbot, Silent Aim, Sát Thần 360°, hào quang 3D và nhiều tiện ích OP.",
    "fullDescription": "Sausage Man là tựa game Battle Royale bắn súng phong cách hoạt hình với những chú xúc xích vui nhộn, chiến đấu tốc độ cao trong thế giới mở đầy màu sắc. Bản tích hợp SVKey v7.4 dành cho iOS bổ sung hệ thống ESP địch 120 FPS và ESP vật phẩm 389 items với icon ảnh thật, Triggerbot, Touch Aim, Silent Aim bẻ đạn an toàn, bộ tinh chỉnh vũ khí zero-hook, hào quang modder 3D, Spinbot/biến dạng, Sát Thần Silent 360° và vũ khí OP ăn damage thật, kèm 120 FPS ProMotion và Stream Mode.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/d4/06/9f/d4069ffa-7fc9-1763-ede0-eae488120836/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/fe/61/33/fe6133ef-39f2-f739-fa03-804d87285b91/11_U6708-_U9999_U80a0_U6d3e_U5bf9-_U4e94_U56fe-2688x1242-1-_U82f1.jpg/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/fe/61/33/fe6133ef-39f2-f739-fa03-804d87285b91/11_U6708-_U9999_U80a0_U6d3e_U5bf9-_U4e94_U56fe-2688x1242-1-_U82f1.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f3/93/f3/f393f325-aa5e-c017-8c75-c1b60cbe237e/11_U6708-_U9999_U80a0_U6d3e_U5bf9-_U4e94_U56fe-2688x1242-2-_U82f1.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b5/ce/a6/b5cea6ff-2ed0-f656-63e1-7985bccfbb5e/11_U6708-_U9999_U80a0_U6d3e_U5bf9-_U4e94_U56fe-2688x1242-3-_U82f1.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e3/64/a5/e364a51a-c805-9cd4-dd41-83a4d805a2bc/11_U6708-_U9999_U80a0_U6d3e_U5bf9-_U4e94_U56fe-2688x1242-4-_U82f1.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/90/8d/06/908d0682-9833-2e6f-e65d-61640e1f17c2/11_U6708-_U9999_U80a0_U6d3e_U5bf9-_U4e94_U56fe-2688x1242-5-_U82f1.jpg/1920x1920bb.jpg"
    ],
    "isHot": false,
    "rating": 4.7,
    "version": "v25.79",
    "releaseDate": "Mới Cập Nhật",
    "developer": "XD Entertainment Pte Ltd",
    "status": "Mới Cập Nhật",
    "features": [
      "Hiển Thị Địch (120 FPS): Bật ESP Toàn Bộ",
      "Hiển Thị Địch (120 FPS): Khung Góc (Corner Box)",
      "Hiển Thị Địch (120 FPS): Khung Xương 16 Khớp",
      "Hiển Thị Địch (120 FPS): Thanh Máu, Tên & Khoảng Cách",
      "Hiển Thị Địch (120 FPS): Tia Dẫn Đường & Đếm Địch",
      "Hiển Thị Địch (120 FPS): Hiển Thị Bot AI",
      "Hiển Thị Địch (120 FPS): Hiển Thị Đồng Đội",
      "Hiển Thị Địch (120 FPS): Hiển Thị Phương Tiện (Xe)",
      "Hiển Thị Địch (120 FPS): La Bàn ESP 360° (Địch Sau Lưng)",
      "Hiển Thị Địch (120 FPS): Bán Kính Vòng ESP 360°",
      "Hiển Thị Địch (120 FPS): Tầm Quét ESP (m)",
      "ESP Vật Phẩm & Icon Thật (389 Items): Bật ESP Vật Phẩm",
      "ESP Vật Phẩm & Icon Thật (389 Items): Hiện Icon Ảnh Thật (PNG)",
      "ESP Vật Phẩm & Icon Thật (389 Items): Hiện Tên & Khoảng Cách Đồ",
      "ESP Vật Phẩm & Icon Thật (389 Items): Chỉ Hiện Đồ VIP (Lv3-4 / Súng Xịn)",
      "ESP Vật Phẩm & Icon Thật (389 Items): Hiện Súng (AR / Sniper / SMG / SG)",
      "ESP Vật Phẩm & Icon Thật (389 Items): Hiện Đạn (5.56 / 7.62 / .300 / 9mm)",
      "ESP Vật Phẩm & Icon Thật (389 Items): Hiện Giáp / Mũ / Balo / Đồ Ngụy Trang",
      "ESP Vật Phẩm & Icon Thật (389 Items): Hiện Ống Ngắm (RedDot / 2x - 15x)",
      "ESP Vật Phẩm & Icon Thật (389 Items): Hiện Phụ Kiện & Chip Súng",
      "ESP Vật Phẩm & Icon Thật (389 Items): Hiện Hồi Máu & Tăng Lực",
      "ESP Vật Phẩm & Icon Thật (389 Items): Hiện Lựu Đạn / Thẻ Kỹ Năng / Vàng",
      "ESP Vật Phẩm & Icon Thật (389 Items): Hiện Hòm Thính (Airdrop 800m)",
      "ESP Vật Phẩm & Icon Thật (389 Items): Hiện Hòm Xác (DeathBox)",
      "ESP Vật Phẩm & Icon Thật (389 Items): Tầm Quét Vật Phẩm (m)",
      "Tự Động Bắn Khi Gặp Địch (Triggerbot v7.3): Bật Tự Động Bắn (Triggerbot)",
      "Tự Động Bắn Khi Gặp Địch (Triggerbot v7.3): Phạm Vi Kích Hoạt Tự Bắn: Tự Động Theo FOV Aim / Silent / Dùng Góc FOV Trigger Riêng",
      "Tự Động Bắn Khi Gặp Địch (Triggerbot v7.3): Check Tường Tự Bắn (Từ Nòng Súng)",
      "Tự Động Bắn Khi Gặp Địch (Triggerbot v7.3): Góc FOV Trigger Riêng (°)",
      "Tự Động Bắn Khi Gặp Địch (Triggerbot v7.3): Độ Trễ Phản Xạ Tự Bắn (ms)",
      "Aim Cảm Ứng Mượt (UIKit Touch): Bật Aim Cảm Ứng (Touch Aim)",
      "Aim Cảm Ứng Mượt (UIKit Touch): Chỉ Aim Khi Đang Bắn",
      "Aim Cảm Ứng Mượt (UIKit Touch): Vẽ Vòng FOV Aim",
      "Aim Cảm Ứng Mượt (UIKit Touch): Kiểm Tra Tường (Linecast)",
      "Aim Cảm Ứng Mượt (UIKit Touch): Đón Đầu Mục Tiêu 3D (Lead)",
      "Aim Cảm Ứng Mượt (UIKit Touch): Góc FOV Aim (°)",
      "Aim Cảm Ứng Mượt (UIKit Touch): Độ Mượt Kéo Tâm (Smooth)",
      "Aim Cảm Ứng Mượt (UIKit Touch): Vị Trí Xương Aim: Đầu (Head) / Cổ (Neck) / Ngực (Spine) / Hông (Hip)",
      "Aim Cảm Ứng Mượt (UIKit Touch): Hiện Thanh Debug HUD",
      "Silent Aim — Bẻ Đạn An Toàn (v7.3): Bật Silent Aim (Bẻ Hướng Đạn)",
      "Silent Aim — Bẻ Đạn An Toàn (v7.3): Vẽ Vòng FOV Silent",
      "Silent Aim — Bẻ Đạn An Toàn (v7.3): Check Tường Silent (An Toàn)",
      "Silent Aim — Bẻ Đạn An Toàn (v7.3): Góc FOV Silent (°)",
      "Silent Aim — Bẻ Đạn An Toàn (v7.3): Tỷ Lệ Trúng Đạn (%)",
      "Silent Aim — Bẻ Đạn An Toàn (v7.3): Vị Trí Bẻ Đạn Silent: An Toàn 70/30 Ngực-Đầu",
      "Vũ Khí & Góc Nhìn (Zero-Hook): Giảm Giật Tâm (No Recoil)",
      "Vũ Khí & Góc Nhìn (Zero-Hook): Mức Giảm Giật (%)",
      "Vũ Khí & Góc Nhìn (Zero-Hook): Tụ Đạn / Giảm Tỏa Tâm (No Spread)",
      "Vũ Khí & Góc Nhìn (Zero-Hook): Bật Ống Ngắm Siêu Nhanh (Fast ADS)",
      "Vũ Khí & Góc Nhìn (Zero-Hook): Tăng Hút Tâm Gốc (Native Assist)",
      "Vũ Khí & Góc Nhìn (Zero-Hook): Góc Nhìn Rộng (iPad View)",
      "Vũ Khí & Góc Nhìn (Zero-Hook): Độ Rộng Camera (FOV)",
      "Vũ Khí & Góc Nhìn (Zero-Hook): Xóa Sương Mù (No Fog)",
      "Hào Quang Modder 3D (Nhìn Phát Biết Pro): Vòng Ma Pháp 3D Dưới Chân",
      "Hào Quang Modder 3D (Nhìn Phát Biết Pro): Vòng Thiên Thần Halo Trên Đầu",
      "Hào Quang Modder 3D (Nhìn Phát Biết Pro): Vệt Sáng Đuôi Cầu Vồng 3D",
      "Hào Quang Modder 3D (Nhìn Phát Biết Pro): Chủ Đề Màu Hào Quang: Cầu Vồng RGB (Cyber) / Ma Đế Đỏ Đen / Thiên Thần Băng Lam / Hoàng Kim VIP",
      "Hào Quang Modder 3D (Nhìn Phát Biết Pro): Hiệu Ứng Tia Gió Tốc Độ (Anime)",
      "Xoay Người (Spinbot) & Biến Dạng: Chế Độ Xoay Người (Spinbot): Tắt / Chóng Chóng Ngang (Beyblade) / Lắc Điên (Jitter Anti-Aim) / Xoay Loạn 3D (Chaos)",
      "Xoay Người (Spinbot) & Biến Dạng: Tốc Độ Xoay Spin (°/giây)",
      "Xoay Người (Spinbot) & Biến Dạng: Đầu Siêu To Khổng Lồ (Big Head)",
      "Xoay Người (Spinbot) & Biến Dạng: Tỷ Lệ Phóng To Đầu",
      "Xoay Người (Spinbot) & Biến Dạng: Đổi Kích Cỡ Cơ Thể (Khổng Lồ / Tí Hon)",
      "Xoay Người (Spinbot) & Biến Dạng: Tỷ Lệ Kích Cỡ Nhân Vật",
      "Sát Thần 360° (Thay Telekill — Lách Server): Bật Sát Thần Silent 360°",
      "Sát Thần 360° (Thay Telekill — Lách Server): Tự Bắn Sát Thần 360° (Auto-Kill)",
      "Sát Thần 360° (Thay Telekill — Lách Server): Check Tường Sát Thần 360°",
      "Sát Thần 360° (Thay Telekill — Lách Server): Tầm Khóa Sát Thần 360° (m)",
      "Vũ Khí OP Ăn Dame Thật 100% (Đã Lọc Check Server): Đạn To / Magic Bullet (Ăn Dame Thật)",
      "Vũ Khí OP Ăn Dame Thật 100% (Đã Lọc Check Server): Bán Kính Đạn To (m)",
      "Vũ Khí OP Ăn Dame Thật 100% (Đã Lọc Check Server): Mọi Súng Thành Liên Thanh (Full-Auto)",
      "Vũ Khí OP Ăn Dame Thật 100% (Đã Lọc Check Server): Đạn Bay Thẳng Không Rơi (Zero Drop)",
      "Vũ Khí OP Ăn Dame Thật 100% (Đã Lọc Check Server): Thay Đạn Siêu Nhanh (Fast Reload v7.3)",
      "Vũ Khí OP Ăn Dame Thật 100% (Đã Lọc Check Server): Thời Gian Thay Đạn Còn (%)",
      "Vũ Khí OP Ăn Dame Thật 100% (Đã Lọc Check Server): Đạn Xuyên Mục Tiêu & Tăng Tầm Xa",
      "Vũ Khí OP Ăn Dame Thật 100% (Đã Lọc Check Server): Không Quá Nhiệt Súng (No Overheat)",
      "Hiệu Năng & Lưu Cài Đặt Menu: Mở Khóa 120 FPS ProMotion",
      "Hiệu Năng & Lưu Cài Đặt Menu: Lưu Cấu Hình Menu Ngay (Tự Động Đã Bật)",
      "Hiệu Năng & Lưu Cài Đặt Menu: Khôi Phục Toàn Bộ Về Mặc Định",
      "Hiệu Năng & Lưu Cài Đặt Menu: Xem Thông Tin Key & Hạn Sử Dụng (SVKey)",
      "Hiệu Năng & Lưu Cài Đặt Menu: Ẩn Quay Màn Hình (Stream)"
    ],
    "systemRequirements": {
      "os": "iOS 13.0 trở lên / iPadOS 13.0+",
      "processor": "Apple A11 Bionic trở lên",
      "memory": "Tối thiểu 3 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 6 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/us/app/sausage-man/id1563750315?l=vi",
    "tags": [
      "Sausage Man",
      "SVKey v7.4",
      "Battle Royale",
      "ESP 120 FPS",
      "Triggerbot",
      "Silent Aim"
    ]
  },
  {
    "id": "dramabox-xem-phim-ngan",
    "slug": "dramabox-xem-phim-ngan",
    "title": "DramaBox – Xem Phim Ngắn",
    "category": "Di động",
    "genre": "Phim Ngắn / Giải Trí",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Kho phim ngắn đủ thể loại xem mọi lúc trên iOS; bản tích hợp mở khóa VIP, 1080p, tua tự động, chặn quảng cáo, tải offline 12 luồng và nhiều tính năng AI.",
    "fullDescription": "DramaBox mang đến kho phim ngắn đủ thể loại từ tình cảm, kỳ ảo, giật gân đến hài kịch, mỗi tập chỉ vài phút và cập nhật liên tục. Bản tích hợp dành cho iOS mở khóa đặc quyền VIP, tập phim và paywall; trình phát 1080p, tốc độ 0.5x–5.0x, PiP, phụ đề và tự động chuyển tập; chặn quảng cáo, nhận thưởng 0ms; tải offline 12 luồng, trích xuất luồng .M3U8/.MP4, tự động nhiệm vụ cày xu, AI Chat và lớp bảo vệ AntiFraud.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/99/f8/44/99f844a9-6a38-2397-5c6b-eb9c8974d81c/AppIcon-0-0-1x_U007ephone-0-1-0-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ce/05/3b/ce053bca-7838-2885-b374-4f330f5a3f9a/01.png/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ce/05/3b/ce053bca-7838-2885-b374-4f330f5a3f9a/01.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/76/36/aa/7636aa16-f70c-c9c8-aade-e8a2d8b03c26/02.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/10/0e/7a/100e7aca-388a-287c-724e-ab2f190f6082/03.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b3/10/b3/b310b3d2-5a01-54c0-5e14-1276a47f2ea0/04.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/bd/ca/87/bdca875c-1a79-d0a3-9de4-c8264cbe1720/05.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/cc/44/94/cc4494dd-af1a-7643-2f0a-87cc65d629b2/06.png/1920x1920bb.jpg"
    ],
    "isHot": false,
    "rating": 4.8,
    "version": "v7.4.0",
    "releaseDate": "Mới Cập Nhật",
    "developer": "STORYMATRIX PTE. LTD",
    "status": "Mới Cập Nhật",
    "features": [
      "Đặc Quyền VIP & Hội Viên: Kích Hoạt VIP / Ad-Free Hội Viên",
      "Đặc Quyền VIP & Hội Viên: Đồng Bộ JSON VIP & Thẻ Hội Viên V2",
      "Đặc Quyền VIP & Hội Viên: Mở Khóa Xem Trước Cửa Hàng Điểm V3",
      "Đặc Quyền VIP & Hội Viên: Hiển Thị Xu / Bonus Ảo Trên Ví",
      "Đặc Quyền VIP & Hội Viên: Làm Mới Trạng Thái VIP Ngay",
      "Tập Phim, Tương Tác & Paywall: Chuẩn Hóa JSON Mở Khóa Tập & Chất Lượng",
      "Tập Phim, Tương Tác & Paywall: Tự Động Mở Khóa Tập Tiếp Theo",
      "Tập Phim, Tương Tác & Paywall: Mở Khóa Nhánh Phim Tương Tác",
      "Tập Phim, Tương Tác & Paywall: Bỏ Qua Lớp Phủ Sắp Ra Mắt / Xem Thử",
      "Tập Phim, Tương Tác & Paywall: Đóng Popup Paywall & Gợi Ý Đăng Ký VIP",
      "Tập Phim, Tương Tác & Paywall: Tự Chuyển Xem QC Khi Thiếu Xu Mở Tập",
      "Tốc Độ, Độ Phân Giải & Âm Thanh: Tốc Độ Phát (Pitch Fix >2.0x): Tắt (Mặc Định) / 0.5x Chậm / 0.75x / 1.25x / 1.5x / 2.0x Nhanh / 2.5x (Pitch Fix) / 3.0x (Pitch Fix)",
      "Tốc Độ, Độ Phân Giải & Âm Thanh: Thanh Trượt Tốc Độ (0.5x - 5.0x)",
      "Tốc Độ, Độ Phân Giải & Âm Thanh: Tăng Tốc Giữ Nhấn Tua Nhanh (1.5x)",
      "Tốc Độ, Độ Phân Giải & Âm Thanh: Mở Khóa 1080p HD & Không Giới Hạn ABR",
      "Tốc Độ, Độ Phân Giải & Âm Thanh: Tự Chọn Luồng Video Độ Phân Giải Cao Nhất",
      "Tốc Độ, Độ Phân Giải & Âm Thanh: Mở Khóa Hình Trong Hình (Native PiP)",
      "Tốc Độ, Độ Phân Giải & Âm Thanh: Phát Nhạc Nền & Khi Khóa Màn Hình",
      "Tốc Độ, Độ Phân Giải & Âm Thanh: Khuếch Đại Âm Lượng (100% - 300%)",
      "Tự Động Tua, Khung Hình & Phụ Đề: Tự Động Chuyển Tập Khi Hết Video",
      "Tự Động Tua, Khung Hình & Phụ Đề: Tự Bỏ Qua Intro Đầu Tập (0 - 30s)",
      "Tự Động Tua, Khung Hình & Phụ Đề: Tự Bỏ Qua Outro Cuối Tập (0 - 30s)",
      "Tự Động Tua, Khung Hình & Phụ Đề: Lặp Lại Tập Hiện Tại (Loop)",
      "Tự Động Tua, Khung Hình & Phụ Đề: Tua Chính Xác Từng Khung Hình",
      "Tự Động Tua, Khung Hình & Phụ Đề: Luôn Mở Khóa Thanh Kéo Tua Thời Gian",
      "Tự Động Tua, Khung Hình & Phụ Đề: Phóng Đầy Màn Hình (Aspect Fill)",
      "Tự Động Tua, Khung Hình & Phụ Đề: Lật Ngang Khung Hình (Mirror)",
      "Tự Động Tua, Khung Hình & Phụ Đề: Xoay Góc Khung Hình Video: 0° (Mặc Định) / 90° Phải / 180° Ngược / 270° Trái",
      "Tự Động Tua, Khung Hình & Phụ Đề: Ẩn Phụ Đề Ngoại Vi",
      "Tự Động Tua, Khung Hình & Phụ Đề: Cỡ Chữ Phụ Đề (75% - 200%)",
      "Chặn Quảng Cáo Làm Phiền: Chặn Quảng Cáo Mở App Splash 0ms",
      "Chặn Quảng Cáo Làm Phiền: Chặn Quảng Cáo Xen Kẽ & H5 Safari",
      "Chặn Quảng Cáo Làm Phiền: Chặn Quảng Cáo Lướt Tập & Banner",
      "Chặn Quảng Cáo Làm Phiền: Xóa Sạch Bộ Đệm Quảng Cáo Trong RAM",
      "Nhận Thưởng Tức Thì & Watermark: Nhận Thưởng Quảng Cáo 0ms (Không Xem QC)",
      "Nhận Thưởng Tức Thì & Watermark: Tự Xác Nhận Popup Xem Thêm Quảng Cáo",
      "Nhận Thưởng Tức Thì & Watermark: Xóa Logo / Watermark Mạng Quảng Cáo",
      "Mở Khóa Tải Offline & Đa Luồng: Mở Khóa Tải Phim Offline VIP & 1080p",
      "Mở Khóa Tải Offline & Đa Luồng: Không Giới Hạn Số Tập Tải (99,999 Tập)",
      "Mở Khóa Tải Offline & Đa Luồng: Tăng Tốc 12 Luồng Tải Song Song (Turbo)",
      "Mở Khóa Tải Offline & Đa Luồng: Chống Hết Hạn / Thu Hồi Phim Đã Tải",
      "Mở Khóa Tải Offline & Đa Luồng: Cho Phép Tải Qua Mạng Di Động 4G/5G",
      "Trích Xuất Luồng .M3U8 / .MP4: Tự Bắt Link Luồng .M3U8 / .MP4 Đang Phát",
      "Trích Xuất Luồng .M3U8 / .MP4: Sao Chép URL Luồng Video Hiện Tại",
      "Trích Xuất Luồng .M3U8 / .MP4: Sao Chép URL Kèm Cookie CDN Đã Ký",
      "Tự Động Nhiệm Vụ & Tăng Tốc Xu: Tăng Tốc Đồng Hồ Cày Xu Xem Phim",
      "Tự Động Nhiệm Vụ & Tăng Tốc Xu: Hệ Số Cày Xu (1x - 10x Không Méo Hình)",
      "Tự Động Nhiệm Vụ & Tăng Tốc Xu: Tự Điểm Danh & Nhận Thưởng Nhiệm Vụ",
      "Tự Động Nhiệm Vụ & Tăng Tốc Xu: Bỏ Đếm Ngược Nhiệm Vụ WebView H5 (0s)",
      "Tự Động Nhiệm Vụ & Tăng Tốc Xu: Thu Thập Toàn Bộ Túi Xu & Thưởng Ngay",
      "AI Chat & Tính Năng Ẩn A/B: Mở Khóa AI Chat (Xóa CTA / Khóa Nhập / Lưu Ảnh)",
      "AI Chat & Tính Năng Ẩn A/B: Mở Khóa Giọng Nói AI & Tab AI Trong Tủ Phim",
      "AI Chat & Tính Năng Ẩn A/B: Mở Khóa Cửa Sổ Nổi, Đổi Giao Diện & Icon VIP",
      "AI Chat & Tính Năng Ẩn A/B: Mở Khóa Bình Luận Tập Phim & Lọc Đề Xuất",
      "Quay Màn Hình & Giao Diện Sạch: Chống Màn Đen Khi Quay / Chụp Màn Hình",
      "Quay Màn Hình & Giao Diện Sạch: Chế Độ Rạp Phim Thuần Khiết (Clean UI)",
      "Quay Màn Hình & Giao Diện Sạch: Tắt Bình Luận Trôi (Danmu Bullet)",
      "Quay Màn Hình & Giao Diện Sạch: Ẩn Nhãn VIP Trên Thẻ Phim Trang Chủ",
      "Quay Màn Hình & Giao Diện Sạch: Chặn Popup Cập Nhật, Đánh Giá & Giữ Chân",
      "Dev, Ngôn Ngữ & Tường Lửa: Mở Khóa Nút Dev / Domain Trong Cài Đặt App",
      "Dev, Ngôn Ngữ & Tường Lửa: Ngôn Ngữ Giao Diện (16 Ngôn Ngữ Gốc): Mặc Định Hệ Thống / Tiếng Việt (vi) / English (en) / 简体中文 (zh-Hans) / 繁體中文 (zh-Hant) / 日本語 (ja) / 한국어 (ko) / Bahasa Indonesia (id) / …",
      "Dev, Ngôn Ngữ & Tường Lửa: Mở Trình Đổi Máy Chủ (Domain Switcher)",
      "Dev, Ngôn Ngữ & Tường Lửa: Tường Lửa Chặn Telemetry / Crashlytics / SLS",
      "Dev, Ngôn Ngữ & Tường Lửa: Bảo Vệ Chống Văng Sideload (AntiFraud Guard)",
      "Giao Diện: Tùy Chọn Màu",
      "Giao Diện: Kích Thước: 100% / 125% / 150% / 200%",
      "Giao Diện: Ẩn/Hiện Khi Quay/Chụp Màn Hình"
    ],
    "systemRequirements": {
      "os": "iOS 15.1 trở lên / iPadOS 15.1+",
      "processor": "Apple A11 Bionic trở lên",
      "memory": "Tối thiểu 3 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 2 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/us/app/dramabox-filmes-e-dramas/id6445905219?l=vi",
    "tags": [
      "DramaBox",
      "Phim Ngắn",
      "Giải Trí",
      "VIP",
      "Tải Offline",
      "Chặn Quảng Cáo"
    ]
  },
  {
    "id": "bounty-bash-idle-pirate-rpg",
    "slug": "bounty-bash-idle-pirate-rpg",
    "title": "Bounty Bash: Idle Pirate RPG",
    "category": "Di động",
    "genre": "Nhập Vai Idle Hải Tặc",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Idle RPG hải tặc với đội thuyền tự chiến 24/7, 50+ anh hùng và hải trình bất tận; bản tích hợp mở khóa Free IAP, bơm tài nguyên, one-hit, bất tử và auto thắng màn.",
    "fullDescription": "Bounty Bash: Idle Pirate RPG đưa bạn làm thuyền trưởng đội hải tặc tự động chiến đấu, nhặt kho báu và lớn mạnh ngay cả khi offline, với hơn 50 anh hùng, tàu chiến nâng cấp và các trận hải chiến hoành tráng. Bản tích hợp dành cho iOS mở khóa mua hàng IAP miễn phí, bỏ quảng cáo, bơm tài nguyên tùy chọn, gói bơm 1-chạm toàn bộ vật phẩm, tăng sát thương, bất tử, pháo liên thanh, no CD, tự thắng màn và tăng tốc trận đấu.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/68/64/ab/6864ab32-bc99-f1d5-e86b-493808946484/AppIcon-IronJawFlat-0-0-1x_U007epad-0-1-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/29/33/fb/2933fbae-4dd8-05bf-4f2b-f96513413931/Appstore_01_V4_A.jpg/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/29/33/fb/2933fbae-4dd8-05bf-4f2b-f96513413931/Appstore_01_V4_A.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a3/0c/44/a30c44da-2777-d38c-7f88-31b452953511/Appstore_03_V4.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e6/8f/f0/e68ff0ca-f6d7-c298-7ed1-67005474df89/Appstore_02_V4.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ea/a4/b5/eaa4b5c4-11d9-e8ee-0646-d3c34880ec4d/Appstore_04_V3.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d6/13/90/d6139067-1526-80a2-5fdf-aba09c9af19f/Appstore_04_V4_B.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/cf/13/1d/cf131d18-bd48-ed5f-5559-44249ea895c4/pvp.PNG/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2c/59/43/2c594355-d0fd-466e-2411-526a470cda74/boss.PNG/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/6f/78/f3/6f78f3fa-5389-d6aa-5f58-aff67c5939c9/wheel.PNG/1920x1920bb.jpg"
    ],
    "isHot": false,
    "rating": 4.8,
    "version": "v1.1.245",
    "releaseDate": "Mới Cập Nhật",
    "developer": "Limebolt Inc",
    "status": "Mới Cập Nhật",
    "features": [
      "Sát Thương & Phòng Thủ: Tăng Sát Thương",
      "Sát Thương & Phòng Thủ: Bất Tử",
      "Sát Thương & Phòng Thủ: Pháo Liên Thanh",
      "Sát Thương & Phòng Thủ: Không Hồi Chiêu Kỹ Năng",
      "Sát Thương & Phòng Thủ: Tự Động Thắng Qua Màn",
      "Sát Thương & Phòng Thủ: Tăng Tốc Độ Trận Đấu",
      "Đặc Quyền IAP & Quảng Cáo: Mua Hàng IAP Tiền Thật Miễn Phí (Free IAP)",
      "Đặc Quyền IAP & Quảng Cáo: Bỏ Qua Quảng Cáo & Nhận Thưởng 0 Giây",
      "Đặc Quyền IAP & Quảng Cáo: Khóa Không Giảm Tài Nguyên Khi Mua/Nâng",
      "Đặc Quyền IAP & Quảng Cáo: Quick Loot 0 Kim Cương & X100 Thưởng AFK",
      "Tùy Chọn Tài Nguyên: Bơm Tài Nguyên Tùy Chọn",
      "Tùy Chọn Tài Nguyên: Nhập Tên Tài Nguyên",
      "Tùy Chọn Tài Nguyên: Nhập Số Lượng",
      "Tùy Chọn Tài Nguyên: Xác Nhận",
      "Gói Bơm Tài Nguyên 1-Chạm: Bơm Toàn Bộ Vé Gacha, Đá Quý & Nam Châm",
      "Gói Bơm Tài Nguyên 1-Chạm: Bơm Toàn Bộ Chìa Khóa Phụ Bản & Năng Lượng",
      "Gói Bơm Tài Nguyên 1-Chạm: Bơm Nguyên Liệu Nâng Tàu, Đảo & 6 Lõi Tàu",
      "Gói Bơm Tài Nguyên 1-Chạm: Bơm Đạo Cụ Câu Cá, Đào Kho Báu & Xu Shop",
      "Gói Bơm Tài Nguyên 1-Chạm: Bơm Tất Cả Vật Phẩm (All-In-One Max Pack)",
      "Giao Diện: Tùy Chọn Màu",
      "Giao Diện: Kích Thước (100% / 125% / 150% / 200%)",
      "Giao Diện: Ẩn/Hiện Khi Quay/Chụp Màn Hình",
      "Giao Diện: Chế Độ"
    ],
    "systemRequirements": {
      "os": "iOS 15.0 trở lên / iPadOS 15.0+",
      "processor": "Apple A11 Bionic trở lên",
      "memory": "Tối thiểu 3 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 3 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/us/app/bounty-bash-idle-pirate-rpg/id6446805044?l=vi",
    "tags": [
      "Bounty Bash",
      "Idle RPG",
      "Hải Tặc",
      "Free IAP",
      "Bơm Tài Nguyên"
    ]
  },
  {
    "id": "bida-zingplay",
    "slug": "bida-zingplay",
    "title": "Bida Zingplay",
    "category": "Di động",
    "genre": "Bida Online 8 Bi / 9 Bi",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Bida ZingPlay — game bi-a số 1 Việt Nam với 8 bi, 9 bi và Bàn Đại Gia; bản tích hợp mở khóa ESP đường ngắm, Auto AI, Auto-Play, Mod Skin ảo, 120 FPS và chống quay màn hình.",
    "fullDescription": "Bida ZingPlay là game bi-a online hàng đầu Việt Nam với luật 8 bi, 9 bi và Bàn Đại Gia, hệ thống CLB, bộ sưu tập gậy và nhiều sự kiện hấp dẫn. Bản tích hợp dành cho iOS bổ sung bộ công cụ toàn diện: ESP đường ngắm vật lý, gợi ý đường AI #1, Auto-Play và Auto AI tối ưu, tự đặt bi cái, tự chỉnh ép-phê/spin, luật chơi & bộ lọc thông minh, 120 FPS ProMotion, Mod Skin ảo và giao diện tùy biến.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f5/2f/2a/f52f2a1f-49df-611a-1133-83a35cb2bfc1/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0a/51/f7/0a51f77c-088e-cda7-861a-1227ba40738f/f942c09f-3577-4d23-92db-30bb217a900f_8bi_vn.PNG/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0a/51/f7/0a51f77c-088e-cda7-861a-1227ba40738f/f942c09f-3577-4d23-92db-30bb217a900f_8bi_vn.PNG/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/cd/3f/aa/cd3faafc-d9db-23c3-1260-f1aa538e18fa/58fb3cc0-736f-40ac-abe7-8a59f76731bc_9bi_vn.PNG/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e0/f1/19/e0f119ae-769a-27ed-32e0-f38b3e7ddb7b/62ca5093-d737-4ec0-8610-fe3b54917832_endgame_vn.PNG/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b1/04/22/b10422b8-6ae4-227f-401b-da7e4dd68966/917d4230-1ac3-47d0-9ae2-59885f1fb379_SCS_2208x1242_5.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/be/07/fc/be07fcb7-97e8-8ae6-b216-583adec66d84/a5ea5c28-0c7c-47d1-ad2d-02f7df54f071_SCS_2208x1242_6.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9b/f9/c9/9bf9c9b7-2fbc-4ffe-de99-fce16510618a/dcfbca81-e351-4e3c-82ca-1efea0fce136_SCS_2208x1242_8.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/da/be/e9/dabee994-9595-ab09-8447-b2bace0968ec/7443fccb-842a-43e7-93ef-33242520b6dd_SCS_2208x1242_9.png/1920x1920bb.jpg"
    ],
    "isHot": false,
    "rating": 3.9,
    "version": "v2.05",
    "releaseDate": "Mới Cập Nhật",
    "developer": "ZINGPLAY VIETNAM COMPANY LIMITED",
    "status": "Mới Cập Nhật",
    "features": [
      "Đường Ngắm ESP: Bật ESP Vật Lý Gốc",
      "Đường Ngắm ESP: Phong Cách Đường Ngắm (Classic (Kuro) / Ember / Melora Glass)",
      "Đường Ngắm ESP: Thu Gọn Line Khi Bi Lăn",
      "Đường Ngắm ESP: Đường Bi & Vòng Tiếp Xúc",
      "Đường Ngắm ESP: Vòng Tròn Điểm Dừng Bi",
      "Đường Ngắm ESP: Tia Đập Băng & A-Băng",
      "Đường Ngắm ESP: Hiệu Ứng Hạt Sáng (Ember)",
      "Hiển Thị & Thông Số: Gợi Ý Đường AI #1 Tối Ưu",
      "Hiển Thị & Thông Số: Hiện Bi Chạm Phụ (Nhẹ)",
      "Hiển Thị & Thông Số: Cảnh Báo Sai Bi & Lọt Cái",
      "Hiển Thị & Thông Số: Bản Đồ Ăn Phụ Nhiều Bi",
      "Hiển Thị & Thông Số: Khung Bàn & 6 Lỗ Chi Tiết",
      "Hiển Thị & Thông Số: Độ Mảnh Nét Vẽ",
      "Hiển Thị & Thông Số: Lực Xem Trước Quỹ Đạo",
      "Hiển Thị & Thông Số: Chỉ Số Lực Gậy Online",
      "Auto-Play: Full Auto-Play",
      "Auto-Play: Chỉ Tự Xoay Khóa Tâm Lỗ",
      "Auto-Play: Nút Nổi “ĐÁNH CHUẨN”",
      "Auto-Play: Tự Đặt Bi Cái (BIH / Đề Pa)",
      "Auto-Play: Tự Chỉnh Ép-Phê & Spin",
      "Auto-Play: Đề Pa Chuẩn 100% (Khóa Lệch 0°)",
      "Chiến Thuật & Cảm Ứng: Chiến Thuật AI (Chuẩn Dọn Bàn 2-Ply / Chuẩn Tâm Lỗ Tuyệt Đối / Tấn Công Giải Hết (Băng/Combo) / Như Người (Hạn Chế Đánh Ảo))",
      "Chiến Thuật & Cảm Ứng: Thời Gian Think Tối Đa",
      "Chiến Thuật & Cảm Ứng: Độ Trễ Trước Khi Cầm Cơ",
      "Chiến Thuật & Cảm Ứng: Vi Chỉnh Góc Tay Siêu Mượt",
      "Chiến Thuật & Cảm Ứng: Độ Nhạy Vi Chỉnh Góc",
      "Luật Chơi & Bộ Lọc: Luật Bàn Hiện Tại (Tự Động Theo Bàn / 8 Bi: Trơn / 8 Bi: Sọc / 8 Bi: Chốt Bi Số 8 / 9 Bi / Tự Do / Lỗ 10 / Bàn Đại Gia (Bài))",
      "Luật Chơi & Bộ Lọc: Ưu Tiên Ăn Lỗ Sao & Lỗ 10",
      "Luật Chơi & Bộ Lọc: Lọc Cơ Chạm Sai Luật",
      "Luật Chơi & Bộ Lọc: Báo Sớm Đề 3 & Soi Bi Đối Thủ",
      "Luật Chơi & Bộ Lọc: Tự Thoát & Vào Lại Khi Xong Ván (Tắt / Thường (8 Bi) / Bàn Đại Gia)",
      "Luật Chơi & Bộ Lọc: Né Đối Thủ Giàu Hơn (Out Tìm Bàn)",
      "Luật Chơi & Bộ Lọc: Ngưỡng Vàng Đối Thủ Gấp Mình",
      "Riêng Tư & Quay Phim: Chống Quay Màn Hình (Stream)",
      "Hiệu Năng & Tiện Ích: Chặn Sạch Quảng Cáo Tự Bật",
      "Hiệu Năng & Tiện Ích: Mở Khóa 120 FPS ProMotion",
      "Hiệu Năng & Tiện Ích: Tăng Tốc Hoạt Ảnh Bàn Đấu",
      "Hiệu Năng & Tiện Ích: Hệ Số Tốc Độ Hoạt Ảnh",
      "Mod Skin Ảo (Client): Bật Mod Skin Ảo",
      "Mod Skin Ảo (Client): Hiệu Ứng Động Gậy S / Bàn",
      "Mod Skin Ảo (Client): Giữ Gậy Đối Thủ Lượt Họ",
      "Mod Skin Ảo (Client): Bộ Trang Bị Đang Chọn (Gậy / Mặt Bàn / Lá Bài / Khung)",
      "Mod Skin Ảo (Client): Áp Dụng Lại Lên Bàn Ngay",
      "Mod Skin Ảo (Client): Về Mặc Định Tất Cả Skin",
      "Danh Sách Skin (Có Ảnh): Gậy: 59 gậy kèm ảnh thật, tìm tên bằng kính lúp",
      "Danh Sách Skin (Có Ảnh): Bàn: 15 mặt bàn & viền động",
      "Danh Sách Skin (Có Ảnh): Bài: 4 mặt lưng bài Bàn Đại Gia",
      "Danh Sách Skin (Có Ảnh): Khung: 17 khung Avatar Sảnh & Bàn Đấu (Top 1–3)",
      "Cài Đặt Giao Diện: Chống Quay Màn Hình (Stream)",
      "Cài Đặt Giao Diện: Glass Blur",
      "Cài Đặt Giao Diện: Glass Opacity",
      "Cài Đặt Giao Diện: Theme (Mirage Nebula / Violet Sunset / Deep Aurora / Obsidian Minimal)",
      "Cài Đặt Giao Diện: Backdrop Tint",
      "Cài Đặt Giao Diện: Menu Scale",
      "Cài Đặt Giao Diện: Màu Chủ Đạo",
      "Cài Đặt Giao Diện: Đặt Lại Vị Trí Menu",
      "Cài Đặt Giao Diện: Ẩn Quay Màn Hình",
      "Cài Đặt Giao Diện: Mở Telegram"
    ],
    "systemRequirements": {
      "os": "iOS 13.6 trở lên / iPadOS 13.6+",
      "processor": "Apple A11 Bionic trở lên",
      "memory": "Tối thiểu 3 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 2 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/vn/app/bida-zingplay/id1570746506?l=vi",
    "tags": [
      "Bida Zingplay",
      "Bi-a Online",
      "Auto AI",
      "ESP Đường Ngắm",
      "Mod Skin",
      "120 FPS"
    ]
  },
  {
    "id": "zombie-survivor-bang-bang-io",
    "slug": "zombie-survivor-bang-bang-io",
    "title": "Zombie Survivor: Bang Bang.io",
    "category": "Di động",
    "genre": "Bắn Súng Sinh Tồn Roguelike 3D",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Bắn súng sinh tồn 3D Roguelike hậu tận thế, chiến đấu tự động một tay; bản tích hợp mở khóa One Hit Kill, hệ số sát thương, bất tử, đóng băng quái, tốc độ bắn và nam châm hút đồ.",
    "fullDescription": "Zombie Survivor: Bang Bang.io đưa bạn vào thế giới hậu tận thế bị zombie chiếm đóng, chiến đấu qua từng đợt quái dồn dập với lối chơi bắn súng Roguelike 3D, điều khiển một tay và nhịp độ nhanh. Bản tích hợp dành cho iOS bổ sung One Hit Kill, hệ số sát thương, bất tử, đóng băng quái vật, nạp đạn tức thời, tăng tốc độ bắn/đạn/chạy, tốc độ game, nam châm hút đồ và bỏ qua quảng cáo nhận thưởng.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/7c/6d/3e/7c6d3e3c-a42c-198e-721f-1f9a38332d32/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ad/98/e0/ad98e088-e9f6-8bbd-f7da-26f06d82aaf0/p_U897f_U73ed_U7259.jpg/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ad/98/e0/ad98e088-e9f6-8bbd-f7da-26f06d82aaf0/p_U897f_U73ed_U7259.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/13/36/c4/1336c427-61d1-94f2-75cd-a8bd8f77799f/3_U8d8a_U5357.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ab/87/73/ab877319-9c11-c409-32c2-443ee5319b56/1_U8d8a_U5357.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/07/33/98/0733981c-fb16-ddd1-e2b8-6cf9a0c6e37f/2_U8d8a_U5357.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/52/0c/9e/520c9ea5-d0bc-d4a3-621d-997642dd8fc5/1242x2688.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/bb/f3/46/bbf34680-037f-0275-58b9-10e8820b4962/6_U8d8a_U5357.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/70/18/55/701855cb-2c8f-2866-d68b-9e34a81ec409/5_U8d8a_U5357.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c0/3c/e6/c03ce60d-09b7-8b7a-59f8-517257f8df53/MuMu-20260304-140429-058.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/89/48/66/89486612-c753-c062-5373-5019989671de/MuMu-20260304-140334-340.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/bf/a0/4d/bfa04dcf-e203-1217-9fb7-475a3154c477/MuMu-20260304-115303-115202600304.png/1920x1920bb.jpg"
    ],
    "isHot": false,
    "rating": 4.9,
    "version": "v7.0.0",
    "releaseDate": "Mới Cập Nhật",
    "developer": "GLOBAL CULTURAL MEDIA CO., LIMITED",
    "status": "Mới Cập Nhật",
    "features": [
      "Chiến Đấu: One Hit Kill",
      "Chiến Đấu: Hệ Số Sát Thương",
      "Chiến Đấu: Bất Tử",
      "Chiến Đấu: Đóng Băng Quái Vật",
      "Chiến Đấu: Nạp Đạn Tức Thời",
      "Chiến Đấu: Tốc Độ Bắn",
      "Chiến Đấu: Tăng Đạn Bắn",
      "Chiến Đấu: Tốc Độ Chạy Player",
      "Chiến Đấu: Tốc Độ Game",
      "Hút Đồ: Nam Châm Hút",
      "Đặc Quyền: Bỏ Qua Quảng Cáo Nhận Thưởng"
    ],
    "systemRequirements": {
      "os": "iOS 12.0 trở lên / iPadOS 12.0+",
      "processor": "Apple A11 Bionic trở lên",
      "memory": "Tối thiểu 3 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 4 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/us/app/zombie-survivor-bang-bang-io/id6670198111?l=vi",
    "tags": [
      "Zombie Survivor",
      "Bang Bang.io",
      "Roguelike",
      "Bắn Súng Sinh Tồn",
      "One Hit Kill"
    ]
  },
  {
    "id": "tribal-clash",
    "slug": "tribal-clash",
    "title": "Tribal Clash",
    "category": "Di động",
    "genre": "Chiến Thuật Thời Gian Thực / Thủ Thành",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Chiến thuật thời gian thực đầy kịch tính với đội quân, anh hùng và công trình; bản tích hợp mở khóa bất tử, one-hit, Free IAP, vô hạn tài nguyên, ESP 2D và Stream Mode.",
    "fullDescription": "Tribal Clash là game chiến thuật thời gian thực nơi bạn dẫn dắt đội quân, chiêu mộ anh hùng, nâng cấp đơn vị và xây dựng chiến thuật để đánh bại kẻ thù trên nhiều bản đồ. Bản tích hợp dành cho iOS mở khóa bất tử quân mình & nhà chính, một đánh hạ địch & đập trứng 1 chạm, không hồi chiêu, vô hạn vàng trận đấu, Free IAP & BattlePass, vô hạn vàng/kim cương/thể lực, hệ số tốc độ trận đấu, ESP 2D định vị quân & trụ địch, Stream Mode và thông tin bản quyền Xyris.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/85/16/c2/8516c22d-54e7-c3dd-3402-cb54ab66266e/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ab/56/70/ab5670a5-895f-ea88-9d98-8162c2501c1f/_U7d2b_U8272.png/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ab/56/70/ab5670a5-895f-ea88-9d98-8162c2501c1f/_U7d2b_U8272.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/76/fe/6c/76fe6c97-f452-0cd3-c648-e4bd100e1e96/_U84dd_U7d2b_U8272.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b2/d2/75/b2d27585-6be0-f49d-0a15-d8fb94dfe9f0/_U7eff_U8272.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/00/5b/3f/005b3f79-95c4-cc2d-b309-b063663ce2bb/_U7ea2_U8272.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c6/6d/87/c66d8791-cae9-f74c-670a-87ab9394d499/_U84dd_U8272.png/1920x1920bb.jpg"
    ],
    "isHot": false,
    "rating": 4.7,
    "version": "v1.0.33",
    "releaseDate": "Mới Cập Nhật",
    "developer": "Voodoo",
    "status": "Mới Cập Nhật",
    "features": [
      "Chiến Đấu & Đội Hình Quân Mình: Bất Tử Quân Mình & Nhà Chính",
      "Chiến Đấu & Đội Hình Quân Mình: Một Đánh Hạ Địch & Đập Trứng 1 Chạm",
      "Chiến Đấu & Đội Hình Quân Mình: Không Hồi Chiêu Kỹ Năng & Đánh Nhanh",
      "Chiến Đấu & Đội Hình Quân Mình: Vô Hạn Vàng Trận Đấu & Tăng Tốc Thợ Mỏ",
      "Cửa Hàng & Tài Nguyên Sảnh Chính: Mua Hàng Miễn Phí (Free IAP & Mở BattlePass)",
      "Cửa Hàng & Tài Nguyên Sảnh Chính: Vô Hạn Vàng, Kim Cương & Thể Lực",
      "Tốc Độ Trận Đấu: Hệ Số Tốc Độ Trận Đấu",
      "Hiển Thị ESP 2D • Định Vị Quân & Trụ Địch: Bật Định Vị ESP 2D Phe Địch",
      "Hiển Thị ESP 2D • Định Vị Quân & Trụ Địch: Hiện Khung Góc Mục Tiêu",
      "Hiển Thị ESP 2D • Định Vị Quân & Trụ Địch: Hiện Tia Định Vị Trụ Địch",
      "Hiển Thị ESP 2D • Định Vị Quân & Trụ Địch: Hiện Thanh Máu Mục Tiêu",
      "Hiển Thị ESP 2D • Định Vị Quân & Trụ Địch: Hiện Chỉ Số Máu (HP)",
      "Hiển Thị & Quay Màn Hình: Chế Độ Ẩn Quay Phim (Stream Mode)",
      "Thông Tin Bản Quyền Xyris (Quang Key): Key",
      "Thông Tin Bản Quyền Xyris (Quang Key): Trạng Thái: Đã Kích Hoạt",
      "Thông Tin Bản Quyền Xyris (Quang Key): Hạn Dùng",
      "Thông Tin Bản Quyền Xyris (Quang Key): Kiểm Tra Trạng Thái Bản Quyền",
      "Quản Lý Giao Diện & Hệ Thống: Kiểm Tra Đồng Bộ Auto-Update IL2CPP",
      "Quản Lý Giao Diện & Hệ Thống: Đặt Lại Vị Trí Menu & Nút Nổi"
    ],
    "systemRequirements": {
      "os": "iOS 15.0 trở lên / iPadOS 15.0+",
      "processor": "Apple A11 Bionic trở lên",
      "memory": "Tối thiểu 3 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 4 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/vn/app/tribal-clash/id6777958774?l=vi",
    "tags": [
      "Tribal Clash",
      "Chiến Thuật Thời Gian Thực",
      "Voodoo",
      "ESP 2D",
      "Free IAP"
    ]
  },
  {
    "id": "di-gioi-sinh-ton-oeg",
    "slug": "di-gioi-sinh-ton-oeg",
    "title": "Dị Giới Sinh Tồn - OEG",
    "category": "Di động",
    "genre": "Sinh Tồn Farm Quái / Roguelike",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "shortDescription": "Sinh tồn farm quái Roguelike phong cách dễ thương trên đại lục Bonder; bản tích hợp mở khóa One-Hit, hệ số sát thương tới 500x, bất tử, no CD, đóng băng/hút/dọn quái, thắng ngay và tăng tốc tối đa 5x.",
    "fullDescription": "Dị Giới Sinh Tồn - OEG đưa bạn vào hành trình sinh tồn giữa màn đêm vĩnh hằng trên đại lục Bonder, nơi vô số quái vật gào thét tràn tới theo từng đợt sóng dồn dập. Kết hợp phong cách Roguelike và đồ họa dễ thương, người chơi chiến đấu, farm quái và mở đường sống trước bình minh. Bản tích hợp dành cho iOS mở khóa One-Hit, hệ số sát thương tới 500x, bất tử, không hồi chiêu, phạm vi & tốc độ đạn tối đa, nam châm hút toàn bản đồ, đóng băng/hút gom/dọn sạch quái, thắng trận ngay, tăng tốc chạy và trận tối đa 5x.",
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/0f/bf/42/0fbf42f8-3be1-8ba4-787f-10a5b6c8d2c9/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/fc/22/59/fc22592c-2211-8ed0-0494-3e09e9dd519b/2796x1290.png/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/fc/22/59/fc22592c-2211-8ed0-0494-3e09e9dd519b/2796x1290.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b4/7a/6f/b47a6f78-bab4-e9d3-b635-f1f6be389a6f/2796x1290-_U6218_U6597-_U8d8a_U5357_U8bed.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/22/f1/62/22f16200-4367-170f-7333-0af5708f8cb2/2796x1290-_U6280_U80fd-_U8d8a_U5357_U8bed.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/24/4f/1d/244f1d50-d4e6-de2d-82a8-c350f91bd2ca/2796x1290-_U5c0f_U961f-_U8d8a_U5357_U8bed.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a2/ee/a6/a2eea699-1da1-ded4-262d-5d3808701446/2796x1290-_U88c5_U5907-_U8d8a_U5357_U8bed.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/97/60/a1/9760a14a-901f-eb26-ebeb-0768b8bd7672/2796x1290-_U7ade_U6280_U573a-_U8d8a_U5357.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/14/17/e6/1417e6bb-16b9-b0f0-b632-cc6f92ca8971/2796x1290-_U5bb6_U56ed-_U8d8a_U5357_U8bed.jpg/1920x1920bb.jpg"
    ],
    "isHot": false,
    "rating": 2.9,
    "version": "v1.0.1",
    "releaseDate": "Mới Cập Nhật",
    "developer": "ALO DIGITAL TECHNOLOGY JOINT STOCK COMPANY",
    "status": "Mới Cập Nhật",
    "features": [
      "Tấn Công & Phòng Thủ: Đánh 1 Hit Chết Luôn (One-Hit)",
      "Tấn Công & Phòng Thủ: Hệ Số Sát Thương (Tắt - 500x)",
      "Tấn Công & Phòng Thủ: Bất Tử",
      "Tấn Công & Phòng Thủ: Không Hồi Chiêu (Kỹ Năng & Lướt)",
      "Tấn Công & Phòng Thủ: Tăng Tối Đa Phạm Vi & Tốc Độ Đạn",
      "Tấn Công & Phòng Thủ: Nam Châm Hút Toàn Bản Đồ (Magnet)",
      "Khống Chế Quái & Kết Thúc: Đóng Băng Toàn Bộ Quái (Freeze)",
      "Khống Chế Quái & Kết Thúc: Hút Gom Quái Về Trước Mặt",
      "Khống Chế Quái & Kết Thúc: Dọn Sạch Quái Hiện Tại (Kill All)",
      "Khống Chế Quái & Kết Thúc: Thắng Trận Ngay Lập Tức (Win)",
      "Khống Chế Quái & Kết Thúc: Hệ Số Tốc Độ Chạy (Tắt - 5.0x)",
      "Khống Chế Quái & Kết Thúc: Hệ Số Tốc Độ Trận (Tắt - 5.0x)",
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
      "os": "iOS 15.0 trở lên / iPadOS 15.0+",
      "processor": "Apple A11 Bionic trở lên",
      "memory": "Tối thiểu 3 GB RAM",
      "graphics": "Apple GPU tích hợp Metal",
      "storage": "Tối thiểu 3 GB dung lượng trống"
    },
    "contactUrl": "https://apps.apple.com/vn/app/d%E1%BB%8B-gi%E1%BB%9Bi-sinh-t%E1%BB%93n-oeg/id6762583524",
    "tags": [
      "Dị Giới Sinh Tồn",
      "OEG",
      "Roguelike",
      "Sinh Tồn",
      "Farm Quái"
    ]
  },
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
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/02/19/04/0219046b-5a68-0878-7bf4-9c5c0cbf6811/AppIcon-0-0-1x_U007emarketing-0-10-0-85-220.png/1024x1024bb.jpg",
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
    "version": "v1.56.0.28511",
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
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/51/e1/ce/51e1ce11-e8fc-c6ae-7ca0-70a8470c506a/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.jpg",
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
    "version": "v1.2.4",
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
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f9/50/e3/f950e3bd-e8e4-a2e9-9a81-337858b8fb4b/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/34/96/01/34960132-9ad7-e20c-8b61-e974bb39547b/1242x2688_-_DO_HOA_CHIBI_TAN_THE__U2013_DA_TAY_U002c_DA_MAT__U200b_copy.jpg/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/34/96/01/34960132-9ad7-e20c-8b61-e974bb39547b/1242x2688_-_DO_HOA_CHIBI_TAN_THE__U2013_DA_TAY_U002c_DA_MAT__U200b_copy.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0f/8b/2d/0f8b2d8c-c324-310f-c0b8-c1be68e1ff4c/1242x2688_-_BALO_CHIEN_THUAT_-_GHEP_VU_KHI_CUC_DA__U200b_copy.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/75/79/e7/7579e75a-591b-2536-a474-498fa29425b9/1242x2688_-_TIEN_HOA_ANH_HUNG_-_MO_KHOA_SUC_MANH_MOI__U200b_copy.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f5/9f/b6/f59fb62e-edd8-9ca9-acff-85230e37b10e/1242x2688_-_RA_DON_THAN_TOC__U2013_QUYET_DINH_TRONG_TICH_TAC_copy.jpg/1920x1920bb.jpg"
    ],
    "isHot": false,
    "rating": 4.8,
    "version": "v9.0",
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
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b8/89/0d/b8890d2a-c458-8669-18eb-9b96121c92e8/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.jpg",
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
    "version": "v1.0.18",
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
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5e/7e/c5/5e7ec5f0-cc44-1d43-72a8-5f2aa8395d24/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.jpg",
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
    "version": "v1.14.0",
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
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/90/12/8d/90128db9-c3cd-bd53-fecc-8cd6ac71618e/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5e/c8/5b/5ec85be0-3bd1-a464-2928-5476ae82becf/A_U0309NH_1_VI.png/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5e/c8/5b/5ec85be0-3bd1-a464-2928-5476ae82becf/A_U0309NH_1_VI.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a1/47/56/a1475661-fd50-9a77-7ff3-799095e32d39/A_U0309NH_2_VI.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d8/e5/c5/d8e5c5bc-5b0d-0a3f-19cd-e281c70934e7/2.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/94/87/57/94875755-1911-7a05-e164-a5240e5343c7/_U538b_U7f29.png/1920x1920bb.jpg"
    ],
    "isHot": true,
    "rating": 4.9,
    "version": "v1.0.74",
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
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/3f/db/83/3fdb836a-2012-28e5-ef34-45ff04c15708/AppIcon-1x_U007emarketing-0-11-0-85-220-0.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/63/fa/bf/63fabfdf-cdaa-1d6a-d9c5-df41c151e21b/1.jpg/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/63/fa/bf/63fabfdf-cdaa-1d6a-d9c5-df41c151e21b/1.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/81/ca/83/81ca83ab-27ad-5964-d4c3-f793086ea48b/2.png/1920x1920bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b5/1c/4f/b51c4f67-c03c-e23f-d3a6-8c0467a87c4a/3.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/23/16/f9/2316f9ac-c387-5d76-98bd-3859f16847d3/4.png/1920x1920bb.png"
    ],
    "isHot": true,
    "rating": 4.9,
    "version": "v1.64.1.14",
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
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/42/93/bf/4293bfd2-660c-a6e3-4439-6e0ccd927179/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/20/16/c8/2016c8a0-c7a1-873c-c0e0-42afe55f79df/3.png/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/20/16/c8/2016c8a0-c7a1-873c-c0e0-42afe55f79df/3.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/8c/a9/0b/8ca90bc0-a4d5-ca42-73aa-ede439ebb611/4.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/4c/3d/e7/4c3de7ad-e945-4037-b1e7-0d03a84c1389/5.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/bf/19/3c/bf193c7b-b932-d3db-14ce-16b564f30b6b/1.png/1920x1920bb.jpg"
    ],
    "isHot": true,
    "rating": 4.8,
    "version": "v1.491.001",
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
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/e0/7b/15/e07b15a9-756e-2afe-35b8-bbb302caa9d2/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/38/1c/30/381c30bf-963c-8e7d-336e-85f415099d95/1.jpg/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/38/1c/30/381c30bf-963c-8e7d-336e-85f415099d95/1.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d8/4e/bd/d84ebde0-51df-c7ef-5297-4e8ef6a68cc3/3.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/26/25/e9/2625e9e4-5c0e-f148-fcee-6d042295da52/4.jpg/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/77/9a/58/779a5844-4cef-4f88-5f41-76075cc94e4d/6.jpg/1920x1920bb.jpg"
    ],
    "isHot": true,
    "rating": 4.9,
    "version": "v3.9.0",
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
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/3e/5a/4b/3e5a4b6b-4739-6f7a-9800-0e570bdc62f8/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/04/85/26/048526cb-13d4-6ba1-b241-0cdb1c08eeed/cd_1000_en_1242x2208_ios5.5_hms_260819-1.png/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/04/85/26/048526cb-13d4-6ba1-b241-0cdb1c08eeed/cd_1000_en_1242x2208_ios5.5_hms_260819-1.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/1a/61/93/1a61937e-af85-5bda-902a-3ed5b1f03304/cd_1000_en_1290x2796_ios6.9_hms_260819-2.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f4/9a/c8/f49ac87c-5d9a-d0da-020a-301d4070f96b/cd_1000_en_1290x2796_ios6.9_hms_260819-3.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/12/9b/19/129b19a6-2a6d-ec8e-133c-946131ae1f28/cd_1000_en_1290x2796_ios6.9_hms_260819-4.png/1920x1920bb.jpg"
    ],
    "isHot": true,
    "rating": 4.8,
    "version": "v2.25.1",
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
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/cd/f4/9a/cdf49a37-e86a-ed39-3ecd-7fec2ae0bc0d/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/8d/31/8a/8d318ad9-c5f1-e9c5-10b5-3847a4bb27a0/1b89af93-9702-4868-a721-e114fbc3d349_1._Game_Am_Nhac.png/1920x1920bb.png",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/8d/31/8a/8d318ad9-c5f1-e9c5-10b5-3847a4bb27a0/1b89af93-9702-4868-a721-e114fbc3d349_1._Game_Am_Nhac.png/1920x1920bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/82/a3/8c/82a38cb3-1074-7b56-b41b-8ef80f53590c/96741a5f-c1d7-463f-b5ed-28ee3bef8a07_2._Mode_nhay.png/1920x1920bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/69/5b/ad/695bad2e-826d-a4f2-ed9a-aac391fe10c5/6c5bce6f-0b9e-4b8f-aff4-1e3bb1b88345_3._Ket_hon.png/1920x1920bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/e0/e4/5c/e0e45cb1-4726-ff20-f40d-653c8796026b/cc05cfad-9c3c-4dbd-a69b-eb221ad14a65_4._Baby.png/1920x1920bb.png"
    ],
    "videoUrl": "/videos/au-2-audition-mobile.mp4",
    "videoPoster": "/videos/au-2-audition-mobile-poster.jpg",
    "isHot": true,
    "rating": 4.9,
    "version": "v23.5",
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
    "coverImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a5/cb/90/a5cb90b5-0ec1-979c-2887-46014f0a341d/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.jpg",
    "bannerImage": "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d6/b8/5b/d6b85b80-0577-5c19-9701-eb4885e70bf4/iphone_2688x1242_en_01.png/1920x1920bb.jpg",
    "gallery": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d6/b8/5b/d6b85b80-0577-5c19-9701-eb4885e70bf4/iphone_2688x1242_en_01.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/84/6c/f5/846cf585-93cc-2686-c774-adb7f044efd8/1_IPHONE_65.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2a/84/62/2a846232-f000-dad9-0ef2-8e3506913c5b/2_IPHONE_65.png/1920x1920bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/af/ae/2a/afae2af0-8021-d8e7-6fb3-77c842cf9d9d/3_IPHONE_65.png/1920x1920bb.jpg"
    ],
    "isHot": false,
    "rating": 4.8,
    "version": "v3.4.3",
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
    contactLabel: g.contactLabel,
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
    ...(g.videoUrl ? { videoUrl: g.videoUrl } : {}),
    ...(g.videoPoster ? { videoPoster: g.videoPoster } : {}),
    isHot: g.isHot,
    rating: g.rating,
    version: g.version,
    developer: g.developer,
    status: g.status,
    features: g.features,
    contactUrl: g.contactUrl,
    contactLabel: g.contactLabel,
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
      score += candidate.rating ?? 0;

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
