/* =====================================================================
   DỮ LIỆU BÀI HỌC – App "Tiếng Trung giao tiếp – 每天说中文"
   ---------------------------------------------------------------------
   CÁCH TỰ THÊM BÀI MỚI:
   1. Chép nguyên một khối { id: ..., ... }, từ dấu { đến dấu }, (cả dấu phẩy)
   2. Dán vào cuối mảng BAI_HOC (trước dấu ]; cuối cùng)
   3. Sửa id (số tiếp theo), chuong (số chương), ten, tenZh, hsk, meo
   4. Mỗi từ / mẫu câu viết:  ["chữ Hán", "pinyin", "nghĩa tiếng Việt"],
      Mỗi lời hội thoại:      ["Người nói", "chữ Hán", "pinyin", "nghĩa"],
   Lộ trình tự tính: mỗi bài = 3 ngày học (30 bài = 90 ngày).
   ===================================================================== */

const CHUONG = [
  // anh: tên cảnh trong thư mục img (có 2 bản: -doc.webp cho điện thoại, -ngang.webp cho máy tính)
  // để anh: "" thì các bài trong chương tự xoay vòng 4 cảnh
  { id: 1, ten: "Chào hỏi & làm quen", zh: "打招呼", anh: "ho-sen", canh: "Hồ sen" },
  { id: 2, ten: "Đời sống hằng ngày", zh: "日常生活", anh: "truc-xanh", canh: "Trúc xanh" },
  { id: 3, ten: "Du lịch Trung Quốc", zh: "去中国旅游", anh: "thu-truong-thanh", canh: "Thu Trường Thành" },
  { id: 4, ten: "Tiếng Trung công việc", zh: "工作汉语", anh: "trang-giang-nam", canh: "Trăng Giang Nam" },
  { id: 5, ten: "Mở rộng – ôn HSK", zh: "HSK 复习", anh: "", canh: "Bốn mùa" },
  { id: 6, ten: "Cuộc sống ở Trung Quốc", zh: "在中国生活", anh: "", canh: "Bốn mùa" },
  { id: 7, ten: "Kể chuyện, bày tỏ ý kiến", zh: "说说看法", anh: "", canh: "Bốn mùa" }
];

/* HÌNH NỀN CHO TỪNG MỤC – muốn đổi ảnh: chép ảnh mới vào thư mục img (2 bản: ten-doc.webp, ten-ngang.webp)
   rồi sửa tên cảnh ở đây. */
const ANH_MUC = {
  the: "truc-xanh",          // Thẻ từ
  choi: "thu-truong-thanh",  // Trò chơi
  ai: "trang-giang-nam",     // Trợ lý 小林
  caidat: "ho-sen",          // Cài đặt
  pinyin: "truc-xanh",       // Pinyin
  phim: "thu-truong-thanh",  // Lồng tiếng phim
  hsk1: "ho-sen", hsk2: "truc-xanh", hsk3: "thu-truong-thanh", hsk4: "trang-giang-nam", hsk5: "ho-sen"
};

