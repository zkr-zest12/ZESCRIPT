export interface FaqEntry {
  q: string;
  a: string;
}

export interface TranslationStrings {
  navCharts: string;
  navMarketplace: string;
  navCreate: string;
  navRobux: string;
  heroTitle: string;
  send: string;
  bonusSection: string;
  robuxPackages: string;
  robuxPackagesSubtitle: string;
  faqTitle: string;
  faqItems: FaqEntry[];
  bonusItemRPG: string;
  settingsTitle: string;
  settingsUsername: string;
  settingsBalance: string;
  settingsAppearance: string;
  settingsLangCurrency: string;
  settingsDark: string;
  settingsLight: string;
  settingsSave: string;
  settingsLookingUp: string;
  settingsCurrently: string;
  sendRobux: string;
  searchByUsername: string;
  myFriends: string;
  noFriendsYet: string;
  noUsersFound: string;
  done: string;
  next: string;
  robuxSent: string;
  youSent: string;
  to: string;
  sendingRobux: string;
  newConnection: string;
  mutualConnections: string;
  joinedIn: string;
  tapToEnter: string;
  robuxInstant: string;
  ageCheckNote: string;
  edit: string;
}

export const TRANSLATIONS: Record<string, TranslationStrings> = {
  "fil": {
    "navCharts": "Mga Tsart",
    "navMarketplace": "Palengke",
    "navCreate": "Lumikha",
    "navRobux": "Robux",
    "heroTitle": "Mag-enjoy ng hanggang 25%\npang Robux",
    "send": "Ipadala",
    "bonusSection": "Bonus item na pinili para sa iyo",
    "robuxPackages": "Mga pakete ng Robux",
    "robuxPackagesSubtitle": "Sa pagbili ng Robux, sumasang-ayon ka sa aming Mga Tuntunin ng Paggamit.",
    "faqTitle": "FAQ",
    "faqItems": [
      {
        "q": "Ano ang Robux?",
        "a": "Ang Robux ang virtual na pera ng Roblox. Magagamit mo ito para bumili ng mga item sa laro, accessories ng avatar, at marami pa."
      },
      {
        "q": "Nasaan ang aking Robux?",
        "a": "Makikita ang iyong balanse ng Robux sa kanang itaas ng pahina at sa iyong profile. Kung kamakailan kang bumili, maaaring tumagal ng ilang minuto bago lumabas."
      },
      {
        "q": "Mag-e-expire ba ang Robux?",
        "a": "Hindi, hindi mag-e-expire ang Robux. Kapag nabili na, mananatili ito sa iyong account hanggang gastusin mo."
      },
      {
        "q": "Paano i-redeem ang gift card?",
        "a": "Pumunta sa roblox.com/redeem, ilagay ang PIN mula sa iyong gift card, at maidaragdag ang balanse sa iyong account."
      }
    ],
    "bonusItemRPG": "RPG Bundle!",
    "settingsTitle": "Mga Setting",
    "settingsUsername": "Username",
    "settingsBalance": "Balanse ng Robux",
    "settingsAppearance": "Hitsura",
    "settingsLangCurrency": "Wika at Pera",
    "settingsDark": "Madilim",
    "settingsLight": "Maliwanag",
    "settingsSave": "I-save",
    "settingsLookingUp": "Hinahanap…",
    "settingsCurrently": "Kasalukuyan",
    "sendRobux": "Magpadala ng Robux",
    "searchByUsername": "Maghanap ayon sa username",
    "myFriends": "Aking mga kaibigan",
    "noFriendsYet": "Wala pang mga kaibigan",
    "noUsersFound": "Walang nahanap na mga user",
    "done": "Tapos",
    "next": "Susunod",
    "robuxSent": "Naipadala ang Robux!",
    "youSent": "Nagpadala ka ng",
    "to": "kay",
    "sendingRobux": "Nagpapadala ng Robux...",
    "newConnection": "Bagong Koneksyon",
    "mutualConnections": "mutual na Koneksyon",
    "joinedIn": "Sumali noong",
    "tapToEnter": "I-tap ang numero para maglagay ng custom na halaga",
    "robuxInstant": "Ang Robux ay ipinapadala nang sabay-sabay nang walang bayad",
    "ageCheckNote": "Kailangan mo ng age check o pahintulot ng magulang para magpadala ng Robux. Kapag nagpadala ka na, hindi mo na maaaring i-cancel.",
    "edit": "I-edit"
  },
  "en-US": {
    "navCharts": "Charts",
    "navMarketplace": "Marketplace",
    "navCreate": "Create",
    "navRobux": "Robux",
    "heroTitle": "Enjoy up to 25%\nmore Robux",
    "send": "Send",
    "bonusSection": "Bonus item we picked for you",
    "robuxPackages": "Robux packages",
    "robuxPackagesSubtitle": "By purchasing Robux, you agree to our Terms of Use, including the arbitration clause and revocation policy.",
    "faqTitle": "FAQ",
    "faqItems": [
      {
        "q": "What are Robux?",
        "a": "Robux is the virtual currency of Roblox. You can use it to buy in-game items, avatar accessories, and more."
      },
      {
        "q": "Where are my Robux?",
        "a": "Your Robux balance is shown in the top-right corner of the page and on your profile. If you recently purchased, it may take a few minutes to appear."
      },
      {
        "q": "Do Robux expire?",
        "a": "No, Robux do not expire. Once purchased, they remain in your account until you spend them."
      },
      {
        "q": "How to redeem your gift card?",
        "a": "Go to roblox.com/redeem, enter the PIN from your gift card, and the balance will be added to your account."
      }
    ],
    "bonusItemRPG": "RPG Bundle!",
    "settingsTitle": "Settings",
    "settingsUsername": "Username",
    "settingsBalance": "Robux Balance",
    "settingsAppearance": "Appearance",
    "settingsLangCurrency": "Language & Currency",
    "settingsDark": "Dark",
    "settingsLight": "Light",
    "settingsSave": "Save",
    "settingsLookingUp": "Looking up…",
    "settingsCurrently": "Currently",
    "sendRobux": "Send Robux",
    "searchByUsername": "Search by username",
    "myFriends": "My friends",
    "noFriendsYet": "No friends yet",
    "noUsersFound": "No users found",
    "done": "OK",
    "next": "Next",
    "robuxSent": "Robux Sent!",
    "youSent": "You sent",
    "to": "to",
    "sendingRobux": "Sending Robux...",
    "newConnection": "New Connection",
    "mutualConnections": "mutual Connections",
    "joinedIn": "Joined in",
    "tapToEnter": "Tap the number to enter a custom amount",
    "robuxInstant": "Robux are sent instantly with no fees",
    "ageCheckNote": "You need an age check or parental consent to send Robux. Once you send, you cannot cancel.",
    "edit": "Edit"
  },
  "id": {
    "navCharts": "Grafik",
    "navMarketplace": "Pasar",
    "navCreate": "Buat",
    "navRobux": "Robux",
    "heroTitle": "Nikmati hingga 25%\nlebih banyak Robux",
    "send": "Kirim",
    "bonusSection": "Item bonus yang kami pilih untukmu",
    "robuxPackages": "Paket Robux",
    "robuxPackagesSubtitle": "Dengan membeli Robux, kamu menyetujui Ketentuan Penggunaan kami.",
    "faqTitle": "FAQ",
    "faqItems": [
      {
        "q": "Apa itu Robux?",
        "a": "Robux adalah mata uang virtual Roblox. Kamu bisa menggunakannya untuk membeli item dalam game, aksesori avatar, dan lainnya."
      },
      {
        "q": "Di mana Robux saya?",
        "a": "Saldo Robux kamu ditampilkan di sudut kanan atas halaman dan di profilmu. Jika baru dibeli, mungkin perlu beberapa menit untuk muncul."
      },
      {
        "q": "Apakah Robux kadaluarsa?",
        "a": "Tidak, Robux tidak kadaluarsa. Setelah dibeli, akan tetap ada di akunmu sampai digunakan."
      },
      {
        "q": "Cara menukarkan kartu hadiah?",
        "a": "Buka roblox.com/redeem, masukkan PIN dari kartu hadiahmu, dan saldo akan ditambahkan ke akunmu."
      }
    ],
    "bonusItemRPG": "Paket RPG!",
    "settingsTitle": "Pengaturan",
    "settingsUsername": "Nama Pengguna",
    "settingsBalance": "Saldo Robux",
    "settingsAppearance": "Tampilan",
    "settingsLangCurrency": "Bahasa & Mata Uang",
    "settingsDark": "Gelap",
    "settingsLight": "Terang",
    "settingsSave": "Simpan",
    "settingsLookingUp": "Mencari…",
    "settingsCurrently": "Saat ini",
    "sendRobux": "Kirim Robux",
    "searchByUsername": "Cari berdasarkan username",
    "myFriends": "Teman saya",
    "noFriendsYet": "Belum ada teman",
    "noUsersFound": "Pengguna tidak ditemukan",
    "done": "Selesai",
    "next": "Lanjut",
    "robuxSent": "Robux Terkirim!",
    "youSent": "Kamu mengirim",
    "to": "ke",
    "sendingRobux": "Mengirim Robux...",
    "newConnection": "Koneksi Baru",
    "mutualConnections": "Koneksi bersama",
    "joinedIn": "Bergabung pada",
    "tapToEnter": "Ketuk angka untuk memasukkan jumlah kustom",
    "robuxInstant": "Robux dikirim secara instan tanpa biaya",
    "ageCheckNote": "Kamu perlu verifikasi usia atau persetujuan orang tua untuk mengirim Robux. Setelah dikirim, tidak dapat dibatalkan.",
    "edit": "Edit"
  },
  "ms": {
    "navCharts": "Carta",
    "navMarketplace": "Pasaran",
    "navCreate": "Cipta",
    "navRobux": "Robux",
    "heroTitle": "Nikmati sehingga 25%\nlebih banyak Robux",
    "send": "Hantar",
    "bonusSection": "Item bonus yang kami pilih untuk anda",
    "robuxPackages": "Pakej Robux",
    "robuxPackagesSubtitle": "Dengan membeli Robux, anda bersetuju dengan Terma Penggunaan kami.",
    "faqTitle": "Soalan Lazim",
    "faqItems": [
      {
        "q": "Apakah Robux?",
        "a": "Robux ialah mata wang maya Roblox. Anda boleh menggunakannya untuk membeli item dalam permainan, aksesori avatar, dan banyak lagi."
      },
      {
        "q": "Di mana Robux saya?",
        "a": "Baki Robux anda ditunjukkan di sudut kanan atas halaman dan profil anda. Jika baru dibeli, mungkin perlu beberapa minit untuk muncul."
      },
      {
        "q": "Adakah Robux luput?",
        "a": "Tidak, Robux tidak luput. Setelah dibeli, ia kekal dalam akaun anda sehingga anda membelanjakannya."
      },
      {
        "q": "Cara menebus kad hadiah?",
        "a": "Pergi ke roblox.com/redeem, masukkan PIN dari kad hadiah anda, dan baki akan ditambah ke akaun anda."
      }
    ],
    "bonusItemRPG": "Pakej RPG!",
    "settingsTitle": "Tetapan",
    "settingsUsername": "Nama Pengguna",
    "settingsBalance": "Baki Robux",
    "settingsAppearance": "Penampilan",
    "settingsLangCurrency": "Bahasa & Mata Wang",
    "settingsDark": "Gelap",
    "settingsLight": "Cerah",
    "settingsSave": "Simpan",
    "settingsLookingUp": "Mencari…",
    "settingsCurrently": "Kini",
    "sendRobux": "Hantar Robux",
    "searchByUsername": "Cari mengikut nama pengguna",
    "myFriends": "Rakan saya",
    "noFriendsYet": "Tiada rakan lagi",
    "noUsersFound": "Tiada pengguna dijumpai",
    "done": "Selesai",
    "next": "Seterusnya",
    "robuxSent": "Robux Dihantar!",
    "youSent": "Anda menghantar",
    "to": "kepada",
    "sendingRobux": "Menghantar Robux...",
    "newConnection": "Sambungan Baharu",
    "mutualConnections": "Sambungan bersama",
    "joinedIn": "Bergabung pada",
    "tapToEnter": "Ketik nombor untuk memasukkan jumlah tersuai",
    "robuxInstant": "Robux dihantar serta-merta tanpa yuran",
    "ageCheckNote": "Anda memerlukan semakan umur atau kebenaran ibu bapa untuk menghantar Robux. Setelah dihantar, anda tidak boleh membatalkan.",
    "edit": "Edit"
  },
  "th": {
    "navCharts": "แผนภูมิ",
    "navMarketplace": "ตลาด",
    "navCreate": "สร้าง",
    "navRobux": "โรบักซ์",
    "heroTitle": "เพลิดเพลินกับโรบักซ์\nเพิ่มขึ้นถึง 25%",
    "send": "ส่ง",
    "bonusSection": "ไอเทมโบนัสที่เราเลือกให้คุณ",
    "robuxPackages": "แพ็กเกจโรบักซ์",
    "robuxPackagesSubtitle": "การซื้อโรบักซ์ถือว่าคุณยอมรับข้อกำหนดการใช้งานของเรา",
    "faqTitle": "คำถามที่พบบ่อย",
    "faqItems": [
      {
        "q": "โรบักซ์คืออะไร?",
        "a": "โรบักซ์คือสกุลเงินเสมือนของ Roblox ใช้ซื้อไอเทมในเกม อุปกรณ์เสริมอวาตาร์ และอื่นๆ"
      },
      {
        "q": "โรบักซ์ของฉันอยู่ที่ไหน?",
        "a": "ยอดคงเหลือโรบักซ์จะแสดงที่มุมขวาบนของหน้าและในโปรไฟล์ หากเพิ่งซื้อ อาจใช้เวลาสักครู่"
      },
      {
        "q": "โรบักซ์หมดอายุไหม?",
        "a": "ไม่ โรบักซ์ไม่มีวันหมดอายุ เมื่อซื้อแล้วจะอยู่ในบัญชีจนกว่าคุณจะใช้"
      },
      {
        "q": "วิธีแลกบัตรของขวัญ?",
        "a": "ไปที่ roblox.com/redeem กรอก PIN จากบัตรของขวัญ แล้วยอดคงเหลือจะถูกเพิ่มในบัญชี"
      }
    ],
    "bonusItemRPG": "ชุด RPG!",
    "settingsTitle": "การตั้งค่า",
    "settingsUsername": "ชื่อผู้ใช้",
    "settingsBalance": "ยอดโรบักซ์",
    "settingsAppearance": "รูปลักษณ์",
    "settingsLangCurrency": "ภาษา & สกุลเงิน",
    "settingsDark": "มืด",
    "settingsLight": "สว่าง",
    "settingsSave": "บันทึก",
    "settingsLookingUp": "กำลังค้นหา…",
    "settingsCurrently": "ปัจจุบัน",
    "sendRobux": "ส่งโรบักซ์",
    "searchByUsername": "ค้นหาด้วยชื่อผู้ใช้",
    "myFriends": "เพื่อนของฉัน",
    "noFriendsYet": "ยังไม่มีเพื่อน",
    "noUsersFound": "ไม่พบผู้ใช้",
    "done": "เสร็จสิ้น",
    "next": "ถัดไป",
    "robuxSent": "ส่งโรบักซ์แล้ว!",
    "youSent": "คุณส่ง",
    "to": "ถึง",
    "sendingRobux": "กำลังส่งโรบักซ์...",
    "newConnection": "การเชื่อมต่อใหม่",
    "mutualConnections": "การเชื่อมต่อร่วมกัน",
    "joinedIn": "เข้าร่วมใน",
    "tapToEnter": "แตะตัวเลขเพื่อกรอกจำนวนที่กำหนดเอง",
    "robuxInstant": "ส่งโรบักซ์ทันทีโดยไม่มีค่าธรรมเนียม",
    "ageCheckNote": "คุณต้องผ่านการตรวจสอบอายุหรือได้รับความยินยอมจากผู้ปกครองเพื่อส่งโรบักซ์ เมื่อส่งแล้วจะไม่สามารถยกเลิกได้",
    "edit": "แก้ไข"
  },
  "vi": {
    "navCharts": "Biểu đồ",
    "navMarketplace": "Chợ",
    "navCreate": "Tạo",
    "navRobux": "Robux",
    "heroTitle": "Thưởng thức thêm tới 25%\nRobux",
    "send": "Gửi",
    "bonusSection": "Vật phẩm thưởng chúng tôi chọn cho bạn",
    "robuxPackages": "Gói Robux",
    "robuxPackagesSubtitle": "Khi mua Robux, bạn đồng ý với Điều khoản Sử dụng của chúng tôi.",
    "faqTitle": "Câu hỏi thường gặp",
    "faqItems": [
      {
        "q": "Robux là gì?",
        "a": "Robux là tiền tệ ảo của Roblox. Bạn có thể dùng để mua vật phẩm trong game, phụ kiện nhân vật và nhiều hơn nữa."
      },
      {
        "q": "Robux của tôi ở đâu?",
        "a": "Số dư Robux được hiển thị ở góc trên bên phải trang và trên hồ sơ của bạn. Nếu mới mua, có thể mất vài phút để hiển thị."
      },
      {
        "q": "Robux có hết hạn không?",
        "a": "Không, Robux không hết hạn. Sau khi mua, chúng sẽ ở trong tài khoản cho đến khi bạn dùng."
      },
      {
        "q": "Cách đổi thẻ quà tặng?",
        "a": "Truy cập roblox.com/redeem, nhập mã PIN từ thẻ quà tặng, số dư sẽ được thêm vào tài khoản."
      }
    ],
    "bonusItemRPG": "Gói RPG!",
    "settingsTitle": "Cài đặt",
    "settingsUsername": "Tên người dùng",
    "settingsBalance": "Số dư Robux",
    "settingsAppearance": "Giao diện",
    "settingsLangCurrency": "Ngôn ngữ & Tiền tệ",
    "settingsDark": "Tối",
    "settingsLight": "Sáng",
    "settingsSave": "Lưu",
    "settingsLookingUp": "Đang tìm…",
    "settingsCurrently": "Hiện tại",
    "sendRobux": "Gửi Robux",
    "searchByUsername": "Tìm theo tên người dùng",
    "myFriends": "Bạn bè của tôi",
    "noFriendsYet": "Chưa có bạn bè",
    "noUsersFound": "Không tìm thấy người dùng",
    "done": "Xong",
    "next": "Tiếp theo",
    "robuxSent": "Đã gửi Robux!",
    "youSent": "Bạn đã gửi",
    "to": "tới",
    "sendingRobux": "Đang gửi Robux...",
    "newConnection": "Kết nối mới",
    "mutualConnections": "kết nối chung",
    "joinedIn": "Tham gia năm",
    "tapToEnter": "Nhấn vào số để nhập số lượng tùy chỉnh",
    "robuxInstant": "Robux được gửi ngay lập tức không mất phí",
    "ageCheckNote": "Bạn cần xác minh tuổi hoặc sự đồng ý của phụ huynh để gửi Robux. Sau khi gửi, bạn không thể hủy.",
    "edit": "Sửa"
  },
  "ja": {
    "navCharts": "チャート",
    "navMarketplace": "マーケット",
    "navCreate": "作成",
    "navRobux": "ロバックス",
    "heroTitle": "最大25%多くの\nロバックスを楽しもう",
    "send": "送る",
    "bonusSection": "あなたのために選んだボーナスアイテム",
    "robuxPackages": "ロバックスパッケージ",
    "robuxPackagesSubtitle": "ロバックスを購入することで、利用規約に同意したことになります。",
    "faqTitle": "よくある質問",
    "faqItems": [
      {
        "q": "ロバックスとは何ですか？",
        "a": "ロバックスはRobloxの仮想通貨です。ゲーム内アイテム、アバターアクセサリーなどの購入に使用できます。"
      },
      {
        "q": "ロバックスはどこにありますか？",
        "a": "ロバックスの残高はページの右上とプロフィールに表示されます。最近購入した場合、表示まで数分かかる場合があります。"
      },
      {
        "q": "ロバックスは期限切れになりますか？",
        "a": "いいえ、ロバックスは期限切れになりません。購入後、使用するまでアカウントに残ります。"
      },
      {
        "q": "ギフトカードの引き換え方法は？",
        "a": "roblox.com/redeemにアクセスし、ギフトカードのPINを入力すると、残高がアカウントに追加されます。"
      }
    ],
    "bonusItemRPG": "RPGバンドル！",
    "settingsTitle": "設定",
    "settingsUsername": "ユーザー名",
    "settingsBalance": "ロバックス残高",
    "settingsAppearance": "外観",
    "settingsLangCurrency": "言語と通貨",
    "settingsDark": "ダーク",
    "settingsLight": "ライト",
    "settingsSave": "保存",
    "settingsLookingUp": "検索中…",
    "settingsCurrently": "現在",
    "sendRobux": "ロバックスを送る",
    "searchByUsername": "ユーザー名で検索",
    "myFriends": "フレンド一覧",
    "noFriendsYet": "フレンドがまだいません",
    "noUsersFound": "ユーザーが見つかりません",
    "done": "完了",
    "next": "次へ",
    "robuxSent": "ロバックス送信完了！",
    "youSent": "送信しました",
    "to": "@",
    "sendingRobux": "ロバックスを送信中...",
    "newConnection": "新しいコネクション",
    "mutualConnections": "共通のコネクション",
    "joinedIn": "参加年",
    "tapToEnter": "数字をタップしてカスタム金額を入力",
    "robuxInstant": "ロバックスは手数料なしで即座に送信されます",
    "ageCheckNote": "ロバックスを送るには年齢確認または保護者の同意が必要です。送信後はキャンセルできません。",
    "edit": "編集"
  },
  "ko": {
    "navCharts": "차트",
    "navMarketplace": "마켓플레이스",
    "navCreate": "만들기",
    "navRobux": "로벅스",
    "heroTitle": "최대 25% 더 많은\n로벅스를 즐기세요",
    "send": "보내기",
    "bonusSection": "당신을 위해 선택한 보너스 아이템",
    "robuxPackages": "로벅스 패키지",
    "robuxPackagesSubtitle": "로벅스를 구매하면 이용 약관에 동의하게 됩니다.",
    "faqTitle": "자주 묻는 질문",
    "faqItems": [
      {
        "q": "로벅스란 무엇인가요?",
        "a": "로벅스는 Roblox의 가상 화폐입니다. 게임 아이템, 아바타 악세사리 등을 구매하는 데 사용할 수 있습니다."
      },
      {
        "q": "로벅스는 어디에 있나요?",
        "a": "로벅스 잔액은 페이지 우측 상단과 프로필에서 확인할 수 있습니다. 최근 구매한 경우 표시까지 몇 분이 걸릴 수 있습니다."
      },
      {
        "q": "로벅스는 만료되나요?",
        "a": "아니요, 로벅스는 만료되지 않습니다. 구매 후 사용할 때까지 계정에 남아 있습니다."
      },
      {
        "q": "기프트 카드 사용 방법은?",
        "a": "roblox.com/redeem으로 이동하여 기프트 카드의 PIN을 입력하면 잔액이 계정에 추가됩니다."
      }
    ],
    "bonusItemRPG": "RPG 번들!",
    "settingsTitle": "설정",
    "settingsUsername": "사용자 이름",
    "settingsBalance": "로벅스 잔액",
    "settingsAppearance": "외관",
    "settingsLangCurrency": "언어 및 통화",
    "settingsDark": "어둡게",
    "settingsLight": "밝게",
    "settingsSave": "저장",
    "settingsLookingUp": "검색 중…",
    "settingsCurrently": "현재",
    "sendRobux": "로벅스 보내기",
    "searchByUsername": "사용자 이름으로 검색",
    "myFriends": "내 친구",
    "noFriendsYet": "아직 친구가 없습니다",
    "noUsersFound": "사용자를 찾을 수 없습니다",
    "done": "완료",
    "next": "다음",
    "robuxSent": "로벅스 전송 완료!",
    "youSent": "전송했습니다",
    "to": "@",
    "sendingRobux": "로벅스 전송 중...",
    "newConnection": "새 연결",
    "mutualConnections": "공통 연결",
    "joinedIn": "가입 연도",
    "tapToEnter": "숫자를 탭하여 맞춤 금액 입력",
    "robuxInstant": "로벅스는 수수료 없이 즉시 전송됩니다",
    "ageCheckNote": "로벅스를 보내려면 연령 확인 또는 부모 동의가 필요합니다. 전송 후에는 취소할 수 없습니다.",
    "edit": "수정"
  },
  "zh": {
    "navCharts": "图表",
    "navMarketplace": "市场",
    "navCreate": "创建",
    "navRobux": "Robux",
    "heroTitle": "享受最多25%\n更多Robux",
    "send": "发送",
    "bonusSection": "我们为您挑选的奖励物品",
    "robuxPackages": "Robux套餐",
    "robuxPackagesSubtitle": "购买Robux即表示您同意我们的使用条款。",
    "faqTitle": "常见问题",
    "faqItems": [
      {
        "q": "什么是Robux？",
        "a": "Robux是Roblox的虚拟货币。您可以用它购买游戏内物品、虚拟形象配件等。"
      },
      {
        "q": "我的Robux在哪里？",
        "a": "Robux余额显示在页面右上角和您的个人资料中。如果最近购买，可能需要几分钟才能显示。"
      },
      {
        "q": "Robux会过期吗？",
        "a": "不会，Robux不会过期。购买后将一直保留在您的账户中，直到您使用为止。"
      },
      {
        "q": "如何兑换礼品卡？",
        "a": "前往roblox.com/redeem，输入礼品卡上的PIN码，余额将添加到您的账户。"
      }
    ],
    "bonusItemRPG": "RPG套装！",
    "settingsTitle": "设置",
    "settingsUsername": "用户名",
    "settingsBalance": "Robux余额",
    "settingsAppearance": "外观",
    "settingsLangCurrency": "语言与货币",
    "settingsDark": "深色",
    "settingsLight": "浅色",
    "settingsSave": "保存",
    "settingsLookingUp": "查询中…",
    "settingsCurrently": "当前",
    "sendRobux": "发送Robux",
    "searchByUsername": "按用户名搜索",
    "myFriends": "我的好友",
    "noFriendsYet": "暂无好友",
    "noUsersFound": "未找到用户",
    "done": "完成",
    "next": "下一步",
    "robuxSent": "Robux已发送！",
    "youSent": "您发送了",
    "to": "给",
    "sendingRobux": "正在发送Robux...",
    "newConnection": "新连接",
    "mutualConnections": "共同连接",
    "joinedIn": "加入于",
    "tapToEnter": "点击数字输入自定义金额",
    "robuxInstant": "Robux即时发送，无手续费",
    "ageCheckNote": "发送Robux需要年龄验证或家长同意。发送后无法取消。",
    "edit": "编辑"
  },
  "pt-BR": {
    "navCharts": "Gráficos",
    "navMarketplace": "Mercado",
    "navCreate": "Criar",
    "navRobux": "Robux",
    "heroTitle": "Aproveite até 25%\nmais Robux",
    "send": "Enviar",
    "bonusSection": "Item bônus que escolhemos para você",
    "robuxPackages": "Pacotes de Robux",
    "robuxPackagesSubtitle": "Ao comprar Robux, você concorda com nossos Termos de Uso.",
    "faqTitle": "Perguntas Frequentes",
    "faqItems": [
      {
        "q": "O que são Robux?",
        "a": "Robux é a moeda virtual do Roblox. Você pode usá-la para comprar itens do jogo, acessórios de avatar e muito mais."
      },
      {
        "q": "Onde estão meus Robux?",
        "a": "Seu saldo de Robux é exibido no canto superior direito da página e no seu perfil. Se comprou recentemente, pode demorar alguns minutos."
      },
      {
        "q": "Os Robux expiram?",
        "a": "Não, os Robux não expiram. Após a compra, ficam na sua conta até você gastá-los."
      },
      {
        "q": "Como resgatar um cartão presente?",
        "a": "Acesse roblox.com/redeem, insira o PIN do cartão presente e o saldo será adicionado à sua conta."
      }
    ],
    "bonusItemRPG": "Pacote RPG!",
    "settingsTitle": "Configurações",
    "settingsUsername": "Nome de usuário",
    "settingsBalance": "Saldo de Robux",
    "settingsAppearance": "Aparência",
    "settingsLangCurrency": "Idioma e Moeda",
    "settingsDark": "Escuro",
    "settingsLight": "Claro",
    "settingsSave": "Salvar",
    "settingsLookingUp": "Buscando…",
    "settingsCurrently": "Atualmente",
    "sendRobux": "Enviar Robux",
    "searchByUsername": "Pesquisar por nome de usuário",
    "myFriends": "Meus amigos",
    "noFriendsYet": "Nenhum amigo ainda",
    "noUsersFound": "Nenhum usuário encontrado",
    "done": "Concluído",
    "next": "Próximo",
    "robuxSent": "Robux Enviado!",
    "youSent": "Você enviou",
    "to": "para",
    "sendingRobux": "Enviando Robux...",
    "newConnection": "Nova Conexão",
    "mutualConnections": "Conexões em comum",
    "joinedIn": "Entrou em",
    "tapToEnter": "Toque no número para inserir um valor personalizado",
    "robuxInstant": "Robux são enviados instantaneamente sem taxas",
    "ageCheckNote": "Você precisa de verificação de idade ou consentimento dos pais para enviar Robux. Após enviar, não é possível cancelar.",
    "edit": "Editar"
  },
  "de": {
    "navCharts": "Charts",
    "navMarketplace": "Marktplatz",
    "navCreate": "Erstellen",
    "navRobux": "Robux",
    "heroTitle": "Genieße bis zu 25%\nmehr Robux",
    "send": "Senden",
    "bonusSection": "Bonus-Item, das wir für dich ausgewählt haben",
    "robuxPackages": "Robux-Pakete",
    "robuxPackagesSubtitle": "Mit dem Kauf von Robux stimmst du unseren Nutzungsbedingungen zu.",
    "faqTitle": "Häufige Fragen",
    "faqItems": [
      {
        "q": "Was sind Robux?",
        "a": "Robux ist die virtuelle Währung von Roblox. Du kannst sie zum Kauf von Spielgegenständen, Avatar-Zubehör und mehr verwenden."
      },
      {
        "q": "Wo sind meine Robux?",
        "a": "Dein Robux-Guthaben wird oben rechts auf der Seite und in deinem Profil angezeigt. Nach einem Kauf kann es einige Minuten dauern."
      },
      {
        "q": "Verfallen Robux?",
        "a": "Nein, Robux verfallen nicht. Nach dem Kauf bleiben sie in deinem Konto, bis du sie ausgibst."
      },
      {
        "q": "Wie löse ich eine Geschenkkarte ein?",
        "a": "Gehe zu roblox.com/redeem, gib die PIN deiner Geschenkkarte ein, und das Guthaben wird deinem Konto gutgeschrieben."
      }
    ],
    "bonusItemRPG": "RPG-Paket!",
    "settingsTitle": "Einstellungen",
    "settingsUsername": "Benutzername",
    "settingsBalance": "Robux-Guthaben",
    "settingsAppearance": "Erscheinungsbild",
    "settingsLangCurrency": "Sprache & Währung",
    "settingsDark": "Dunkel",
    "settingsLight": "Hell",
    "settingsSave": "Speichern",
    "settingsLookingUp": "Suche…",
    "settingsCurrently": "Aktuell",
    "sendRobux": "Robux senden",
    "searchByUsername": "Nach Benutzername suchen",
    "myFriends": "Meine Freunde",
    "noFriendsYet": "Noch keine Freunde",
    "noUsersFound": "Keine Benutzer gefunden",
    "done": "Fertig",
    "next": "Weiter",
    "robuxSent": "Robux gesendet!",
    "youSent": "Du hast gesendet",
    "to": "an",
    "sendingRobux": "Robux werden gesendet...",
    "newConnection": "Neue Verbindung",
    "mutualConnections": "gemeinsame Verbindungen",
    "joinedIn": "Beigetreten",
    "tapToEnter": "Tippe auf die Zahl, um einen benutzerdefinierten Betrag einzugeben",
    "robuxInstant": "Robux werden sofort und gebührenfrei gesendet",
    "ageCheckNote": "Du benötigst eine Altersüberprüfung oder elterliche Zustimmung, um Robux zu senden. Nach dem Senden kann nicht storniert werden.",
    "edit": "Bearbeiten"
  },
  "ar": {
    "navCharts": "الرسوم البيانية",
    "navMarketplace": "السوق",
    "navCreate": "إنشاء",
    "navRobux": "روباكس",
    "heroTitle": "استمتع بما يصل إلى 25%\nروباكس أكثر",
    "send": "إرسال",
    "bonusSection": "العنصر المكافئ الذي اخترناه لك",
    "robuxPackages": "حزم روباكس",
    "robuxPackagesSubtitle": "بشراء روباكس، توافق على شروط الاستخدام.",
    "faqTitle": "الأسئلة الشائعة",
    "faqItems": [
      {
        "q": "ما هو روباكس؟",
        "a": "روباكس هو العملة الافتراضية لـ Roblox. يمكنك استخدامه لشراء عناصر اللعبة وإكسسوارات الأفاتار والمزيد."
      },
      {
        "q": "أين روباكس الخاص بي؟",
        "a": "يظهر رصيد روباكس في الزاوية العلوية اليمنى من الصفحة وفي ملفك الشخصي. إذا اشتريت مؤخراً، قد يستغرق الأمر بضع دقائق."
      },
      {
        "q": "هل تنتهي صلاحية روباكس؟",
        "a": "لا، لا تنتهي صلاحية روباكس. بعد الشراء، تبقى في حسابك حتى تنفقها."
      },
      {
        "q": "كيفية استرداد بطاقة الهدايا؟",
        "a": "اذهب إلى roblox.com/redeem، أدخل رقم PIN من بطاقة الهدايا، وسيُضاف الرصيد إلى حسابك."
      }
    ],
    "bonusItemRPG": "حزمة RPG!",
    "settingsTitle": "الإعدادات",
    "settingsUsername": "اسم المستخدم",
    "settingsBalance": "رصيد روباكس",
    "settingsAppearance": "المظهر",
    "settingsLangCurrency": "اللغة والعملة",
    "settingsDark": "داكن",
    "settingsLight": "فاتح",
    "settingsSave": "حفظ",
    "settingsLookingUp": "جارٍ البحث…",
    "settingsCurrently": "حالياً",
    "sendRobux": "إرسال روباكس",
    "searchByUsername": "البحث باسم المستخدم",
    "myFriends": "أصدقائي",
    "noFriendsYet": "لا يوجد أصدقاء بعد",
    "noUsersFound": "لم يتم العثور على مستخدمين",
    "done": "تم",
    "next": "التالي",
    "robuxSent": "تم إرسال روباكس!",
    "youSent": "لقد أرسلت",
    "to": "إلى",
    "sendingRobux": "جارٍ إرسال روباكس...",
    "newConnection": "اتصال جديد",
    "mutualConnections": "اتصالات مشتركة",
    "joinedIn": "انضم في",
    "tapToEnter": "انقر على الرقم لإدخال مبلغ مخصص",
    "robuxInstant": "يُرسل روباكس فوراً بدون رسوم",
    "ageCheckNote": "تحتاج إلى التحقق من العمر أو موافقة الوالدين لإرسال روباكس. بعد الإرسال، لا يمكن الإلغاء.",
    "edit": "تعديل"
  },
  "in": {
    "navCharts": "चार्ट",
    "navMarketplace": "बाज़ार",
    "navCreate": "बनाएं",
    "navRobux": "रोबक्स",
    "heroTitle": "25% तक अधिक\nरोबक्स का आनंद लें",
    "send": "भेजें",
    "bonusSection": "हमने आपके लिए चुना बोनस आइटम",
    "robuxPackages": "रोबक्स पैकेज",
    "robuxPackagesSubtitle": "रोबक्स खरीदकर आप हमारी उपयोग की शर्तों से सहमत होते हैं।",
    "faqTitle": "अक्सर पूछे जाने वाले प्रश्न",
    "faqItems": [
      {
        "q": "रोबक्स क्या है?",
        "a": "रोबक्स Roblox की वर्चुअल करेंसी है। इसे गेम आइटम, अवतार एक्सेसरीज़ और बहुत कुछ खरीदने के लिए उपयोग करें।"
      },
      {
        "q": "मेरे रोबक्स कहाँ हैं?",
        "a": "आपका रोबक्स बैलेंस पेज के ऊपरी दाएं कोने और आपकी प्रोफ़ाइल पर दिखाई देता है। हाल ही में खरीदा हो तो कुछ मिनट लग सकते हैं।"
      },
      {
        "q": "क्या रोबक्स एक्सपायर होते हैं?",
        "a": "नहीं, रोबक्स एक्सपायर नहीं होते। खरीद के बाद जब तक आप खर्च न करें, ये आपके अकाउंट में रहते हैं।"
      },
      {
        "q": "गिफ्ट कार्ड कैसे रिडीम करें?",
        "a": "roblox.com/redeem पर जाएं, गिफ्ट कार्ड का PIN दर्ज करें और बैलेंस आपके अकाउंट में जुड़ जाएगा।"
      }
    ],
    "bonusItemRPG": "RPG बंडल!",
    "settingsTitle": "सेटिंग्स",
    "settingsUsername": "उपयोगकर्ता नाम",
    "settingsBalance": "रोबक्स बैलेंस",
    "settingsAppearance": "रूप",
    "settingsLangCurrency": "भाषा और मुद्रा",
    "settingsDark": "गहरा",
    "settingsLight": "हल्का",
    "settingsSave": "सेव करें",
    "settingsLookingUp": "खोज रहे हैं…",
    "settingsCurrently": "वर्तमान",
    "sendRobux": "रोबक्स भेजें",
    "searchByUsername": "उपयोगकर्ता नाम से खोजें",
    "myFriends": "मेरे दोस्त",
    "noFriendsYet": "अभी कोई दोस्त नहीं",
    "noUsersFound": "कोई उपयोगकर्ता नहीं मिला",
    "done": "हो गया",
    "next": "अगला",
    "robuxSent": "रोबक्स भेज दिया!",
    "youSent": "आपने भेजा",
    "to": "को",
    "sendingRobux": "रोबक्स भेजा जा रहा है...",
    "newConnection": "नया कनेक्शन",
    "mutualConnections": "साझा कनेक्शन",
    "joinedIn": "में शामिल हुए",
    "tapToEnter": "कस्टम राशि दर्ज करने के लिए नंबर टैप करें",
    "robuxInstant": "रोबक्स बिना शुल्क के तुरंत भेजे जाते हैं",
    "ageCheckNote": "रोबक्स भेजने के लिए आयु सत्यापन या माता-पिता की सहमति आवश्यक है। भेजने के बाद रद्द नहीं किया जा सकता।",
    "edit": "संपादित करें"
  },
  "es": {
    "navCharts": "Gráficos",
    "navMarketplace": "Tienda",
    "navCreate": "Crear",
    "navRobux": "Robux",
    "heroTitle": "Disfruta hasta un 25%\nmás de Robux",
    "send": "Enviar",
    "bonusSection": "Artículo bonus que elegimos para ti",
    "robuxPackages": "Paquetes de Robux",
    "robuxPackagesSubtitle": "Al comprar Robux, aceptas nuestros Términos de Uso, incluida la cláusula de arbitraje y la política de revocación.",
    "faqTitle": "Preguntas Frecuentes",
    "faqItems": [
      {
        "q": "¿Qué son los Robux?",
        "a": "Los Robux son la moneda virtual de Roblox. Puedes usarlos para comprar artículos del juego, accesorios de avatar y más."
      },
      {
        "q": "¿Dónde están mis Robux?",
        "a": "Tu saldo de Robux aparece en la esquina superior derecha de la página y en tu perfil. Si compraste recientemente, puede tardar unos minutos."
      },
      {
        "q": "¿Los Robux caducan?",
        "a": "No, los Robux no caducan. Una vez comprados, permanecen en tu cuenta hasta que los gastes."
      },
      {
        "q": "¿Cómo canjear una tarjeta de regalo?",
        "a": "Ve a roblox.com/redeem, introduce el PIN de tu tarjeta de regalo y el saldo se añadirá a tu cuenta."
      }
    ],
    "bonusItemRPG": "¡Paquete RPG!",
    "settingsTitle": "Configuración",
    "settingsUsername": "Nombre de usuario",
    "settingsBalance": "Saldo de Robux",
    "settingsAppearance": "Apariencia",
    "settingsLangCurrency": "Idioma y Moneda",
    "settingsDark": "Oscuro",
    "settingsLight": "Claro",
    "settingsSave": "Guardar",
    "settingsLookingUp": "Buscando…",
    "settingsCurrently": "Actualmente",
    "sendRobux": "Enviar Robux",
    "searchByUsername": "Buscar por nombre de usuario",
    "myFriends": "Mis amigos",
    "noFriendsYet": "Aún no tienes amigos",
    "noUsersFound": "No se encontraron usuarios",
    "done": "Listo",
    "next": "Siguiente",
    "robuxSent": "¡Robux enviados!",
    "youSent": "Enviaste",
    "to": "a",
    "sendingRobux": "Enviando Robux...",
    "newConnection": "Nueva Conexión",
    "mutualConnections": "Conexiones en común",
    "joinedIn": "Se unió en",
    "tapToEnter": "Toca el número para ingresar un monto personalizado",
    "robuxInstant": "Los Robux se envían al instante sin comisiones",
    "ageCheckNote": "Necesitas verificación de edad o consentimiento parental para enviar Robux. Una vez enviado, no puedes cancelar.",
    "edit": "Editar"
  }
};

