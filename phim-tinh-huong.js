/* =====================================================================
   12 PHIM TÌNH HUỐNG – kịch bản (hoạt hình vẽ trong app, giọng Gemini)
   ---------------------------------------------------------------------
   Mỗi phim: canh (bối cảnh), bien (chữ trên biển hiệu), nv (nhân vật), cau (lời thoại).
   Nhân vật: ma, ten, gioi ("nam"/"nu"), ao (màu áo), toc ("ngan"/"dai"/"bui"/"hoi"),
             giong (tên giọng Gemini), phong (cách nói – tiếng Anh cho Gemini), vt ("trai"/"phai").
   Lời thoại: [mã nhân vật, "chữ Hán", "pinyin", "nghĩa tiếng Việt"]
   ===================================================================== */
const NV_HAO = { ma: "hao", ten: "Anh Hảo", gioi: "nam", ao: "#3f7f74", toc: "ngan", giong: "Puck", phong: "a friendly Vietnamese man who speaks clear, natural everyday Mandarin", vt: "trai" };

const PHIM_TH = [
  {
    id: "tra-sua", nhom: "Ăn uống – mua sắm", ten: "Gọi trà sữa", tenZh: "点奶茶", hsk: "HSK 1", canh: "quay", mau: "#f6d6c8", bien: "奶茶",
    nv: [NV_HAO, { ma: "nv", ten: "Nhân viên", gioi: "nu", ao: "#e07a5f", toc: "dai", giong: "Leda", phong: "a cheerful young bubble tea shop assistant", vt: "phai" }],
    cau: [
      ["nv", "欢迎光临！您要喝点儿什么？", "Huānyíng guānglín! Nín yào hē diǎnr shénme?", "Chào mừng quý khách! Anh muốn uống gì ạ?"],
      ["hao", "我要一杯珍珠奶茶。", "Wǒ yào yì bēi zhēnzhū nǎichá.", "Cho tôi một cốc trà sữa trân châu."],
      ["nv", "要大杯还是中杯？", "Yào dà bēi háishi zhōng bēi?", "Cốc lớn hay cốc vừa ạ?"],
      ["hao", "大杯，少冰，少糖。", "Dà bēi, shǎo bīng, shǎo táng.", "Cốc lớn, ít đá, ít đường."],
      ["nv", "好的，十八块。扫码还是现金？", "Hǎo de, shíbā kuài. Sǎo mǎ háishi xiànjīn?", "Vâng, mười tám tệ. Quét mã hay tiền mặt ạ?"],
      ["hao", "扫码吧。", "Sǎo mǎ ba.", "Quét mã nhé."],
      ["nv", "好了，请稍等。", "Hǎo le, qǐng shāo děng.", "Xong rồi, anh đợi một chút ạ."],
      ["hao", "谢谢！", "Xièxie!", "Cảm ơn!"]
    ],
    meo: "少冰 = ít đá, 去冰 = không đá; 少糖 = ít đường, 无糖 = không đường. 扫码 (quét mã) là cách trả tiền phổ biến nhất ở Trung Quốc."
  },
  {
    id: "hang-xom", nhom: "Đời sống – gia đình", ten: "Chào hàng xóm mới", tenZh: "新邻居", hsk: "HSK 1", canh: "hanh-lang", mau: "#e9e2d0", bien: "302",
    nv: [NV_HAO, { ma: "hx", ten: "Chị Trương", gioi: "nu", ao: "#c9a45c", toc: "bui", giong: "Sulafat", phong: "a warm, kind neighbour in her thirties", vt: "phai" }],
    cau: [
      ["hx", "你好！你是新搬来的吗？", "Nǐ hǎo! Nǐ shì xīn bān lái de ma?", "Chào anh! Anh mới chuyển đến à?"],
      ["hao", "是的，我住在三零二。我叫阿好，是越南人。", "Shì de, wǒ zhù zài sān líng èr. Wǒ jiào Ā Hǎo, shì Yuènán rén.", "Vâng, tôi ở phòng 302. Tôi tên A Hảo, người Việt Nam."],
      ["hx", "欢迎欢迎！我姓张，住在你对面。", "Huānyíng huānyíng! Wǒ xìng Zhāng, zhù zài nǐ duìmiàn.", "Chào mừng anh! Tôi họ Trương, ở đối diện nhà anh."],
      ["hao", "张姐好！请问附近有超市吗？", "Zhāng jiě hǎo! Qǐngwèn fùjìn yǒu chāoshì ma?", "Chào chị Trương! Cho hỏi gần đây có siêu thị không?"],
      ["hx", "有，出门往左走五分钟就到了。", "Yǒu, chū mén wǎng zuǒ zǒu wǔ fēnzhōng jiù dào le.", "Có, ra cửa rẽ trái đi năm phút là tới."],
      ["hao", "太好了，谢谢你！", "Tài hǎo le, xièxie nǐ!", "Tốt quá, cảm ơn chị!"],
      ["hx", "不客气，有什么事就来找我。", "Bú kèqi, yǒu shénme shì jiù lái zhǎo wǒ.", "Không có gì, có việc gì cứ sang tìm tôi."],
      ["hao", "好的，以后请多关照！", "Hǎo de, yǐhòu qǐng duō guānzhào!", "Vâng, sau này mong chị giúp đỡ!"]
    ],
    meo: "Gọi người lớn hơn mình một chút: họ + 姐 (chị) hoặc họ + 哥 (anh): 张姐, 王哥. Số phòng đọc từng số: 302 = 三零二."
  },
  {
    id: "goi-xe", nhom: "Đi lại – du lịch", ten: "Gọi xe Didi", tenZh: "打车", hsk: "HSK 2", canh: "xe", mau: "#d9e4e8", bien: "滴滴",
    nv: [NV_HAO, { ma: "tx", ten: "Tài xế", gioi: "nam", ao: "#5b6c8f", toc: "ngan", giong: "Orus", phong: "a relaxed, talkative middle-aged Beijing taxi driver", vt: "phai" }],
    cau: [
      ["tx", "你好，是尾号八八六六吗？", "Nǐ hǎo, shì wěihào bā bā liù liù ma?", "Chào anh, có phải số đuôi 8866 không?"],
      ["hao", "对，去北京南站。", "Duì, qù Běijīng Nánzhàn.", "Đúng rồi, đi ga Bắc Kinh Nam."],
      ["tx", "好的，请系好安全带。", "Hǎo de, qǐng jìhǎo ānquándài.", "Vâng, anh thắt dây an toàn nhé."],
      ["hao", "师傅，大概要多长时间？", "Shīfu, dàgài yào duō cháng shíjiān?", "Bác tài, khoảng bao lâu ạ?"],
      ["tx", "不堵车的话，二十分钟。", "Bù dǔchē de huà, èrshí fēnzhōng.", "Nếu không tắc đường thì hai mươi phút."],
      ["hao", "我有点儿着急，可以快一点儿吗？", "Wǒ yǒudiǎnr zháojí, kěyǐ kuài yìdiǎnr ma?", "Tôi hơi vội, đi nhanh một chút được không?"],
      ["tx", "没问题，我走高架。", "Méi wèntí, wǒ zǒu gāojià.", "Không vấn đề, tôi đi đường trên cao."],
      ["tx", "到了，在手机上付钱就行。", "Dào le, zài shǒujī shang fù qián jiù xíng.", "Đến rồi, anh trả tiền trên điện thoại là được."]
    ],
    meo: "Gọi xe qua app 滴滴 (Dīdī), tài xế thường hỏi 尾号 (4 số cuối điện thoại) để xác nhận khách. …的话 = nếu…"
  },
  {
    id: "tra-gia", nhom: "Ăn uống – mua sắm", ten: "Trả giá ở chợ", tenZh: "砍价", hsk: "HSK 2", canh: "cho", mau: "#f3e3b5", bien: "水果",
    nv: [NV_HAO, { ma: "ban", ten: "Cô bán hoa quả", gioi: "nu", ao: "#a8443a", toc: "hoi", giong: "Gacrux", phong: "a lively, loud older market vendor who loves bargaining", vt: "phai" }],
    cau: [
      ["ban", "来看看，新鲜的水果，又甜又便宜！", "Lái kànkan, xīnxiān de shuǐguǒ, yòu tián yòu piányi!", "Lại xem đi, hoa quả tươi, vừa ngọt vừa rẻ!"],
      ["hao", "这个芒果怎么卖？", "Zhège mángguǒ zěnme mài?", "Xoài này bán thế nào ạ?"],
      ["ban", "十五块一斤。", "Shíwǔ kuài yì jīn.", "Mười lăm tệ một cân."],
      ["hao", "太贵了，十块行不行？", "Tài guì le, shí kuài xíng bu xíng?", "Đắt quá, mười tệ được không?"],
      ["ban", "十块不行，最少十二。", "Shí kuài bù xíng, zuì shǎo shí'èr.", "Mười tệ không được, ít nhất mười hai."],
      ["hao", "我买三斤，三十块，好吗？", "Wǒ mǎi sān jīn, sānshí kuài, hǎo ma?", "Tôi mua ba cân, ba mươi tệ, được không?"],
      ["ban", "好吧好吧，给你！", "Hǎo ba hǎo ba, gěi nǐ!", "Thôi được rồi, của anh đây!"],
      ["hao", "谢谢阿姨！", "Xièxie āyí!", "Cảm ơn cô!"]
    ],
    meo: "Ở Trung Quốc 一斤 = 500 gam (nửa ký). Hỏi giá: …怎么卖？ Trả giá: …行不行？ Gọi phụ nữ lớn tuổi bán hàng là 阿姨."
  },
  {
    id: "an-lau", nhom: "Ăn uống – mua sắm", ten: "Ăn lẩu với bạn", tenZh: "吃火锅", hsk: "HSK 2", canh: "ban-an", mau: "#f1d2c3", bien: "火锅",
    nv: [NV_HAO, { ma: "pv", ten: "Phục vụ", gioi: "nam", ao: "#a8443a", toc: "ngan", giong: "Achird", phong: "a quick, polite young hotpot restaurant waiter", vt: "phai" }, { ma: "vuong", ten: "Tiểu Vương", gioi: "nam", ao: "#c9a45c", toc: "hoi", giong: "Charon", phong: "a cheerful Chinese friend who loves spicy food", vt: "giua" }],
    cau: [
      ["pv", "几位？有预订吗？", "Jǐ wèi? Yǒu yùdìng ma?", "Mấy người ạ? Có đặt bàn trước không?"],
      ["hao", "两位，没有预订。", "Liǎng wèi, méiyǒu yùdìng.", "Hai người, không đặt trước."],
      ["pv", "这边请。要辣锅还是清汤锅？", "Zhèbiān qǐng. Yào là guō háishi qīngtāng guō?", "Mời bên này. Lẩu cay hay lẩu nước trong ạ?"],
      ["vuong", "要鸳鸯锅吧，一半辣一半不辣。", "Yào yuānyang guō ba, yíbàn là yíbàn bú là.", "Lấy lẩu uyên ương đi, nửa cay nửa không cay."],
      ["hao", "好主意！再来一盘牛肉和一盘青菜。", "Hǎo zhǔyi! Zài lái yì pán niúròu hé yì pán qīngcài.", "Ý hay! Thêm một đĩa thịt bò và một đĩa rau xanh."],
      ["pv", "喝点儿什么？", "Hē diǎnr shénme?", "Uống gì ạ?"],
      ["vuong", "两瓶啤酒，要冰的。", "Liǎng píng píjiǔ, yào bīng de.", "Hai chai bia, lấy bia lạnh."],
      ["hao", "来，干杯！", "Lái, gānbēi!", "Nào, cạn ly!"]
    ],
    meo: "鸳鸯锅 (lẩu uyên ương) là nồi chia hai ngăn cay và không cay. 再来一… = thêm một… Gọi món nhanh: 来 + số + lượng từ + món."
  },
  {
    id: "ve-tau", nhom: "Đi lại – du lịch", ten: "Mua vé tàu cao tốc", tenZh: "买高铁票", hsk: "HSK 2", canh: "quay", mau: "#dfe8ef", bien: "高铁站",
    nv: [NV_HAO, { ma: "nv", ten: "Nhân viên bán vé", gioi: "nu", ao: "#3d5a80", toc: "bui", giong: "Kore", phong: "a clear, professional railway ticket officer", vt: "phai" }],
    cau: [
      ["nv", "您好，去哪儿？", "Nín hǎo, qù nǎr?", "Chào anh, đi đâu ạ?"],
      ["hao", "我要一张去上海的票，今天下午的。", "Wǒ yào yì zhāng qù Shànghǎi de piào, jīntiān xiàwǔ de.", "Cho tôi một vé đi Thượng Hải, chiều nay."],
      ["nv", "下午三点的二等座，可以吗？", "Xiàwǔ sān diǎn de èrděngzuò, kěyǐ ma?", "Ghế hạng hai chuyến ba giờ chiều được không ạ?"],
      ["hao", "可以。有靠窗的座位吗？", "Kěyǐ. Yǒu kào chuāng de zuòwèi ma?", "Được. Có ghế cạnh cửa sổ không?"],
      ["nv", "有，请给我您的护照。", "Yǒu, qǐng gěi wǒ nín de hùzhào.", "Có, anh cho tôi xin hộ chiếu."],
      ["hao", "给您。在哪个站台上车？", "Gěi nín. Zài nǎge zhàntái shàng chē?", "Đây ạ. Lên tàu ở sân ga nào?"],
      ["nv", "十二号站台，请提前二十分钟检票。", "Shí'èr hào zhàntái, qǐng tíqián èrshí fēnzhōng jiǎnpiào.", "Sân ga số 12, anh soát vé trước hai mươi phút nhé."],
      ["hao", "好的，谢谢！", "Hǎo de, xièxie!", "Vâng, cảm ơn!"]
    ],
    meo: "二等座 = ghế hạng hai (rẻ nhất), 一等座 = hạng nhất. 靠窗 = cạnh cửa sổ, 靠过道 = cạnh lối đi. 检票 = soát vé."
  },
  {
    id: "doi-tac", nhom: "Công việc", ten: "Gặp đối tác lần đầu", tenZh: "初次见面", hsk: "HSK 2–3", canh: "van-phong", mau: "#e6e1d6", bien: "华美公司",
    nv: [NV_HAO, { ma: "vuong", ten: "Giám đốc Vương", gioi: "nam", ao: "#2f3e46", toc: "ngan", giong: "Schedar", phong: "a confident, warm Chinese company director in his fifties", vt: "phai" }],
    cau: [
      ["vuong", "欢迎欢迎！路上辛苦了。", "Huānyíng huānyíng! Lùshang xīnkǔ le.", "Chào mừng anh! Đi đường vất vả rồi."],
      ["hao", "王总好！不辛苦。这是我的名片。", "Wáng zǒng hǎo! Bù xīnkǔ. Zhè shì wǒ de míngpiàn.", "Chào giám đốc Vương! Không vất vả ạ. Đây là danh thiếp của tôi."],
      ["vuong", "谢谢。请坐，喝茶还是咖啡？", "Xièxie. Qǐng zuò, hē chá háishi kāfēi?", "Cảm ơn. Mời ngồi, anh uống trà hay cà phê?"],
      ["hao", "喝茶吧，谢谢。", "Hē chá ba, xièxie.", "Trà ạ, cảm ơn."],
      ["vuong", "你的汉语说得真好！", "Nǐ de Hànyǔ shuō de zhēn hǎo!", "Anh nói tiếng Trung giỏi thật!"],
      ["hao", "哪里哪里，我还在学习。", "Nǎlǐ nǎlǐ, wǒ hái zài xuéxí.", "Đâu có, tôi vẫn đang học."],
      ["vuong", "那我们开始吧，先看看样品。", "Nà wǒmen kāishǐ ba, xiān kànkan yàngpǐn.", "Vậy mình bắt đầu nhé, xem hàng mẫu trước."],
      ["hao", "好的，希望我们合作愉快！", "Hǎo de, xīwàng wǒmen hézuò yúkuài!", "Vâng, mong chúng ta hợp tác vui vẻ!"]
    ],
    meo: "Gọi giám đốc: họ + 总 (王总, 李总). Khi được khen, người Trung Quốc đáp khiêm tốn: 哪里哪里 (đâu có, đâu có)."
  },
  {
    id: "hen-lich", nhom: "Công việc", ten: "Gọi điện hẹn lịch", tenZh: "电话约时间", hsk: "HSK 3", canh: "van-phong", mau: "#dde6e0", bien: "电话",
    nv: [NV_HAO, { ma: "tran", ten: "Thư ký Tiểu Trần", gioi: "nu", ao: "#6d597a", toc: "dai", giong: "Despina", phong: "a polite, efficient young company secretary on the phone", vt: "phai" }],
    cau: [
      ["tran", "喂，您好，这里是华美公司。", "Wéi, nín hǎo, zhèlǐ shì Huáměi gōngsī.", "Alô, xin chào, công ty Hoa Mỹ xin nghe."],
      ["hao", "您好，我是越南的阿好，我找王经理。", "Nín hǎo, wǒ shì Yuènán de Ā Hǎo, wǒ zhǎo Wáng jīnglǐ.", "Xin chào, tôi là A Hảo ở Việt Nam, tôi muốn gặp giám đốc Vương."],
      ["tran", "王经理在开会，您有什么事？", "Wáng jīnglǐ zài kāihuì, nín yǒu shénme shì?", "Giám đốc Vương đang họp, anh có việc gì ạ?"],
      ["hao", "我想约他下星期见面，谈一下合同。", "Wǒ xiǎng yuē tā xià xīngqī jiànmiàn, tán yíxià hétong.", "Tôi muốn hẹn gặp ông ấy tuần sau, bàn về hợp đồng."],
      ["tran", "下星期三上午十点，怎么样？", "Xià xīngqīsān shàngwǔ shí diǎn, zěnmeyàng?", "Mười giờ sáng thứ tư tuần sau, được không ạ?"],
      ["hao", "星期三上午我有事，下午可以吗？", "Xīngqīsān shàngwǔ wǒ yǒu shì, xiàwǔ kěyǐ ma?", "Sáng thứ tư tôi bận, buổi chiều được không?"],
      ["tran", "可以，下午两点半。我把地址发到您的微信上。", "Kěyǐ, xiàwǔ liǎng diǎn bàn. Wǒ bǎ dìzhǐ fā dào nín de Wēixìn shang.", "Được ạ, hai giờ rưỡi chiều. Tôi gửi địa chỉ qua WeChat cho anh."],
      ["hao", "太好了，麻烦你了！", "Tài hǎo le, máfan nǐ le!", "Tốt quá, phiền chị rồi!"]
    ],
    meo: "麻烦你了 = phiền anh/chị rồi – câu cảm ơn lịch sự khi nhờ việc. 我找… = tôi muốn gặp/tìm… (khi gọi điện)."
  },
  {
    id: "sua-dien-thoai", nhom: "Đời sống – gia đình", ten: "Sửa điện thoại", tenZh: "修手机", hsk: "HSK 3", canh: "quay", mau: "#e3e0ef", bien: "手机维修",
    nv: [NV_HAO, { ma: "tho", ten: "Thợ sửa", gioi: "nam", ao: "#4a4e69", toc: "hoi", giong: "Fenrir", phong: "an energetic young phone repair technician", vt: "phai" }],
    cau: [
      ["hao", "师傅，我的手机屏幕摔坏了。", "Shīfu, wǒ de shǒujī píngmù shuāi huài le.", "Anh thợ ơi, màn hình điện thoại tôi bị rơi vỡ rồi."],
      ["tho", "我看看……要换一个新屏幕。", "Wǒ kànkan…… yào huàn yí ge xīn píngmù.", "Để tôi xem… phải thay màn hình mới."],
      ["hao", "换屏幕要多少钱？", "Huàn píngmù yào duōshao qián?", "Thay màn hình hết bao nhiêu tiền?"],
      ["tho", "原装的六百，普通的三百。", "Yuánzhuāng de liùbǎi, pǔtōng de sānbǎi.", "Hàng chính hãng sáu trăm, loại thường ba trăm."],
      ["hao", "换原装的吧。要多长时间？", "Huàn yuánzhuāng de ba. Yào duō cháng shíjiān?", "Thay hàng chính hãng nhé. Mất bao lâu?"],
      ["tho", "一个小时左右，你可以先去逛逛。", "Yí ge xiǎoshí zuǒyòu, nǐ kěyǐ xiān qù guàngguang.", "Khoảng một tiếng, anh cứ đi dạo một vòng đã."],
      ["hao", "好，里面的照片不会丢吧？", "Hǎo, lǐmiàn de zhàopiàn bú huì diū ba?", "Được, ảnh bên trong không bị mất chứ?"],
      ["tho", "放心，不会的。", "Fàngxīn, bú huì de.", "Yên tâm, không mất đâu."]
    ],
    meo: "摔坏了 = rơi hỏng; 原装 = chính hãng. Số + 左右 = khoảng: 一个小时左右 (khoảng một tiếng)."
  },
  {
    id: "khach-san", nhom: "Đi lại – du lịch", ten: "Nhận phòng khách sạn", tenZh: "酒店入住", hsk: "HSK 3", canh: "quay", mau: "#efe4cf", bien: "酒店",
    nv: [NV_HAO, { ma: "lt", ten: "Lễ tân", gioi: "nu", ao: "#7a4b3a", toc: "bui", giong: "Aoede", phong: "an elegant, welcoming hotel receptionist", vt: "phai" }],
    cau: [
      ["lt", "晚上好，欢迎入住。请问有预订吗？", "Wǎnshang hǎo, huānyíng rùzhù. Qǐngwèn yǒu yùdìng ma?", "Chào buổi tối, chào mừng anh. Anh có đặt phòng trước không ạ?"],
      ["hao", "有，我在网上订了两个晚上。", "Yǒu, wǒ zài wǎng shang dìngle liǎng ge wǎnshang.", "Có, tôi đặt trên mạng hai đêm."],
      ["lt", "请出示护照。房间在八楼，这是房卡。", "Qǐng chūshì hùzhào. Fángjiān zài bā lóu, zhè shì fángkǎ.", "Anh cho xem hộ chiếu. Phòng ở tầng tám, đây là thẻ phòng."],
      ["hao", "早餐包括在房费里吗？", "Zǎocān bāokuò zài fángfèi li ma?", "Bữa sáng có tính trong tiền phòng không?"],
      ["lt", "包括，早上七点到十点在二楼。", "Bāokuò, zǎoshang qī diǎn dào shí diǎn zài èr lóu.", "Có ạ, từ bảy đến mười giờ sáng ở tầng hai."],
      ["hao", "我明天想早点儿出发，能帮我叫一辆车吗？", "Wǒ míngtiān xiǎng zǎo diǎnr chūfā, néng bāng wǒ jiào yí liàng chē ma?", "Mai tôi muốn đi sớm, gọi giúp tôi một chiếc xe được không?"],
      ["lt", "没问题，几点？", "Méi wèntí, jǐ diǎn?", "Không vấn đề, mấy giờ ạ?"],
      ["hao", "六点半，谢谢你！", "Liù diǎn bàn, xièxie nǐ!", "Sáu giờ rưỡi, cảm ơn chị!"]
    ],
    meo: "包括 = bao gồm. 帮我 + việc = giúp tôi làm gì: 帮我叫车 (gọi xe giúp tôi), 帮我拍照 (chụp ảnh giúp tôi)."
  },
  {
    id: "banh-sinh-nhat", nhom: "Đời sống – gia đình", ten: "Đặt bánh sinh nhật cho con", tenZh: "订生日蛋糕", hsk: "HSK 3", canh: "quay", mau: "#f7dfe3", bien: "蛋糕店",
    nv: [NV_HAO, { ma: "nv", ten: "Nhân viên tiệm bánh", gioi: "nu", ao: "#e5989b", toc: "dai", giong: "Zephyr", phong: "a sweet, bright bakery shop assistant", vt: "phai" }],
    cau: [
      ["nv", "您好，想买什么蛋糕？", "Nín hǎo, xiǎng mǎi shénme dàngāo?", "Chào anh, anh muốn mua bánh gì ạ?"],
      ["hao", "明天是我孩子的生日，我想订一个蛋糕。", "Míngtiān shì wǒ háizi de shēngrì, wǒ xiǎng dìng yí ge dàngāo.", "Mai là sinh nhật con tôi, tôi muốn đặt một chiếc bánh."],
      ["nv", "孩子几岁了？喜欢什么口味的？", "Háizi jǐ suì le? Xǐhuan shénme kǒuwèi de?", "Bé mấy tuổi rồi ạ? Thích vị gì ạ?"],
      ["hao", "六岁了，最喜欢草莓味儿的。", "Liù suì le, zuì xǐhuan cǎoméi wèir de.", "Sáu tuổi rồi, thích nhất vị dâu tây."],
      ["nv", "这个草莓蛋糕怎么样？上面可以写字。", "Zhège cǎoméi dàngāo zěnmeyàng? Shàngmiàn kěyǐ xiě zì.", "Chiếc bánh dâu này thì sao ạ? Trên mặt có thể viết chữ."],
      ["hao", "很漂亮！请写“生日快乐，宝贝”。", "Hěn piàoliang! Qǐng xiě “Shēngrì kuàilè, bǎobèi”.", "Đẹp quá! Viết giúp tôi «Sinh nhật vui vẻ, con yêu»."],
      ["nv", "好的，明天下午五点以前来取，可以吗？", "Hǎo de, míngtiān xiàwǔ wǔ diǎn yǐqián lái qǔ, kěyǐ ma?", "Vâng, chiều mai trước năm giờ anh đến lấy được không ạ?"],
      ["hao", "可以。孩子一定会很开心的！", "Kěyǐ. Háizi yídìng huì hěn kāixīn de!", "Được. Con chắc chắn sẽ rất vui!"]
    ],
    meo: "口味 = vị (đồ ăn). 宝贝 (bǎobèi) = cục cưng, con yêu. 一定会…的 = chắc chắn sẽ…"
  },
  {
    id: "an-toi-doi-tac", nhom: "Công việc", ten: "Mời đối tác ăn tối", tenZh: "请客户吃饭", hsk: "HSK 3", canh: "ban-an", mau: "#f0d9c4", bien: "北京烤鸭",
    nv: [NV_HAO, { ma: "vuong", ten: "Giám đốc Vương", gioi: "nam", ao: "#2f3e46", toc: "ngan", giong: "Schedar", phong: "a confident, warm Chinese company director in his fifties, relaxed at dinner", vt: "phai" }],
    cau: [
      ["hao", "王总，今天我请客，您想吃什么？", "Wáng zǒng, jīntiān wǒ qǐngkè, nín xiǎng chī shénme?", "Giám đốc Vương, hôm nay tôi mời, ông muốn ăn gì ạ?"],
      ["vuong", "你太客气了！听说这儿的烤鸭很有名。", "Nǐ tài kèqi le! Tīngshuō zhèr de kǎoyā hěn yǒumíng.", "Anh khách sáo quá! Nghe nói vịt quay ở đây rất nổi tiếng."],
      ["hao", "那就点一只烤鸭，再点几个菜。", "Nà jiù diǎn yì zhī kǎoyā, zài diǎn jǐ ge cài.", "Vậy gọi một con vịt quay, gọi thêm vài món nữa."],
      ["vuong", "好！来，我敬你一杯，祝我们合作顺利！", "Hǎo! Lái, wǒ jìng nǐ yì bēi, zhù wǒmen hézuò shùnlì!", "Được! Nào, tôi mời anh một ly, chúc chúng ta hợp tác thuận lợi!"],
      ["hao", "谢谢王总！干杯！", "Xièxie Wáng zǒng! Gānbēi!", "Cảm ơn giám đốc Vương! Cạn ly!"],
      ["vuong", "你第一次来北京吗？", "Nǐ dì-yī cì lái Běijīng ma?", "Anh đến Bắc Kinh lần đầu à?"],
      ["hao", "是的，北京比我想的更漂亮。", "Shì de, Běijīng bǐ wǒ xiǎng de gèng piàoliang.", "Vâng, Bắc Kinh đẹp hơn tôi nghĩ."],
      ["vuong", "明天我带你去长城看看！", "Míngtiān wǒ dài nǐ qù Chángchéng kànkan!", "Mai tôi đưa anh đi thăm Vạn Lý Trường Thành!"]
    ],
    meo: "请客 = mời (trả tiền). 敬你一杯 = kính anh một ly – lời mời rượu lịch sự trên bàn tiệc. Lượng từ cho vịt quay: 一只."
  }
];