const BAI_HOC = [
  /* ---------------- CHƯƠNG 1 ---------------- */
  {
    id: 1, chuong: 1, ten: "Chào hỏi", tenZh: "你好", hsk: "HSK 1",
    tu: [
      ["你", "nǐ", "bạn, anh, chị (ngôi thứ hai)"],
      ["您", "nín", "ông, bà, ngài (lịch sự)"],
      ["好", "hǎo", "tốt, khỏe"],
      ["谢谢", "xièxie", "cảm ơn"],
      ["不客气", "bú kèqi", "không có gì"],
      ["对不起", "duìbuqǐ", "xin lỗi"],
      ["没关系", "méi guānxi", "không sao"],
      ["再见", "zàijiàn", "tạm biệt"]
    ],
    cau: [
      ["你好！", "Nǐ hǎo!", "Xin chào!"],
      ["您好！", "Nín hǎo!", "Chào ông / bà (lịch sự)!"],
      ["你好吗？", "Nǐ hǎo ma?", "Bạn khỏe không?"],
      ["我很好，谢谢。", "Wǒ hěn hǎo, xièxie.", "Tôi khỏe, cảm ơn."],
      ["早上好！", "Zǎoshang hǎo!", "Chào buổi sáng!"],
      ["明天见！", "Míngtiān jiàn!", "Mai gặp lại!"]
    ],
    hoiThoai: [
      ["A", "你好！", "Nǐ hǎo!", "Xin chào!"],
      ["B", "你好！你好吗？", "Nǐ hǎo! Nǐ hǎo ma?", "Chào bạn! Bạn khỏe không?"],
      ["A", "我很好，你呢？", "Wǒ hěn hǎo, nǐ ne?", "Tôi khỏe, còn bạn?"],
      ["B", "我也很好，谢谢。", "Wǒ yě hěn hǎo, xièxie.", "Tôi cũng khỏe, cảm ơn."],
      ["A", "再见！", "Zàijiàn!", "Tạm biệt!"],
      ["B", "明天见！", "Míngtiān jiàn!", "Mai gặp lại!"]
    ],
    meo: "你 dùng với bạn bè, người ngang hàng. 您 dùng với người lớn tuổi, khách hàng, đối tác – gặp đối tác lần đầu nên nói 您好. Hai thanh 3 đứng liền nhau thì thanh đầu đọc thành thanh 2: 你好 đọc là «ní hǎo»."
  },
  {
    id: 2, chuong: 1, ten: "Giới thiệu bản thân", tenZh: "自我介绍", hsk: "HSK 1",
    tu: [
      ["我", "wǒ", "tôi"],
      ["叫", "jiào", "tên là, gọi là"],
      ["名字", "míngzi", "tên"],
      ["是", "shì", "là"],
      ["越南人", "Yuènánrén", "người Việt Nam"],
      ["中国人", "Zhōngguórén", "người Trung Quốc"],
      ["认识", "rènshi", "quen biết"],
      ["高兴", "gāoxìng", "vui mừng"]
    ],
    cau: [
      ["你叫什么名字？", "Nǐ jiào shénme míngzi?", "Bạn tên là gì?"],
      ["我叫阿明。", "Wǒ jiào Ā Míng.", "Tôi tên là A Minh."],
      ["我是越南人。", "Wǒ shì Yuènánrén.", "Tôi là người Việt Nam."],
      ["你是哪国人？", "Nǐ shì nǎ guó rén?", "Bạn là người nước nào?"],
      ["认识你很高兴。", "Rènshi nǐ hěn gāoxìng.", "Rất vui được làm quen với bạn."],
      ["请多关照。", "Qǐng duō guānzhào.", "Mong được giúp đỡ nhiều."]
    ],
    hoiThoai: [
      ["A", "你好，我叫王丽。你叫什么名字？", "Nǐ hǎo, wǒ jiào Wáng Lì. Nǐ jiào shénme míngzi?", "Chào anh, tôi tên là Vương Lệ. Anh tên là gì?"],
      ["B", "我叫阿明，我是越南人。", "Wǒ jiào Ā Míng, wǒ shì Yuènánrén.", "Tôi tên là A Minh, tôi là người Việt Nam."],
      ["A", "认识你很高兴！", "Rènshi nǐ hěn gāoxìng!", "Rất vui được làm quen với anh!"],
      ["B", "认识你我也很高兴。", "Rènshi nǐ wǒ yě hěn gāoxìng.", "Tôi cũng rất vui được làm quen."],
      ["A", "你是来工作的吗？", "Nǐ shì lái gōngzuò de ma?", "Anh đến đây làm việc à?"],
      ["B", "对，我是来工作的。", "Duì, wǒ shì lái gōngzuò de.", "Đúng, tôi đến làm việc."]
    ],
    meo: "Người Trung Quốc hay gọi tên thân mật bằng 阿 + tên (阿明 A Minh) hoặc 小 + họ (小王 Tiểu Vương). Khi giới thiệu tên mình chỉ cần: 我叫 + tên."
  },
  {
    id: 3, chuong: 1, ten: "Gia đình", tenZh: "家庭", hsk: "HSK 1",
    tu: [
      ["家", "jiā", "nhà, gia đình"],
      ["爸爸", "bàba", "bố"],
      ["妈妈", "māma", "mẹ"],
      ["妻子", "qīzi", "vợ"],
      ["孩子", "háizi", "con, trẻ con"],
      ["儿子", "érzi", "con trai"],
      ["女儿", "nǚ'ér", "con gái"],
      ["有", "yǒu", "có"],
      ["口", "kǒu", "(lượng từ đếm người trong nhà)"]
    ],
    cau: [
      ["你家有几口人？", "Nǐ jiā yǒu jǐ kǒu rén?", "Nhà bạn có mấy người?"],
      ["我家有四口人。", "Wǒ jiā yǒu sì kǒu rén.", "Nhà tôi có bốn người."],
      ["这是我妻子。", "Zhè shì wǒ qīzi.", "Đây là vợ tôi."],
      ["我妻子是老师。", "Wǒ qīzi shì lǎoshī.", "Vợ tôi là giáo viên."],
      ["我有一个儿子和一个女儿。", "Wǒ yǒu yí ge érzi hé yí ge nǚ'ér.", "Tôi có một con trai và một con gái."],
      ["你结婚了吗？", "Nǐ jiéhūn le ma?", "Anh đã kết hôn chưa?"]
    ],
    hoiThoai: [
      ["A", "你结婚了吗？", "Nǐ jiéhūn le ma?", "Anh đã kết hôn chưa?"],
      ["B", "结婚了。我妻子是老师。", "Jiéhūn le. Wǒ qīzi shì lǎoshī.", "Rồi. Vợ tôi là giáo viên."],
      ["A", "你有孩子吗？", "Nǐ yǒu háizi ma?", "Anh có con chưa?"],
      ["B", "有，我有两个孩子。", "Yǒu, wǒ yǒu liǎng ge háizi.", "Có, tôi có hai con."],
      ["A", "你家有几口人？", "Nǐ jiā yǒu jǐ kǒu rén?", "Nhà anh có mấy người?"],
      ["B", "我家有四口人。", "Wǒ jiā yǒu sì kǒu rén.", "Nhà tôi có bốn người."]
    ],
    meo: "Đếm người, đồ vật thì dùng 两 (liǎng) chứ không dùng 二: 两个孩子 (hai đứa con). 二 chỉ dùng khi đọc số: 二, 十二, 二十."
  },
  {
    id: 4, chuong: 1, ten: "Số đếm, tuổi, số điện thoại", tenZh: "数字", hsk: "HSK 1",
    tu: [
      ["一", "yī", "1"], ["二", "èr", "2"], ["三", "sān", "3"], ["四", "sì", "4"],
      ["五", "wǔ", "5"], ["六", "liù", "6"], ["七", "qī", "7"], ["八", "bā", "8"],
      ["九", "jiǔ", "9"], ["十", "shí", "10"], ["零", "líng", "0, số không"],
      ["岁", "suì", "tuổi"], ["手机", "shǒujī", "điện thoại di động"]
    ],
    cau: [
      ["你多大了？", "Nǐ duō dà le?", "Bạn bao nhiêu tuổi?"],
      ["我三十六岁。", "Wǒ sānshíliù suì.", "Tôi ba mươi sáu tuổi."],
      ["你的手机号是多少？", "Nǐ de shǒujī hào shì duōshao?", "Số điện thoại của bạn là bao nhiêu?"],
      ["我的手机号是零九一二，三四五，六七八。", "Wǒ de shǒujī hào shì líng jiǔ yāo èr, sān sì wǔ, liù qī bā.", "Số của tôi là 0912 345 678."],
      ["请再说一遍。", "Qǐng zài shuō yí biàn.", "Xin nói lại một lần nữa."],
      ["请说慢一点。", "Qǐng shuō màn yìdiǎn.", "Xin nói chậm một chút."]
    ],
    hoiThoai: [
      ["A", "你多大了？", "Nǐ duō dà le?", "Anh bao nhiêu tuổi?"],
      ["B", "我三十六岁，你呢？", "Wǒ sānshíliù suì, nǐ ne?", "Tôi 36 tuổi, còn anh?"],
      ["A", "我三十岁。你的手机号是多少？", "Wǒ sānshí suì. Nǐ de shǒujī hào shì duōshao?", "Tôi 30 tuổi. Số điện thoại của anh là bao nhiêu?"],
      ["B", "零九一二，三四五，六七八。", "Líng jiǔ yāo èr, sān sì wǔ, liù qī bā.", "0912 345 678."],
      ["A", "请说慢一点。", "Qǐng shuō màn yìdiǎn.", "Anh nói chậm một chút."],
      ["B", "好的。零、九、一、二……", "Hǎo de. Líng, jiǔ, yāo, èr……", "Được. Không, chín, một, hai…"]
    ],
    meo: "Khi đọc số điện thoại, số phòng, người Trung Quốc đọc số 1 là «yāo» cho khỏi nhầm với số 7 (qī). Số có hai chữ số: 36 = 三十六 (ba mười sáu)."
  },

  /* ---------------- CHƯƠNG 2 ---------------- */
  {
    id: 5, chuong: 2, ten: "Thời gian, ngày tháng", tenZh: "时间", hsk: "HSK 1",
    tu: [
      ["今天", "jīntiān", "hôm nay"],
      ["明天", "míngtiān", "ngày mai"],
      ["昨天", "zuótiān", "hôm qua"],
      ["现在", "xiànzài", "bây giờ"],
      ["点", "diǎn", "giờ"],
      ["分", "fēn", "phút"],
      ["半", "bàn", "rưỡi, một nửa"],
      ["星期", "xīngqī", "tuần, thứ"],
      ["下午", "xiàwǔ", "buổi chiều"]
    ],
    cau: [
      ["现在几点？", "Xiànzài jǐ diǎn?", "Bây giờ là mấy giờ?"],
      ["现在八点半。", "Xiànzài bā diǎn bàn.", "Bây giờ là tám giờ rưỡi."],
      ["今天星期几？", "Jīntiān xīngqī jǐ?", "Hôm nay thứ mấy?"],
      ["今天星期一。", "Jīntiān xīngqīyī.", "Hôm nay thứ hai."],
      ["今天几月几号？", "Jīntiān jǐ yuè jǐ hào?", "Hôm nay ngày mấy tháng mấy?"],
      ["我们几点见面？", "Wǒmen jǐ diǎn jiànmiàn?", "Mấy giờ chúng ta gặp nhau?"]
    ],
    hoiThoai: [
      ["A", "现在几点？", "Xiànzài jǐ diǎn?", "Bây giờ mấy giờ rồi?"],
      ["B", "现在八点半。", "Xiànzài bā diǎn bàn.", "Tám giờ rưỡi."],
      ["A", "我们几点见面？", "Wǒmen jǐ diǎn jiànmiàn?", "Mấy giờ mình gặp nhau?"],
      ["B", "明天下午三点，怎么样？", "Míngtiān xiàwǔ sān diǎn, zěnmeyàng?", "Ba giờ chiều mai, được không?"],
      ["A", "好，明天下午三点见。", "Hǎo, míngtiān xiàwǔ sān diǎn jiàn.", "Được, ba giờ chiều mai gặp."]
    ],
    meo: "Thứ trong tuần: 星期 + số. 星期一 là thứ hai, 星期二 là thứ ba… 星期六 là thứ bảy, riêng chủ nhật là 星期天. Người Trung Quốc nói thời gian từ lớn đến nhỏ: 明天下午三点 (mai – chiều – ba giờ)."
  },
  {
    id: 6, chuong: 2, ten: "Ăn uống, gọi món", tenZh: "在饭馆", hsk: "HSK 1–2",
    tu: [
      ["吃", "chī", "ăn"],
      ["喝", "hē", "uống"],
      ["菜单", "càidān", "thực đơn"],
      ["米饭", "mǐfàn", "cơm"],
      ["面条", "miàntiáo", "mì sợi"],
      ["茶", "chá", "trà"],
      ["啤酒", "píjiǔ", "bia"],
      ["服务员", "fúwùyuán", "nhân viên phục vụ"],
      ["辣", "là", "cay"]
    ],
    cau: [
      ["服务员，请给我菜单。", "Fúwùyuán, qǐng gěi wǒ càidān.", "Phục vụ ơi, cho tôi thực đơn."],
      ["我要一碗米饭。", "Wǒ yào yì wǎn mǐfàn.", "Tôi muốn một bát cơm."],
      ["不要太辣。", "Bú yào tài là.", "Đừng cay quá."],
      ["这个好吃吗？", "Zhège hǎochī ma?", "Món này có ngon không?"],
      ["我不吃猪肉。", "Wǒ bù chī zhūròu.", "Tôi không ăn thịt lợn."],
      ["服务员，买单！", "Fúwùyuán, mǎidān!", "Phục vụ ơi, tính tiền!"]
    ],
    hoiThoai: [
      ["Phục vụ", "您好，几位？", "Nín hǎo, jǐ wèi?", "Chào anh, mấy người ạ?"],
      ["Khách", "两位。", "Liǎng wèi.", "Hai người."],
      ["Phục vụ", "这是菜单。", "Zhè shì càidān.", "Đây là thực đơn."],
      ["Khách", "我要一碗米饭和一个宫保鸡丁。", "Wǒ yào yì wǎn mǐfàn hé yí ge gōngbǎo jīdīng.", "Cho tôi một bát cơm và một đĩa gà xào Cung Bảo."],
      ["Phục vụ", "喝什么？", "Hē shénme?", "Uống gì ạ?"],
      ["Khách", "两瓶啤酒。不要太辣。", "Liǎng píng píjiǔ. Bú yào tài là.", "Hai chai bia. Đừng làm cay quá nhé."]
    ],
    meo: "Gọi món chỉ cần mẫu: 我要 + số + lượng từ + món. Lượng từ hay dùng: 碗 (bát), 瓶 (chai), 杯 (cốc), 个 (cái, phần). Gọi tính tiền: 买单 hoặc 结账 (jiézhàng)."
  },
  {
    id: 7, chuong: 2, ten: "Mua sắm, trả giá", tenZh: "买东西", hsk: "HSK 1–2",
    tu: [
      ["买", "mǎi", "mua"],
      ["卖", "mài", "bán"],
      ["多少钱", "duōshao qián", "bao nhiêu tiền"],
      ["块", "kuài", "đồng (tệ, cách nói thông thường)"],
      ["贵", "guì", "đắt"],
      ["便宜", "piányi", "rẻ"],
      ["大", "dà", "to, lớn"],
      ["小", "xiǎo", "nhỏ"],
      ["微信", "Wēixìn", "WeChat"]
    ],
    cau: [
      ["这个多少钱？", "Zhège duōshao qián?", "Cái này bao nhiêu tiền?"],
      ["太贵了！", "Tài guì le!", "Đắt quá!"],
      ["便宜一点儿吧。", "Piányi yìdiǎnr ba.", "Bớt một chút đi."],
      ["有大一点儿的吗？", "Yǒu dà yìdiǎnr de ma?", "Có cái to hơn một chút không?"],
      ["可以用微信付款吗？", "Kěyǐ yòng Wēixìn fùkuǎn ma?", "Trả bằng WeChat được không?"],
      ["我要这个。", "Wǒ yào zhège.", "Tôi lấy cái này."]
    ],
    hoiThoai: [
      ["Khách", "这个多少钱？", "Zhège duōshao qián?", "Cái này bao nhiêu tiền?"],
      ["Người bán", "一百二十块。", "Yìbǎi èrshí kuài.", "Một trăm hai mươi tệ."],
      ["Khách", "太贵了！便宜一点儿吧。", "Tài guì le! Piányi yìdiǎnr ba.", "Đắt quá! Bớt chút đi."],
      ["Người bán", "一百块，怎么样？", "Yìbǎi kuài, zěnmeyàng?", "Một trăm tệ, được không?"],
      ["Khách", "好，我要这个。可以用微信付款吗？", "Hǎo, wǒ yào zhège. Kěyǐ yòng Wēixìn fùkuǎn ma?", "Được, tôi lấy cái này. Trả bằng WeChat được không?"],
      ["Người bán", "可以。", "Kěyǐ.", "Được."]
    ],
    meo: "Ở Trung Quốc hầu như ai cũng trả tiền bằng điện thoại: WeChat Pay (微信) và Alipay (支付宝 Zhīfùbǎo). Ở chợ, cửa hàng nhỏ được phép trả giá; siêu thị, trung tâm thương mại thì không."
  },
  {
    id: 8, chuong: 2, ten: "Hỏi đường, đi lại", tenZh: "问路", hsk: "HSK 2",
    tu: [
      ["在", "zài", "ở, tại"],
      ["哪儿", "nǎr", "ở đâu"],
      ["怎么", "zěnme", "thế nào, làm sao"],
      ["走", "zǒu", "đi (bộ)"],
      ["左", "zuǒ", "trái"],
      ["右", "yòu", "phải"],
      ["远", "yuǎn", "xa"],
      ["近", "jìn", "gần"],
      ["地铁站", "dìtiězhàn", "ga tàu điện ngầm"]
    ],
    cau: [
      ["请问，洗手间在哪儿？", "Qǐngwèn, xǐshǒujiān zài nǎr?", "Xin hỏi, nhà vệ sinh ở đâu?"],
      ["地铁站怎么走？", "Dìtiězhàn zěnme zǒu?", "Đến ga tàu điện ngầm đi thế nào?"],
      ["一直往前走。", "Yìzhí wǎng qián zǒu.", "Cứ đi thẳng về phía trước."],
      ["到路口往左拐。", "Dào lùkǒu wǎng zuǒ guǎi.", "Đến ngã tư thì rẽ trái."],
      ["离这儿远吗？", "Lí zhèr yuǎn ma?", "Cách đây có xa không?"],
      ["走路十分钟。", "Zǒulù shí fēnzhōng.", "Đi bộ mười phút."]
    ],
    hoiThoai: [
      ["A", "请问，地铁站怎么走？", "Qǐngwèn, dìtiězhàn zěnme zǒu?", "Xin hỏi, đến ga tàu điện đi thế nào?"],
      ["B", "一直往前走，到路口往左拐。", "Yìzhí wǎng qián zǒu, dào lùkǒu wǎng zuǒ guǎi.", "Cứ đi thẳng, đến ngã tư rẽ trái."],
      ["A", "离这儿远吗？", "Lí zhèr yuǎn ma?", "Có xa đây không?"],
      ["B", "不远，走路十分钟。", "Bù yuǎn, zǒulù shí fēnzhōng.", "Không xa, đi bộ mười phút."],
      ["A", "谢谢！", "Xièxie!", "Cảm ơn!"],
      ["B", "不客气。", "Bú kèqi.", "Không có gì."]
    ],
    meo: "Mở đầu câu hỏi với người lạ bằng 请问 (xin hỏi) cho lịch sự. Rẽ trái: 往左拐, rẽ phải: 往右拐, đi thẳng: 一直走."
  },

  /* ---------------- CHƯƠNG 3 ---------------- */
  {
    id: 9, chuong: 3, ten: "Ở sân bay", tenZh: "在机场", hsk: "HSK 2–3",
    tu: [
      ["机场", "jīchǎng", "sân bay"],
      ["飞机", "fēijī", "máy bay"],
      ["护照", "hùzhào", "hộ chiếu"],
      ["签证", "qiānzhèng", "thị thực (visa)"],
      ["行李", "xíngli", "hành lý"],
      ["航班", "hángbān", "chuyến bay"],
      ["出口", "chūkǒu", "lối ra"],
      ["旅游", "lǚyóu", "du lịch"],
      ["出差", "chūchāi", "đi công tác"]
    ],
    cau: [
      ["请出示您的护照。", "Qǐng chūshì nín de hùzhào.", "Xin xuất trình hộ chiếu."],
      ["我来中国旅游。", "Wǒ lái Zhōngguó lǚyóu.", "Tôi đến Trung Quốc du lịch."],
      ["我来出差。", "Wǒ lái chūchāi.", "Tôi đến công tác."],
      ["我住在北京饭店。", "Wǒ zhù zài Běijīng Fàndiàn.", "Tôi ở khách sạn Bắc Kinh."],
      ["行李在哪儿取？", "Xíngli zài nǎr qǔ?", "Lấy hành lý ở đâu?"],
      ["我的航班晚点了。", "Wǒ de hángbān wǎndiǎn le.", "Chuyến bay của tôi bị trễ."]
    ],
    hoiThoai: [
      ["Hải quan", "请出示您的护照。", "Qǐng chūshì nín de hùzhào.", "Xin xuất trình hộ chiếu."],
      ["Khách", "给您。", "Gěi nín.", "Đây ạ."],
      ["Hải quan", "你来中国做什么？", "Nǐ lái Zhōngguó zuò shénme?", "Anh đến Trung Quốc làm gì?"],
      ["Khách", "我来出差。", "Wǒ lái chūchāi.", "Tôi đến công tác."],
      ["Hải quan", "住在哪儿？", "Zhù zài nǎr?", "Ở đâu?"],
      ["Khách", "我住在北京饭店。", "Wǒ zhù zài Běijīng Fàndiàn.", "Tôi ở khách sạn Bắc Kinh."],
      ["Hải quan", "好，欢迎来中国。", "Hǎo, huānyíng lái Zhōngguó.", "Được, chào mừng đến Trung Quốc."]
    ],
    meo: "Trước khi đi nên chụp sẵn địa chỉ khách sạn bằng chữ Hán trên điện thoại để đưa cho hải quan, tài xế taxi xem. Câu hỏi hay gặp ở cửa khẩu: đến làm gì, ở đâu, ở bao lâu (住多久 zhù duō jiǔ)."
  },
  {
    id: 10, chuong: 3, ten: "Ở khách sạn", tenZh: "在酒店", hsk: "HSK 2–3",
    tu: [
      ["酒店", "jiǔdiàn", "khách sạn"],
      ["房间", "fángjiān", "phòng"],
      ["预订", "yùdìng", "đặt trước"],
      ["入住", "rùzhù", "nhận phòng"],
      ["退房", "tuìfáng", "trả phòng"],
      ["房卡", "fángkǎ", "thẻ phòng"],
      ["早餐", "zǎocān", "bữa sáng"],
      ["密码", "mìmǎ", "mật khẩu"],
      ["空调", "kōngtiáo", "điều hòa"]
    ],
    cau: [
      ["我预订了一个房间。", "Wǒ yùdìng le yí ge fángjiān.", "Tôi đã đặt một phòng."],
      ["我想入住。", "Wǒ xiǎng rùzhù.", "Tôi muốn nhận phòng."],
      ["早餐几点开始？", "Zǎocān jǐ diǎn kāishǐ?", "Bữa sáng bắt đầu lúc mấy giờ?"],
      ["无线网密码是多少？", "Wúxiànwǎng mìmǎ shì duōshao?", "Mật khẩu wifi là gì?"],
      ["空调坏了。", "Kōngtiáo huài le.", "Điều hòa bị hỏng rồi."],
      ["我明天中午退房。", "Wǒ míngtiān zhōngwǔ tuìfáng.", "Trưa mai tôi trả phòng."]
    ],
    hoiThoai: [
      ["Lễ tân", "您好，请问有预订吗？", "Nín hǎo, qǐngwèn yǒu yùdìng ma?", "Chào anh, anh có đặt phòng trước không?"],
      ["Khách", "有，我预订了一个房间，我叫阮文明。", "Yǒu, wǒ yùdìng le yí ge fángjiān, wǒ jiào Ruǎn Wénmíng.", "Có, tôi đã đặt một phòng, tôi tên Nguyễn Văn Minh."],
      ["Lễ tân", "请出示护照。这是您的房卡。", "Qǐng chūshì hùzhào. Zhè shì nín de fángkǎ.", "Anh cho xem hộ chiếu. Đây là thẻ phòng của anh."],
      ["Khách", "早餐几点开始？", "Zǎocān jǐ diǎn kāishǐ?", "Bữa sáng bắt đầu lúc mấy giờ?"],
      ["Lễ tân", "早上七点到九点。", "Zǎoshang qī diǎn dào jiǔ diǎn.", "Từ bảy đến chín giờ sáng."],
      ["Khách", "无线网密码是多少？", "Wúxiànwǎng mìmǎ shì duōshao?", "Mật khẩu wifi là gì?"],
      ["Lễ tân", "在房卡上。", "Zài fángkǎ shang.", "Ở trên thẻ phòng ạ."]
    ],
    meo: "Họ tên người Việt khi sang Trung Quốc thường đọc theo âm Hán: Nguyễn = 阮 (Ruǎn), Trần = 陈 (Chén), Lê = 黎 (Lí), Phạm = 范 (Fàn). Wifi còn gọi là WiFi hoặc 无线网."
  },
  {
    id: 11, chuong: 3, ten: "Taxi, tàu cao tốc", tenZh: "坐车", hsk: "HSK 2–3",
    tu: [
      ["出租车", "chūzūchē", "taxi"],
      ["司机", "sījī", "tài xế"],
      ["师傅", "shīfu", "bác tài, anh thợ (cách gọi)"],
      ["地址", "dìzhǐ", "địa chỉ"],
      ["高铁", "gāotiě", "tàu cao tốc"],
      ["票", "piào", "vé"],
      ["停", "tíng", "dừng"],
      ["到", "dào", "đến"]
    ],
    cau: [
      ["师傅，去这个地址。", "Shīfu, qù zhège dìzhǐ.", "Bác tài, cho tôi đến địa chỉ này."],
      ["到机场要多长时间？", "Dào jīchǎng yào duō cháng shíjiān?", "Đến sân bay mất bao lâu?"],
      ["请在这儿停车。", "Qǐng zài zhèr tíng chē.", "Xin dừng xe ở đây."],
      ["我要一张去上海的高铁票。", "Wǒ yào yì zhāng qù Shànghǎi de gāotiě piào.", "Tôi muốn một vé tàu cao tốc đi Thượng Hải."],
      ["几点发车？", "Jǐ diǎn fāchē?", "Mấy giờ tàu (xe) chạy?"],
      ["一共多少钱？", "Yígòng duōshao qián?", "Tổng cộng bao nhiêu tiền?"]
    ],
    hoiThoai: [
      ["Khách", "师傅，去这个地址。", "Shīfu, qù zhège dìzhǐ.", "Bác tài, đến địa chỉ này."],
      ["Tài xế", "好的。", "Hǎo de.", "Được."],
      ["Khách", "到那儿要多长时间？", "Dào nàr yào duō cháng shíjiān?", "Đến đó mất bao lâu?"],
      ["Tài xế", "大概二十分钟。", "Dàgài èrshí fēnzhōng.", "Khoảng hai mươi phút."],
      ["Khách", "请在这儿停车。", "Qǐng zài zhèr tíng chē.", "Dừng ở đây giúp tôi."],
      ["Tài xế", "一共三十五块。", "Yígòng sānshíwǔ kuài.", "Tổng cộng ba mươi lăm tệ."]
    ],
    meo: "Gọi tài xế taxi, thợ sửa chữa là 师傅 cho thân thiện, lịch sự. Mua vé tàu cao tốc phải xuất trình hộ chiếu."
  },
  {
    id: 12, chuong: 3, ten: "Tham quan, khi gặp sự cố", tenZh: "旅游和求助", hsk: "HSK 2–3",
    tu: [
      ["拍照", "pāizhào", "chụp ảnh"],
      ["门票", "ménpiào", "vé vào cửa"],
      ["帮", "bāng", "giúp"],
      ["丢", "diū", "mất, đánh rơi"],
      ["钱包", "qiánbāo", "ví tiền"],
      ["警察", "jǐngchá", "cảnh sát"],
      ["医院", "yīyuàn", "bệnh viện"],
      ["懂", "dǒng", "hiểu"]
    ],
    cau: [
      ["可以拍照吗？", "Kěyǐ pāizhào ma?", "Có được chụp ảnh không?"],
      ["能帮我拍张照吗？", "Néng bāng wǒ pāi zhāng zhào ma?", "Chụp giúp tôi một tấm ảnh được không?"],
      ["门票多少钱？", "Ménpiào duōshao qián?", "Vé vào cửa bao nhiêu tiền?"],
      ["我的钱包丢了。", "Wǒ de qiánbāo diū le.", "Tôi bị mất ví rồi."],
      ["我听不懂。", "Wǒ tīng bu dǒng.", "Tôi nghe không hiểu."],
      ["你会说英语吗？", "Nǐ huì shuō Yīngyǔ ma?", "Bạn có biết nói tiếng Anh không?"]
    ],
    hoiThoai: [
      ["A", "你好，能帮我拍张照吗？", "Nǐ hǎo, néng bāng wǒ pāi zhāng zhào ma?", "Chào bạn, chụp giúp tôi một tấm ảnh được không?"],
      ["B", "当然可以。", "Dāngrán kěyǐ.", "Tất nhiên rồi."],
      ["A", "谢谢！对了，你会说英语吗？", "Xièxie! Duì le, nǐ huì shuō Yīngyǔ ma?", "Cảm ơn! À, bạn có nói được tiếng Anh không?"],
      ["B", "会一点儿。", "Huì yìdiǎnr.", "Biết một chút."],
      ["A", "我的钱包丢了，警察局在哪儿？", "Wǒ de qiánbāo diū le, jǐngchájú zài nǎr?", "Tôi bị mất ví, đồn cảnh sát ở đâu?"],
      ["B", "别着急，我带你去。", "Bié zháojí, wǒ dài nǐ qù.", "Đừng lo, tôi dẫn bạn đi."]
    ],
    meo: "Khi không hiểu, đừng ngại nói: 我听不懂 (tôi nghe không hiểu), 请说慢一点 (nói chậm thôi), 请写下来 (qǐng xiě xiàlái – viết ra giúp tôi). Số khẩn cấp ở Trung Quốc: 110 cảnh sát, 120 cấp cứu."
  },

  /* ---------------- CHƯƠNG 4 ---------------- */
  {
    id: 13, chuong: 4, ten: "Nghề nghiệp, công ty", tenZh: "工作", hsk: "HSK 2–3",
    tu: [
      ["工作", "gōngzuò", "công việc; làm việc"],
      ["公司", "gōngsī", "công ty"],
      ["工厂", "gōngchǎng", "nhà máy"],
      ["经理", "jīnglǐ", "giám đốc, quản lý"],
      ["同事", "tóngshì", "đồng nghiệp"],
      ["工程师", "gōngchéngshī", "kỹ sư"],
      ["部门", "bùmén", "bộ phận, phòng ban"],
      ["名片", "míngpiàn", "danh thiếp"]
    ],
    cau: [
      ["你做什么工作？", "Nǐ zuò shénme gōngzuò?", "Anh làm nghề gì?"],
      ["我在一家越南公司工作。", "Wǒ zài yì jiā Yuènán gōngsī gōngzuò.", "Tôi làm việc ở một công ty Việt Nam."],
      ["我是工程师。", "Wǒ shì gōngchéngshī.", "Tôi là kỹ sư."],
      ["你在哪个部门？", "Nǐ zài nǎge bùmén?", "Anh ở bộ phận nào?"],
      ["我负责采购。", "Wǒ fùzé cǎigòu.", "Tôi phụ trách mua hàng."],
      ["这是我的名片。", "Zhè shì wǒ de míngpiàn.", "Đây là danh thiếp của tôi."]
    ],
    hoiThoai: [
      ["A", "你做什么工作？", "Nǐ zuò shénme gōngzuò?", "Anh làm nghề gì?"],
      ["B", "我是工程师，在一家越南公司工作。", "Wǒ shì gōngchéngshī, zài yì jiā Yuènán gōngsī gōngzuò.", "Tôi là kỹ sư, làm ở một công ty Việt Nam."],
      ["A", "你负责什么？", "Nǐ fùzé shénme?", "Anh phụ trách việc gì?"],
      ["B", "我负责采购。这是我的名片。", "Wǒ fùzé cǎigòu. Zhè shì wǒ de míngpiàn.", "Tôi phụ trách mua hàng. Đây là danh thiếp của tôi."],
      ["A", "谢谢，这是我的。", "Xièxie, zhè shì wǒ de.", "Cảm ơn, đây là của tôi."]
    ],
    meo: "Đưa và nhận danh thiếp bằng hai tay, đọc qua rồi mới cất là phép lịch sự trong công việc với người Trung Quốc. Mẫu nói nơi làm việc: 我在 + nơi + 工作."
  },
  {
    id: 14, chuong: 4, ten: "Gặp đối tác", tenZh: "见客户", hsk: "HSK 3",
    tu: [
      ["欢迎", "huānyíng", "chào mừng"],
      ["介绍", "jièshào", "giới thiệu"],
      ["客户", "kèhù", "khách hàng"],
      ["合作", "hézuò", "hợp tác"],
      ["会议", "huìyì", "cuộc họp"],
      ["样品", "yàngpǐn", "hàng mẫu"],
      ["质量", "zhìliàng", "chất lượng"],
      ["满意", "mǎnyì", "hài lòng"]
    ],
    cau: [
      ["欢迎来到我们公司！", "Huānyíng lái dào wǒmen gōngsī!", "Chào mừng đến công ty chúng tôi!"],
      ["我来介绍一下，这是我们的经理。", "Wǒ lái jièshào yíxià, zhè shì wǒmen de jīnglǐ.", "Để tôi giới thiệu, đây là giám đốc của chúng tôi."],
      ["可以看一下样品吗？", "Kěyǐ kàn yíxià yàngpǐn ma?", "Cho xem hàng mẫu được không?"],
      ["质量怎么样？", "Zhìliàng zěnmeyàng?", "Chất lượng thế nào?"],
      ["我们很满意。", "Wǒmen hěn mǎnyì.", "Chúng tôi rất hài lòng."],
      ["希望我们合作愉快！", "Xīwàng wǒmen hézuò yúkuài!", "Mong chúng ta hợp tác vui vẻ!"]
    ],
    hoiThoai: [
      ["A", "欢迎来到我们公司！", "Huānyíng lái dào wǒmen gōngsī!", "Chào mừng đến công ty chúng tôi!"],
      ["B", "谢谢！我来介绍一下，这是我们的经理。", "Xièxie! Wǒ lái jièshào yíxià, zhè shì wǒmen de jīnglǐ.", "Cảm ơn! Để tôi giới thiệu, đây là giám đốc của chúng tôi."],
      ["A", "您好，很高兴认识您。", "Nín hǎo, hěn gāoxìng rènshi nín.", "Chào ông, rất vui được gặp ông."],
      ["B", "可以看一下样品吗？", "Kěyǐ kàn yíxià yàngpǐn ma?", "Cho chúng tôi xem hàng mẫu được không?"],
      ["A", "当然，请看。", "Dāngrán, qǐng kàn.", "Tất nhiên, mời xem."],
      ["B", "质量很好，我们很满意。", "Zhìliàng hěn hǎo, wǒmen hěn mǎnyì.", "Chất lượng rất tốt, chúng tôi rất hài lòng."],
      ["A", "希望我们合作愉快！", "Xīwàng wǒmen hézuò yúkuài!", "Mong chúng ta hợp tác vui vẻ!"]
    ],
    meo: "Thêm 一下 (yíxià) sau động từ làm câu mềm, lịch sự hơn: 看一下 (xem qua), 介绍一下 (giới thiệu một chút), 等一下 (đợi một chút)."
  },
  {
    id: 15, chuong: 4, ten: "Gọi điện, hẹn lịch", tenZh: "打电话", hsk: "HSK 2–3",
    tu: [
      ["喂", "wéi", "alô"],
      ["打电话", "dǎ diànhuà", "gọi điện thoại"],
      ["有空", "yǒu kòng", "rảnh"],
      ["上午", "shàngwǔ", "buổi sáng"],
      ["约", "yuē", "hẹn"],
      ["发", "fā", "gửi"],
      ["消息", "xiāoxi", "tin nhắn, tin tức"],
      ["回电话", "huí diànhuà", "gọi lại"]
    ],
    cau: [
      ["喂，您好，请问是王经理吗？", "Wéi, nín hǎo, qǐngwèn shì Wáng jīnglǐ ma?", "Alô, xin chào, cho hỏi có phải giám đốc Vương không ạ?"],
      ["您明天下午有空吗？", "Nín míngtiān xiàwǔ yǒu kòng ma?", "Chiều mai ông có rảnh không?"],
      ["我们约在三点，可以吗？", "Wǒmen yuē zài sān diǎn, kěyǐ ma?", "Chúng ta hẹn lúc ba giờ, được không?"],
      ["他现在不在。", "Tā xiànzài bú zài.", "Bây giờ anh ấy không có ở đây."],
      ["我一会儿给您回电话。", "Wǒ yíhuìr gěi nín huí diànhuà.", "Lát nữa tôi gọi lại cho ông."],
      ["请把地址发给我。", "Qǐng bǎ dìzhǐ fā gěi wǒ.", "Xin gửi địa chỉ cho tôi."]
    ],
    hoiThoai: [
      ["A", "喂，您好，请问是王经理吗？", "Wéi, nín hǎo, qǐngwèn shì Wáng jīnglǐ ma?", "Alô, xin chào, có phải giám đốc Vương không ạ?"],
      ["B", "他现在不在。您是哪位？", "Tā xiànzài bú zài. Nín shì nǎ wèi?", "Ông ấy không có ở đây. Anh là ai ạ?"],
      ["A", "我是阿明。他明天下午有空吗？", "Wǒ shì Ā Míng. Tā míngtiān xiàwǔ yǒu kòng ma?", "Tôi là A Minh. Chiều mai ông ấy có rảnh không?"],
      ["B", "有，三点可以吗？", "Yǒu, sān diǎn kěyǐ ma?", "Có, ba giờ được không?"],
      ["A", "可以。请把地址发给我。", "Kěyǐ. Qǐng bǎ dìzhǐ fā gěi wǒ.", "Được. Chị gửi địa chỉ cho tôi nhé."],
      ["B", "好的，我一会儿发给您。", "Hǎo de, wǒ yíhuìr fā gěi nín.", "Vâng, lát nữa tôi gửi cho anh."]
    ],
    meo: "Nhấc máy nói 喂 (wéi – alô). Hỏi người gọi là ai một cách lịch sự: 您是哪位？ Trong công việc người Trung Quốc chủ yếu liên lạc qua WeChat: 加个微信吧 (jiā ge Wēixìn ba – kết bạn WeChat nhé)."
  },
  {
    id: 16, chuong: 4, ten: "Báo giá, đơn hàng", tenZh: "价格和订单", hsk: "HSK 3",
    tu: [
      ["价格", "jiàgé", "giá cả"],
      ["报价", "bàojià", "báo giá"],
      ["订单", "dìngdān", "đơn đặt hàng"],
      ["数量", "shùliàng", "số lượng"],
      ["发货", "fāhuò", "giao hàng, gửi hàng"],
      ["付款", "fùkuǎn", "thanh toán"],
      ["合同", "hétong", "hợp đồng"],
      ["优惠", "yōuhuì", "ưu đãi, giảm giá"]
    ],
    cau: [
      ["请给我报个价。", "Qǐng gěi wǒ bào ge jià.", "Xin báo giá cho tôi."],
      ["价格可以优惠一点吗？", "Jiàgé kěyǐ yōuhuì yìdiǎn ma?", "Giá có thể ưu đãi một chút không?"],
      ["最少订多少？", "Zuì shǎo dìng duōshao?", "Đặt tối thiểu bao nhiêu?"],
      ["什么时候发货？", "Shénme shíhou fāhuò?", "Khi nào giao hàng?"],
      ["我们先付百分之三十。", "Wǒmen xiān fù bǎi fēn zhī sānshí.", "Chúng tôi trả trước 30%."],
      ["下星期签合同。", "Xià xīngqī qiān hétong.", "Tuần sau ký hợp đồng."]
    ],
    hoiThoai: [
      ["A", "请给我报个价。", "Qǐng gěi wǒ bào ge jià.", "Anh báo giá giúp tôi."],
      ["B", "一个二十块，最少订五百个。", "Yí ge èrshí kuài, zuì shǎo dìng wǔbǎi ge.", "Hai mươi tệ một cái, đặt tối thiểu năm trăm cái."],
      ["A", "价格可以优惠一点吗？", "Jiàgé kěyǐ yōuhuì yìdiǎn ma?", "Giá có bớt được chút không?"],
      ["B", "订一千个，可以打九折。", "Dìng yìqiān ge, kěyǐ dǎ jiǔ zhé.", "Đặt một nghìn cái thì giảm 10%."],
      ["A", "好。什么时候发货？", "Hǎo. Shénme shíhou fāhuò?", "Được. Khi nào giao hàng?"],
      ["B", "付款以后七天发货。", "Fùkuǎn yǐhòu qī tiān fāhuò.", "Bảy ngày sau khi thanh toán sẽ giao hàng."]
    ],
    meo: "Chú ý cách nói giảm giá: 打九折 nghĩa là trả 90% (giảm 10%), 打八折 là giảm 20%. Phần trăm: 百分之 + số (百分之三十 = 30%)."
  },
  {
    id: 17, chuong: 4, ten: "Ở nơi làm việc", tenZh: "在公司", hsk: "HSK 2–3",
    tu: [
      ["上班", "shàngbān", "đi làm"],
      ["下班", "xiàbān", "tan làm"],
      ["加班", "jiābān", "tăng ca"],
      ["休息", "xiūxi", "nghỉ ngơi"],
      ["注意", "zhùyì", "chú ý"],
      ["安全", "ānquán", "an toàn"],
      ["问题", "wèntí", "vấn đề, câu hỏi"],
      ["明白", "míngbai", "hiểu rõ"],
      ["机器", "jīqì", "máy móc"]
    ],
    cau: [
      ["你几点上班？", "Nǐ jǐ diǎn shàngbān?", "Mấy giờ anh đi làm?"],
      ["今天要加班吗？", "Jīntiān yào jiābān ma?", "Hôm nay có phải tăng ca không?"],
      ["注意安全！", "Zhùyì ānquán!", "Chú ý an toàn!"],
      ["有问题吗？", "Yǒu wèntí ma?", "Có vấn đề gì không?"],
      ["我明白了。", "Wǒ míngbai le.", "Tôi hiểu rồi."],
      ["这台机器坏了。", "Zhè tái jīqì huài le.", "Cái máy này hỏng rồi."]
    ],
    hoiThoai: [
      ["A", "今天要加班吗？", "Jīntiān yào jiābān ma?", "Hôm nay có tăng ca không?"],
      ["B", "要，加班两个小时。", "Yào, jiābān liǎng ge xiǎoshí.", "Có, tăng ca hai tiếng."],
      ["A", "这台机器坏了。", "Zhè tái jīqì huài le.", "Cái máy này hỏng rồi."],
      ["B", "别着急，我叫工程师来看看。", "Bié zháojí, wǒ jiào gōngchéngshī lái kànkan.", "Đừng lo, tôi gọi kỹ sư đến xem."],
      ["A", "好，我明白了。", "Hǎo, wǒ míngbai le.", "Được, tôi hiểu rồi."],
      ["B", "注意安全！", "Zhùyì ānquán!", "Chú ý an toàn nhé!"]
    ],
    meo: "Động từ lặp lại cho nhẹ nhàng: 看看 (xem xem), 试试 (thử xem), 想想 (nghĩ xem). Lượng từ cho máy móc là 台 (tái): 一台机器, 一台电脑."
  },

  /* ---------------- CHƯƠNG 5 ---------------- */
  {
    id: 18, chuong: 5, ten: "Thời tiết, sở thích", tenZh: "天气和爱好", hsk: "HSK 2",
    tu: [
      ["天气", "tiānqì", "thời tiết"],
      ["冷", "lěng", "lạnh"],
      ["热", "rè", "nóng"],
      ["下雨", "xià yǔ", "mưa"],
      ["喜欢", "xǐhuan", "thích"],
      ["运动", "yùndòng", "thể thao, vận động"],
      ["足球", "zúqiú", "bóng đá"],
      ["电影", "diànyǐng", "phim"],
      ["周末", "zhōumò", "cuối tuần"]
    ],
    cau: [
      ["今天天气怎么样？", "Jīntiān tiānqì zěnmeyàng?", "Hôm nay thời tiết thế nào?"],
      ["今天很热。", "Jīntiān hěn rè.", "Hôm nay rất nóng."],
      ["明天会下雨吗？", "Míngtiān huì xià yǔ ma?", "Mai có mưa không?"],
      ["你喜欢做什么？", "Nǐ xǐhuan zuò shénme?", "Bạn thích làm gì?"],
      ["我喜欢踢足球。", "Wǒ xǐhuan tī zúqiú.", "Tôi thích đá bóng."],
      ["周末你常常做什么？", "Zhōumò nǐ chángcháng zuò shénme?", "Cuối tuần bạn thường làm gì?"]
    ],
    hoiThoai: [
      ["A", "今天天气怎么样？", "Jīntiān tiānqì zěnmeyàng?", "Hôm nay thời tiết thế nào?"],
      ["B", "很热，明天会下雨。", "Hěn rè, míngtiān huì xià yǔ.", "Rất nóng, mai sẽ mưa."],
      ["A", "周末你常常做什么？", "Zhōumò nǐ chángcháng zuò shénme?", "Cuối tuần anh thường làm gì?"],
      ["B", "我喜欢踢足球，你呢？", "Wǒ xǐhuan tī zúqiú, nǐ ne?", "Tôi thích đá bóng, còn anh?"],
      ["A", "我喜欢看电影。", "Wǒ xǐhuan kàn diànyǐng.", "Tôi thích xem phim."]
    ],
    meo: "Trợ từ 呢 (ne) cuối câu dùng để hỏi lại «còn bạn thì sao?»: 我很好，你呢？ Rất tiện để kéo dài cuộc nói chuyện."
  },
  {
    id: 19, chuong: 5, ten: "Cảm xúc, ý kiến", tenZh: "感觉和看法", hsk: "HSK 2–3",
    tu: [
      ["觉得", "juéde", "cảm thấy, cho rằng"],
      ["累", "lèi", "mệt"],
      ["开心", "kāixīn", "vui vẻ"],
      ["着急", "zháojí", "sốt ruột, lo"],
      ["同意", "tóngyì", "đồng ý"],
      ["可能", "kěnéng", "có thể, có lẽ"],
      ["当然", "dāngrán", "tất nhiên"],
      ["没问题", "méi wèntí", "không vấn đề gì"]
    ],
    cau: [
      ["我觉得这个很好。", "Wǒ juéde zhège hěn hǎo.", "Tôi thấy cái này rất tốt."],
      ["我今天有点儿累。", "Wǒ jīntiān yǒudiǎnr lèi.", "Hôm nay tôi hơi mệt."],
      ["别着急。", "Bié zháojí.", "Đừng sốt ruột."],
      ["我同意你的看法。", "Wǒ tóngyì nǐ de kànfǎ.", "Tôi đồng ý với ý kiến của bạn."],
      ["当然可以！", "Dāngrán kěyǐ!", "Tất nhiên là được!"],
      ["没问题！", "Méi wèntí!", "Không vấn đề gì!"]
    ],
    hoiThoai: [
      ["A", "你怎么了？", "Nǐ zěnme le?", "Anh sao thế?"],
      ["B", "我今天有点儿累。", "Wǒ jīntiān yǒudiǎnr lèi.", "Hôm nay tôi hơi mệt."],
      ["A", "这个计划你觉得怎么样？", "Zhège jìhuà nǐ juéde zěnmeyàng?", "Anh thấy kế hoạch này thế nào?"],
      ["B", "我觉得很好，我同意。", "Wǒ juéde hěn hǎo, wǒ tóngyì.", "Tôi thấy rất tốt, tôi đồng ý."],
      ["A", "明天能完成吗？", "Míngtiān néng wánchéng ma?", "Mai có xong được không?"],
      ["B", "没问题！", "Méi wèntí!", "Không vấn đề gì!"]
    ],
    meo: "有点儿 + tính từ diễn tả điều không như ý: 有点儿累 (hơi mệt), 有点儿贵 (hơi đắt). Muốn nói ý kiến của mình, mở đầu bằng 我觉得…"
  },
  {
    id: 20, chuong: 5, ten: "Kế hoạch, dự định", tenZh: "计划", hsk: "HSK 2–3",
    tu: [
      ["打算", "dǎsuan", "dự định"],
      ["想", "xiǎng", "muốn; nghĩ"],
      ["学习", "xuéxí", "học tập"],
      ["汉语", "Hànyǔ", "tiếng Hán, tiếng Trung"],
      ["汉字", "Hànzì", "chữ Hán"],
      ["明年", "míngnián", "năm sau"],
      ["一起", "yìqǐ", "cùng nhau"],
      ["难", "nán", "khó"]
    ],
    cau: [
      ["你打算什么时候去中国？", "Nǐ dǎsuan shénme shíhou qù Zhōngguó?", "Bạn định khi nào đi Trung Quốc?"],
      ["我想明年去上海。", "Wǒ xiǎng míngnián qù Shànghǎi.", "Tôi muốn năm sau đi Thượng Hải."],
      ["我在学习汉语。", "Wǒ zài xuéxí Hànyǔ.", "Tôi đang học tiếng Trung."],
      ["汉语难吗？", "Hànyǔ nán ma?", "Tiếng Trung có khó không?"],
      ["说汉语不太难。", "Shuō Hànyǔ bú tài nán.", "Nói tiếng Trung không khó lắm."],
      ["我们一起去吧！", "Wǒmen yìqǐ qù ba!", "Chúng ta cùng đi nhé!"]
    ],
    hoiThoai: [
      ["A", "你在学习汉语吗？", "Nǐ zài xuéxí Hànyǔ ma?", "Anh đang học tiếng Trung à?"],
      ["B", "对，我每天学二十分钟。", "Duì, wǒ měitiān xué èrshí fēnzhōng.", "Đúng, mỗi ngày tôi học hai mươi phút."],
      ["A", "汉语难吗？", "Hànyǔ nán ma?", "Tiếng Trung có khó không?"],
      ["B", "说汉语不太难，写汉字很难。", "Shuō Hànyǔ bú tài nán, xiě Hànzì hěn nán.", "Nói thì không khó lắm, viết chữ Hán mới khó."],
      ["A", "你打算什么时候去中国？", "Nǐ dǎsuan shénme shíhou qù Zhōngguó?", "Anh định khi nào đi Trung Quốc?"],
      ["B", "我想明年去上海。", "Wǒ xiǎng míngnián qù Shànghǎi.", "Tôi muốn năm sau đi Thượng Hải."],
      ["A", "我们一起去吧！", "Wǒmen yìqǐ qù ba!", "Mình cùng đi nhé!"]
    ],
    meo: "在 + động từ = đang làm gì: 我在学习 (tôi đang học). 吧 cuối câu là lời rủ rê, đề nghị: 我们走吧 (mình đi thôi)."
  },
  /* ---------------- CHƯƠNG 6 – Cuộc sống ở Trung Quốc (HSK 3) ---------------- */
  {
    id: 21, chuong: 6, ten: "Khám bệnh, mua thuốc", tenZh: "看病", hsk: "HSK 3",
    tu: [
      ["舒服", "shūfu", "dễ chịu, khỏe"], ["疼", "téng", "đau"], ["感冒", "gǎnmào", "cảm cúm"], ["发烧", "fāshāo", "sốt"],
      ["药", "yào", "thuốc"], ["药店", "yàodiàn", "hiệu thuốc"], ["休息", "xiūxi", "nghỉ ngơi"], ["检查", "jiǎnchá", "kiểm tra, khám"]
    ],
    cau: [
      ["你哪儿不舒服？", "Nǐ nǎr bù shūfu?", "Anh khó chịu ở đâu?"],
      ["我头疼，有点儿发烧。", "Wǒ tóu téng, yǒudiǎnr fāshāo.", "Tôi đau đầu, hơi sốt."],
      ["我感冒了。", "Wǒ gǎnmào le.", "Tôi bị cảm rồi."],
      ["附近有药店吗？", "Fùjìn yǒu yàodiàn ma?", "Gần đây có hiệu thuốc không?"],
      ["这个药一天吃几次？", "Zhège yào yì tiān chī jǐ cì?", "Thuốc này một ngày uống mấy lần?"],
      ["你应该多喝水，多休息。", "Nǐ yīnggāi duō hē shuǐ, duō xiūxi.", "Anh nên uống nhiều nước, nghỉ ngơi nhiều."]
    ],
    hoiThoai: [
      ["Bác sĩ", "你哪儿不舒服？", "Nǐ nǎr bù shūfu?", "Anh khó chịu ở đâu?"],
      ["Bệnh nhân", "我头疼，有点儿发烧。", "Wǒ tóu téng, yǒudiǎnr fāshāo.", "Tôi đau đầu, hơi sốt."],
      ["Bác sĩ", "什么时候开始的？", "Shénme shíhou kāishǐ de?", "Bắt đầu từ khi nào?"],
      ["Bệnh nhân", "昨天晚上。", "Zuótiān wǎnshang.", "Tối hôm qua."],
      ["Bác sĩ", "你感冒了。这个药一天吃三次。", "Nǐ gǎnmào le. Zhège yào yì tiān chī sān cì.", "Anh bị cảm rồi. Thuốc này một ngày uống ba lần."],
      ["Bệnh nhân", "好的，谢谢医生。", "Hǎo de, xièxie yīshēng.", "Vâng, cảm ơn bác sĩ."]
    ],
    meo: "Tiếng Trung nói «ăn thuốc»: 吃药 (chī yào). 一天吃三次 = một ngày uống ba lần. Ốm nặng, cấp cứu ở Trung Quốc gọi 120."
  },
  {
    id: 22, chuong: 6, ten: "Thuê nhà, sửa đồ", tenZh: "租房", hsk: "HSK 3",
    tu: [
      ["租", "zū", "thuê"], ["房子", "fángzi", "nhà, căn hộ"], ["房东", "fángdōng", "chủ nhà"], ["押金", "yājīn", "tiền đặt cọc"],
      ["套", "tào", "căn (lượng từ căn hộ)"], ["坏", "huài", "hỏng"], ["修", "xiū", "sửa"], ["厨房", "chúfáng", "nhà bếp"]
    ],
    cau: [
      ["我想租一套房子。", "Wǒ xiǎng zū yí tào fángzi.", "Tôi muốn thuê một căn hộ."],
      ["一个月多少钱？", "Yí ge yuè duōshao qián?", "Một tháng bao nhiêu tiền?"],
      ["押金要多少？", "Yājīn yào duōshao?", "Tiền cọc bao nhiêu?"],
      ["可以先看看房子吗？", "Kěyǐ xiān kànkan fángzi ma?", "Có thể xem nhà trước không?"],
      ["热水器坏了。", "Rèshuǐqì huài le.", "Bình nóng lạnh hỏng rồi."],
      ["什么时候能来修？", "Shénme shíhou néng lái xiū?", "Khi nào có thể đến sửa?"]
    ],
    hoiThoai: [
      ["Khách", "你好，我想租一套房子。", "Nǐ hǎo, wǒ xiǎng zū yí tào fángzi.", "Chào anh, tôi muốn thuê một căn hộ."],
      ["Chủ nhà", "你想租多大的？", "Nǐ xiǎng zū duō dà de?", "Anh muốn thuê căn rộng cỡ nào?"],
      ["Khách", "一室一厅就可以。", "Yí shì yì tīng jiù kěyǐ.", "Một phòng ngủ một phòng khách là được."],
      ["Chủ nhà", "这套一个月三千块，押金一个月。", "Zhè tào yí ge yuè sānqiān kuài, yājīn yí ge yuè.", "Căn này ba nghìn tệ một tháng, cọc một tháng."],
      ["Khách", "可以先看看房子吗？", "Kěyǐ xiān kànkan fángzi ma?", "Cho tôi xem nhà trước được không?"],
      ["Chủ nhà", "当然可以，我们现在去吧。", "Dāngrán kěyǐ, wǒmen xiànzài qù ba.", "Tất nhiên rồi, mình đi bây giờ nhé."]
    ],
    meo: "一室一厅 = một phòng ngủ, một phòng khách. Lượng từ cho căn hộ là 套 (tào). Khi đồ hỏng chỉ cần mẫu: tên đồ + 坏了."
  },
  {
    id: 23, chuong: 6, ten: "Ngân hàng, đổi tiền", tenZh: "在银行", hsk: "HSK 3",
    tu: [
      ["银行", "yínháng", "ngân hàng"], ["换钱", "huàn qián", "đổi tiền"], ["人民币", "rénmínbì", "nhân dân tệ"], ["美元", "Měiyuán", "đô la Mỹ"],
      ["越南盾", "Yuènán dùn", "đồng Việt Nam"], ["汇率", "huìlǜ", "tỉ giá"], ["现金", "xiànjīn", "tiền mặt"], ["取钱", "qǔ qián", "rút tiền"]
    ],
    cau: [
      ["我想换钱。", "Wǒ xiǎng huàn qián.", "Tôi muốn đổi tiền."],
      ["今天的汇率是多少？", "Jīntiān de huìlǜ shì duōshao?", "Tỉ giá hôm nay là bao nhiêu?"],
      ["我想把美元换成人民币。", "Wǒ xiǎng bǎ Měiyuán huànchéng rénmínbì.", "Tôi muốn đổi đô la Mỹ sang nhân dân tệ."],
      ["这儿可以取钱吗？", "Zhèr kěyǐ qǔ qián ma?", "Ở đây rút tiền được không?"],
      ["请在这儿签字。", "Qǐng zài zhèr qiānzì.", "Xin ký vào đây."],
      ["我要现金。", "Wǒ yào xiànjīn.", "Tôi lấy tiền mặt."]
    ],
    hoiThoai: [
      ["Nhân viên", "您好，您办什么业务？", "Nín hǎo, nín bàn shénme yèwù?", "Chào anh, anh cần làm giao dịch gì?"],
      ["Khách", "我想把美元换成人民币。", "Wǒ xiǎng bǎ Měiyuán huànchéng rénmínbì.", "Tôi muốn đổi đô la Mỹ sang nhân dân tệ."],
      ["Nhân viên", "换多少？", "Huàn duōshao?", "Đổi bao nhiêu ạ?"],
      ["Khách", "五百美元。今天的汇率是多少？", "Wǔbǎi Měiyuán. Jīntiān de huìlǜ shì duōshao?", "Năm trăm đô. Tỉ giá hôm nay bao nhiêu?"],
      ["Nhân viên", "汇率在这儿，您看一下。请给我您的护照。", "Huìlǜ zài zhèr, nín kàn yíxià. Qǐng gěi wǒ nín de hùzhào.", "Tỉ giá ở đây, anh xem nhé. Anh cho tôi hộ chiếu."],
      ["Khách", "好的，给您。", "Hǎo de, gěi nín.", "Vâng, đây ạ."]
    ],
    meo: "Mẫu 把 A 换成 B = đổi A thành B. Đổi tiền ở ngân hàng Trung Quốc cần mang hộ chiếu."
  },
  {
    id: 24, chuong: 6, ten: "Mua quần áo, đổi hàng", tenZh: "买衣服", hsk: "HSK 3",
    tu: [
      ["试", "shì", "thử"], ["合适", "héshì", "vừa, hợp"], ["号", "hào", "cỡ, size"], ["颜色", "yánsè", "màu sắc"],
      ["换", "huàn", "đổi"], ["退", "tuì", "trả lại"], ["衬衫", "chènshān", "áo sơ mi"], ["试衣间", "shìyījiān", "phòng thử đồ"]
    ],
    cau: [
      ["我可以试试吗？", "Wǒ kěyǐ shìshi ma?", "Tôi thử được không?"],
      ["有大一号的吗？", "Yǒu dà yí hào de ma?", "Có cỡ lớn hơn một số không?"],
      ["这件太小了，不合适。", "Zhè jiàn tài xiǎo le, bù héshì.", "Cái này nhỏ quá, không vừa."],
      ["有别的颜色吗？", "Yǒu bié de yánsè ma?", "Có màu khác không?"],
      ["可以换一件吗？", "Kěyǐ huàn yí jiàn ma?", "Đổi cái khác được không?"],
      ["这件衣服又好看又便宜。", "Zhè jiàn yīfu yòu hǎokàn yòu piányi.", "Bộ đồ này vừa đẹp vừa rẻ."]
    ],
    hoiThoai: [
      ["Khách", "这件衬衫我可以试试吗？", "Zhè jiàn chènshān wǒ kěyǐ shìshi ma?", "Tôi thử cái áo sơ mi này được không?"],
      ["Người bán", "可以，试衣间在那儿。", "Kěyǐ, shìyījiān zài nàr.", "Được, phòng thử đồ ở đằng kia."],
      ["Khách", "太小了，有大一号的吗？", "Tài xiǎo le, yǒu dà yí hào de ma?", "Nhỏ quá, có cỡ lớn hơn không?"],
      ["Người bán", "有，你试试这件。", "Yǒu, nǐ shìshi zhè jiàn.", "Có, anh thử cái này."],
      ["Khách", "这件很合适，又好看又便宜。", "Zhè jiàn hěn héshì, yòu hǎokàn yòu piányi.", "Cái này rất vừa, vừa đẹp vừa rẻ."],
      ["Người bán", "那就买这件吧！", "Nà jiù mǎi zhè jiàn ba!", "Vậy lấy cái này đi!"]
    ],
    meo: "又 A 又 B = vừa A vừa B. Lượng từ: 件 cho áo, 条 cho quần, váy; 双 cho giày, tất."
  },
  {
    id: 25, chuong: 6, ten: "Lễ Tết, tặng quà", tenZh: "过节", hsk: "HSK 3",
    tu: [
      ["春节", "Chūnjié", "Tết Nguyên đán"], ["中秋节", "Zhōngqiūjié", "Tết Trung thu"], ["礼物", "lǐwù", "quà"], ["送", "sòng", "tặng"],
      ["祝", "zhù", "chúc"], ["红包", "hóngbāo", "bao lì xì"], ["月饼", "yuèbing", "bánh trung thu"], ["新年", "xīnnián", "năm mới"]
    ],
    cau: [
      ["新年快乐！", "Xīnnián kuàilè!", "Chúc mừng năm mới!"],
      ["祝你身体健康，万事如意！", "Zhù nǐ shēntǐ jiànkāng, wànshì rúyì!", "Chúc anh mạnh khỏe, vạn sự như ý!"],
      ["这是送给你的礼物。", "Zhè shì sòng gěi nǐ de lǐwù.", "Đây là quà tặng anh."],
      ["中秋节我们一起吃月饼吧。", "Zhōngqiūjié wǒmen yìqǐ chī yuèbing ba.", "Trung thu mình cùng ăn bánh trung thu nhé."],
      ["春节你回家吗？", "Chūnjié nǐ huí jiā ma?", "Tết anh có về nhà không?"],
      ["祝你生日快乐！", "Zhù nǐ shēngrì kuàilè!", "Chúc mừng sinh nhật!"]
    ],
    hoiThoai: [
      ["A", "春节快乐！这是送给你的礼物。", "Chūnjié kuàilè! Zhè shì sòng gěi nǐ de lǐwù.", "Chúc mừng năm mới! Đây là quà tặng anh."],
      ["B", "谢谢！你太客气了。", "Xièxie! Nǐ tài kèqi le.", "Cảm ơn! Anh khách sáo quá."],
      ["A", "春节你回越南吗？", "Chūnjié nǐ huí Yuènán ma?", "Tết anh có về Việt Nam không?"],
      ["B", "回，我要跟家人一起过年。", "Huí, wǒ yào gēn jiārén yìqǐ guònián.", "Có, tôi sẽ ăn Tết cùng gia đình."],
      ["A", "祝你和家人身体健康，万事如意！", "Zhù nǐ hé jiārén shēntǐ jiànkāng, wànshì rúyì!", "Chúc anh và gia đình mạnh khỏe, vạn sự như ý!"],
      ["B", "谢谢，也祝你新年快乐！", "Xièxie, yě zhù nǐ xīnnián kuàilè!", "Cảm ơn, cũng chúc anh năm mới vui vẻ!"]
    ],
    meo: "Người Trung Quốc kiêng tặng đồng hồ treo tường (送钟 sòng zhōng đồng âm với 送终 – tiễn người mất) và số 4. Nhận quà bằng hai tay, thường không mở ngay trước mặt người tặng."
  },

  /* ---------------- CHƯƠNG 7 – Kể chuyện, bày tỏ (HSK 3) ---------------- */
  {
    id: 26, chuong: 7, ten: "Kể chuyện đã làm", tenZh: "说说经历", hsk: "HSK 3",
    tu: [
      ["过", "guo", "đã từng"], ["以前", "yǐqián", "trước đây"], ["第一次", "dì-yī cì", "lần đầu tiên"], ["去年", "qùnián", "năm ngoái"],
      ["已经", "yǐjīng", "đã"], ["还没", "hái méi", "vẫn chưa"], ["火锅", "huǒguō", "lẩu"], ["烤鸭", "kǎoyā", "vịt quay"]
    ],
    cau: [
      ["你去过中国吗？", "Nǐ qùguo Zhōngguó ma?", "Anh đã từng đến Trung Quốc chưa?"],
      ["我去过两次上海。", "Wǒ qùguo liǎng cì Shànghǎi.", "Tôi đã đến Thượng Hải hai lần."],
      ["我还没去过北京。", "Wǒ hái méi qùguo Běijīng.", "Tôi vẫn chưa đến Bắc Kinh."],
      ["昨天我们吃了火锅。", "Zuótiān wǒmen chīle huǒguō.", "Hôm qua chúng tôi đã ăn lẩu."],
      ["我第一次吃北京烤鸭。", "Wǒ dì-yī cì chī Běijīng kǎoyā.", "Lần đầu tiên tôi ăn vịt quay Bắc Kinh."],
      ["我已经学了三个月汉语了。", "Wǒ yǐjīng xuéle sān ge yuè Hànyǔ le.", "Tôi đã học tiếng Trung được ba tháng rồi."]
    ],
    hoiThoai: [
      ["A", "你去过中国吗？", "Nǐ qùguo Zhōngguó ma?", "Anh đến Trung Quốc bao giờ chưa?"],
      ["B", "去过，去年我去过广州。", "Qùguo, qùnián wǒ qùguo Guǎngzhōu.", "Rồi, năm ngoái tôi đã đến Quảng Châu."],
      ["A", "你觉得怎么样？", "Nǐ juéde zěnmeyàng?", "Anh thấy thế nào?"],
      ["B", "很好玩儿，我吃了很多好吃的。", "Hěn hǎowánr, wǒ chīle hěn duō hǎochī de.", "Rất vui, tôi đã ăn nhiều món ngon."],
      ["A", "你去过北京吗？", "Nǐ qùguo Běijīng ma?", "Anh đến Bắc Kinh chưa?"],
      ["B", "还没去过，我打算明年去。", "Hái méi qùguo, wǒ dǎsuan míngnián qù.", "Chưa, tôi định năm sau đi."]
    ],
    meo: "过 = đã từng (kể kinh nghiệm); 了 = việc đã xảy ra. Phủ định dùng 没 (没去过, 没吃), không dùng 不."
  },
  {
    id: 27, chuong: 7, ten: "So sánh, lựa chọn", tenZh: "比一比", hsk: "HSK 3",
    tu: [
      ["比", "bǐ", "so với, hơn"], ["更", "gèng", "càng, hơn nữa"], ["最", "zuì", "nhất"], ["一样", "yíyàng", "giống nhau"],
      ["还是", "háishi", "hay là"], ["选", "xuǎn", "chọn"], ["差不多", "chàbuduō", "xấp xỉ, gần như"], ["方便", "fāngbiàn", "tiện lợi"]
    ],
    cau: [
      ["坐高铁比坐飞机便宜。", "Zuò gāotiě bǐ zuò fēijī piányi.", "Đi tàu cao tốc rẻ hơn đi máy bay."],
      ["今天比昨天更热。", "Jīntiān bǐ zuótiān gèng rè.", "Hôm nay còn nóng hơn hôm qua."],
      ["这个没有那个好。", "Zhège méiyǒu nàge hǎo.", "Cái này không tốt bằng cái kia."],
      ["我们俩一样高。", "Wǒmen liǎ yíyàng gāo.", "Hai chúng tôi cao bằng nhau."],
      ["你喜欢喝茶还是喝咖啡？", "Nǐ xǐhuan hē chá háishi hē kāfēi?", "Anh thích uống trà hay cà phê?"],
      ["这个最好，我选这个。", "Zhège zuì hǎo, wǒ xuǎn zhège.", "Cái này tốt nhất, tôi chọn cái này."]
    ],
    hoiThoai: [
      ["A", "去上海，坐高铁还是坐飞机？", "Qù Shànghǎi, zuò gāotiě háishi zuò fēijī?", "Đi Thượng Hải, đi tàu cao tốc hay máy bay?"],
      ["B", "坐飞机比坐高铁快。", "Zuò fēijī bǐ zuò gāotiě kuài.", "Đi máy bay nhanh hơn tàu cao tốc."],
      ["A", "可是高铁比飞机便宜，也更方便。", "Kěshì gāotiě bǐ fēijī piányi, yě gèng fāngbiàn.", "Nhưng tàu cao tốc rẻ hơn, lại tiện hơn."],
      ["B", "时间差不多吗？", "Shíjiān chàbuduō ma?", "Thời gian có xấp xỉ không?"],
      ["A", "差不多，我们坐高铁吧。", "Chàbuduō, wǒmen zuò gāotiě ba.", "Xấp xỉ, mình đi tàu cao tốc nhé."]
    ],
    meo: "A 比 B + tính từ (A hơn B). Sau 比 không dùng 很: nói 比他高, không nói 比他很高. 还是 dùng trong câu hỏi lựa chọn; câu kể dùng 或者."
  },
  {
    id: 28, chuong: 7, ten: "Kế hoạch học tập", tenZh: "学习计划", hsk: "HSK 3",
    tu: [
      ["计划", "jìhuà", "kế hoạch"], ["复习", "fùxí", "ôn tập"], ["练习", "liànxí", "luyện tập"], ["生词", "shēngcí", "từ mới"],
      ["句子", "jùzi", "câu"], ["把", "bǎ", "(đưa tân ngữ lên trước động từ)"], ["记住", "jìzhù", "nhớ kỹ"], ["水平", "shuǐpíng", "trình độ"]
    ],
    cau: [
      ["我每天复习二十个生词。", "Wǒ měitiān fùxí èrshí ge shēngcí.", "Mỗi ngày tôi ôn hai mươi từ mới."],
      ["请把这个句子读一遍。", "Qǐng bǎ zhège jùzi dú yí biàn.", "Xin đọc câu này một lượt."],
      ["我把作业做完了。", "Wǒ bǎ zuòyè zuòwán le.", "Tôi làm xong bài tập rồi."],
      ["你有什么学习计划？", "Nǐ yǒu shénme xuéxí jìhuà?", "Anh có kế hoạch học tập gì?"],
      ["我想提高我的汉语水平。", "Wǒ xiǎng tígāo wǒ de Hànyǔ shuǐpíng.", "Tôi muốn nâng cao trình độ tiếng Trung."],
      ["多听多说，就能记住。", "Duō tīng duō shuō, jiù néng jìzhù.", "Nghe nhiều nói nhiều thì sẽ nhớ."]
    ],
    hoiThoai: [
      ["A", "你有什么学习计划？", "Nǐ yǒu shénme xuéxí jìhuà?", "Anh có kế hoạch học gì?"],
      ["B", "我想三个月以后考HSK三级。", "Wǒ xiǎng sān ge yuè yǐhòu kǎo HSK sān jí.", "Tôi muốn ba tháng nữa thi HSK cấp 3."],
      ["A", "你每天怎么学？", "Nǐ měitiān zěnme xué?", "Mỗi ngày anh học thế nào?"],
      ["B", "每天学二十分钟，复习生词，练习说话。", "Měitiān xué èrshí fēnzhōng, fùxí shēngcí, liànxí shuōhuà.", "Mỗi ngày học hai mươi phút, ôn từ mới, luyện nói."],
      ["A", "别忘了把生词写在本子上。", "Bié wàngle bǎ shēngcí xiě zài běnzi shang.", "Đừng quên viết từ mới vào vở nhé."],
      ["B", "好主意！", "Hǎo zhǔyi!", "Ý hay đấy!"]
    ],
    meo: "Câu 把: chủ ngữ + 把 + tân ngữ + động từ + phần thêm (完, 在…, 给…): 我把作业做完了. Động từ sau 把 không đứng một mình."
  },
  {
    id: 29, chuong: 7, ten: "Họp, báo cáo công việc", tenZh: "开会", hsk: "HSK 3",
    tu: [
      ["开会", "kāihuì", "họp"], ["会议室", "huìyìshì", "phòng họp"], ["报告", "bàogào", "báo cáo"], ["讨论", "tǎolùn", "thảo luận"],
      ["意见", "yìjiàn", "ý kiến"], ["同意", "tóngyì", "đồng ý"], ["完成", "wánchéng", "hoàn thành"], ["紧", "jǐn", "gấp, chặt"]
    ],
    cau: [
      ["下午两点在会议室开会。", "Xiàwǔ liǎng diǎn zài huìyìshì kāihuì.", "Hai giờ chiều họp ở phòng họp."],
      ["今天我们讨论新的计划。", "Jīntiān wǒmen tǎolùn xīn de jìhuà.", "Hôm nay chúng ta thảo luận kế hoạch mới."],
      ["大家有什么意见？", "Dàjiā yǒu shénme yìjiàn?", "Mọi người có ý kiến gì không?"],
      ["我同意这个计划。", "Wǒ tóngyì zhège jìhuà.", "Tôi đồng ý kế hoạch này."],
      ["这个工作什么时候能完成？", "Zhège gōngzuò shénme shíhou néng wánchéng?", "Việc này khi nào có thể hoàn thành?"],
      ["我下星期把报告发给您。", "Wǒ xià xīngqī bǎ bàogào fā gěi nín.", "Tuần sau tôi gửi báo cáo cho ông."]
    ],
    hoiThoai: [
      ["Giám đốc", "今天我们讨论新的计划。大家有什么意见？", "Jīntiān wǒmen tǎolùn xīn de jìhuà. Dàjiā yǒu shénme yìjiàn?", "Hôm nay ta thảo luận kế hoạch mới. Mọi người có ý kiến gì?"],
      ["A", "我同意这个计划，可是时间有点儿紧。", "Wǒ tóngyì zhège jìhuà, kěshì shíjiān yǒudiǎnr jǐn.", "Tôi đồng ý kế hoạch, nhưng thời gian hơi gấp."],
      ["Giám đốc", "这个工作什么时候能完成？", "Zhège gōngzuò shénme shíhou néng wánchéng?", "Việc này khi nào xong được?"],
      ["A", "下个月十号以前能完成。", "Xià ge yuè shí hào yǐqián néng wánchéng.", "Trước ngày 10 tháng sau có thể xong."],
      ["Giám đốc", "好，请把报告发给我。", "Hǎo, qǐng bǎ bàogào fā gěi wǒ.", "Được, gửi báo cáo cho tôi nhé."],
      ["A", "没问题，我明天发给您。", "Méi wèntí, wǒ míngtiān fā gěi nín.", "Không vấn đề gì, mai tôi gửi ông."]
    ],
    meo: "Mốc thời gian + 以前 = trước mốc đó (十号以前: trước ngày 10). Trong cuộc họp nên dùng 您 với cấp trên và đối tác."
  },
  {
    id: 30, chuong: 7, ten: "Phỏng vấn, giới thiệu năng lực", tenZh: "面试", hsk: "HSK 3",
    tu: [
      ["面试", "miànshì", "phỏng vấn"], ["经验", "jīngyàn", "kinh nghiệm"], ["能力", "nénglì", "năng lực"], ["负责", "fùzé", "phụ trách"],
      ["毕业", "bìyè", "tốt nghiệp"], ["专业", "zhuānyè", "chuyên ngành"], ["优点", "yōudiǎn", "ưu điểm"], ["销售", "xiāoshòu", "bán hàng, kinh doanh"]
    ],
    cau: [
      ["请你介绍一下自己。", "Qǐng nǐ jièshào yíxià zìjǐ.", "Mời anh giới thiệu về bản thân."],
      ["我大学毕业已经十年了。", "Wǒ dàxué bìyè yǐjīng shí nián le.", "Tôi tốt nghiệp đại học đã mười năm."],
      ["我有五年的工作经验。", "Wǒ yǒu wǔ nián de gōngzuò jīngyàn.", "Tôi có năm năm kinh nghiệm làm việc."],
      ["我以前负责销售。", "Wǒ yǐqián fùzé xiāoshòu.", "Trước đây tôi phụ trách bán hàng."],
      ["我的优点是认真、负责。", "Wǒ de yōudiǎn shì rènzhēn, fùzé.", "Ưu điểm của tôi là chăm chỉ, có trách nhiệm."],
      ["你为什么想来我们公司？", "Nǐ wèishénme xiǎng lái wǒmen gōngsī?", "Vì sao anh muốn đến công ty chúng tôi?"]
    ],
    hoiThoai: [
      ["Nhà tuyển dụng", "请你介绍一下自己。", "Qǐng nǐ jièshào yíxià zìjǐ.", "Mời anh giới thiệu bản thân."],
      ["Ứng viên", "我叫阮文明，我有五年的工作经验。", "Wǒ jiào Ruǎn Wénmíng, wǒ yǒu wǔ nián de gōngzuò jīngyàn.", "Tôi là Nguyễn Văn Minh, có năm năm kinh nghiệm."],
      ["Nhà tuyển dụng", "你以前负责什么工作？", "Nǐ yǐqián fùzé shénme gōngzuò?", "Trước đây anh phụ trách việc gì?"],
      ["Ứng viên", "我以前负责销售，也会说一点儿汉语。", "Wǒ yǐqián fùzé xiāoshòu, yě huì shuō yìdiǎnr Hànyǔ.", "Trước đây tôi phụ trách bán hàng, cũng biết nói chút tiếng Trung."],
      ["Nhà tuyển dụng", "你为什么想来我们公司？", "Nǐ wèishénme xiǎng lái wǒmen gōngsī?", "Vì sao anh muốn vào công ty chúng tôi?"],
      ["Ứng viên", "因为你们公司很有名，我想在这儿学习和发展。", "Yīnwèi nǐmen gōngsī hěn yǒumíng, wǒ xiǎng zài zhèr xuéxí hé fāzhǎn.", "Vì công ty rất nổi tiếng, tôi muốn học hỏi và phát triển ở đây."]
    ],
    meo: "Kinh nghiệm: 有 + số năm + 的 + 工作经验. Muốn nhấn mạnh thời gian, nơi chốn của việc đã xảy ra dùng 是…的: 我是去年来的 (tôi đến từ năm ngoái)."
  }

];