export function getTranslations(lang: string): TranslationStrings {
  return TRANSLATIONS[lang] ?? TRANSLATIONS["en-US"];
}

export interface LanguageOption {
  code: string;
  label: string;
  currency: string;
  symbol: string;
  rate: number;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: "fil", label: "Filipino", currency: "PHP", symbol: "₱", rate: 1 },
  { code: "en-US", label: "English (US)", currency: "USD", symbol: "$", rate: 0.0175 },
  { code: "id", label: "Indonesian", currency: "IDR", symbol: "Rp", rate: 283 },
  { code: "ms", label: "Malaysian", currency: "MYR", symbol: "RM", rate: 0.081 },
  { code: "th", label: "Thai", currency: "THB", symbol: "฿", rate: 0.625 },
  { code: "vi", label: "Vietnamese", currency: "VND", symbol: "₫", rate: 447 },
  { code: "ja", label: "Japanese", currency: "JPY", symbol: "¥", rate: 3.15 },
  { code: "ko", label: "Korean", currency: "KRW", symbol: "₩", rate: 24 },
  { code: "zh", label: "Chinese", currency: "CNY", symbol: "¥", rate: 0.127 },
  { code: "pt-BR", label: "Portuguese (BR)", currency: "BRL", symbol: "R$", rate: 0.1 },
  { code: "de", label: "German", currency: "EUR", symbol: "€", rate: 0.016 },
  { code: "ar", label: "Arabic", currency: "SAR", symbol: "ر.س", rate: 0.066 },
  { code: "in", label: "Indian", currency: "INR", symbol: "₹", rate: 1.46 },
  { code: "es", label: "Spanish", currency: "EUR", symbol: "€", rate: 0.016 },
];
