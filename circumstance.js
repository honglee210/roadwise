const SESSION_LIMIT = 15; // Mỗi lần luyện tập hiển thị 15 tình huống
const SEEN_STORAGE_KEY = "roadwise_seen_circumstance";

const circumstanceBank = [
    {
        id: "circ_01",
        category: "KHU VỰC CỔNG TRƯỜNG",
        image: "circ_01.svg",
        hint: "Quan sát phương tiện phía trước và khoảng trống xung quanh trước khi đưa ra quyết định.",
        question: "Một chiếc ô tô đang dừng sát lề đường trước cổng trường. Bạn đang đi xe máy điện phía sau.",
        options: [
            { text: "A. Vượt ấu, lấn làn, tăng tốc độ ", correct: false },
            { text: "B. Giảm tốc độ, quan sát thật kĩ, giữ tay lái vững", correct: true },
            { text: "C. Bấm còi rồi vượt nhanh", correct: false },
            { text: "D. Đi sát ô tô để lách qua", correct: false }
        ],
        correctIndex: 0,
        whyCorrect: "Giảm tốc và giữ khoảng cách giúp bạn có thêm thời gian quan sát học sinh hoặc cửa xe mở bất ngờ.",
        whyWrong: "Khi tầm nhìn bị che khuất bởi xe đang đỗ, vượt sát hoặc vượt vội rất dễ va chạm với người băng qua đường.",
        skill: "Quan sát nguy cơ",
        detailTitle: "Quy tắc vượt xe an toàn",
        detailBody: "1. Không vượt khi tầm nhìn bị che khuất.<br>2. Giữ khoảng cách an toàn tối thiểu 1.5 - 2m.<br>3. Chỉ vượt khi đủ tầm nhìn và an toàn."
    },
    {
        id: "circ_02",
        category: "NGÃ TƯ KHÔNG ĐÈN TÍN HIỆU",
        image: "circ_02.svg",
        hint: "Luôn giảm tốc độ và quan sát kỹ các hướng giao cắt khi qua ngã tư không có đèn tín hiệu.",
        question: "Bạn tiến gần ngã tư không đèn tín hiệu, bên phải có một xe máy đang đi tới.",
        options: [
            { text: "A. Tăng ga vượt qua trước", correct: false },
            { text: "B. Giảm tốc độ, quan sát và nhường đường hợp lý", correct: true },
            { text: "C. Giữ nguyên tốc độ và bấm còi liên tục", correct: false },
            { text: "D. Đánh lái gấp sang trái để tránh", correct: false }
        ],
        correctIndex: 1,
        whyCorrect: "Giảm tốc và quan sát giúp bạn chủ động xử lý nếu có phương tiện cắt ngang bất ngờ tại giao lộ.",
        whyWrong: "Cố vượt nhanh ở ngã tư khuất tầm nhìn dễ dẫn đến va chạm ngang hông nguy hiểm.",
        skill: "Nhường đường tại giao lộ",
        detailTitle: "An toàn tại ngã tư không đèn",
        detailBody: "1. Giảm tốc từ trước khi vào giao lộ.<br>2. Quan sát trái, phải và phía trước.<br>3. Không tranh đường tại điểm giao nhau."
    },
    {
        id: "circ_03",
        category: "ĐOẠN ĐƯỜNG CONG",
        image: "circ_03.svg",
        hint: "Khúc cua thường che khuất tầm nhìn đối diện; hãy kiểm soát tốc độ từ sớm.",
        question: "Bạn chuẩn bị vào đoạn đường cong có cây cối che khuất tầm nhìn phía trước.",
        options: [
            { text: "A.lấn làn ở đoạn đường cong ", correct: false },
            { text: "B. Giảm tốc độ, giữ đúng làn đường bên phải", correct: true },
            { text: "C. Vượt xe phía trước ngay khi vào cua", correct: false },
            { text: "D. Giữ tốc độ cao để qua cua nhanh", correct: false }
        ],
        correctIndex: 1,
        whyCorrect: "Giảm tốc và đi đúng làn bên phải giúp bạn an toàn khi gặp xe đi ngược chiều sau khúc cua.",
        whyWrong: "Lấn làn hoặc vượt ở đoạn đường cong rất dễ gây tai nạn đối đầu.",
        skill: "Kiểm soát tốc độ vào cua",
        detailTitle: "Nguyên tắc đi qua đường cong",
        detailBody: "1. Giảm tốc trước khi vào cua.<br>2. Giữ xe ở phần đường bên phải.<br>3. Không vượt xe khác trên khúc cua khuất tầm nhìn."
    },
    {
        id: "circ_04",
        category: "TRẠM DỪNG XE BUÝT",
        image: "circ_04.svg",
        hint: "Người xuống xe buýt có thể bất ngờ bước qua đường từ phía đầu hoặc đuôi xe.",
        question: "Xe buýt phía trước vừa dừng lại đón trả khách sát lề đường.",
        options: [
            { text: "A. Phóng nhanh lách qua sát xe buýt", correct: false },
            { text: "B. Giảm tốc, quan sát người qua đường và giữ khoảng cách", correct: true },
            { text: "C. Bấm còi giục xe buýt đi nhanh", correct: false },
            { text: "D. Đi lên vỉa hè để vượt qua", correct: false }
        ],
        correctIndex: 1,
        whyCorrect: "Giảm tốc và quan sát kỹ giúp bạn kịp dừng lại nếu có người đi bộ băng qua đường.",
        whyWrong: "Vượt sát với tốc độ cao gần xe buýt đang dừng tiềm ẩn nguy cơ va chạm với người sang đường.",
        skill: "Quan sát người đi bộ",
        detailTitle: "An toàn quanh xe buýt đang dừng",
        detailBody: "1. Giảm tốc khi thấy xe buýt dừng đón khách.<br>2. Chú ý người đi bộ bước ra từ đầu xe.<br>3. Giữ khoảng cách an toàn khi vượt."
    },
    {
        id: "circ_05",
        category: "MẶT ĐƯỜNG TRƠN ƯỚT",
        image: "circ_05.svg",
        hint: "Đường ướt làm giảm ma sát giữa lốp xe và mặt đường.",
        question: "Trời vừa mưa xong, mặt đường còn ướt và có vũng nước nhỏ phía trước.",
        options: [
            { text: "A. Phanh gấp ngay khi bánh xe chạm nước", correct: false },
            { text: "B. Giảm tốc sớm, giữ tay lái vững và tránh phanh đột ngột", correct: true },
            { text: "C. Tăng ga lướt nhanh qua vũng nước", correct: false },
            { text: "D. Đánh lái ngoặt liên tục để né", correct: false }
        ],
        correctIndex: 1,
        whyCorrect: "Giảm tốc từ sớm và giữ tay lái ổn định giúp xe bám đường tốt và tránh trượt ngã.",
        whyWrong: "Phanh gấp hoặc đánh lái đột ngột trên mặt đường trơn ướt rất dễ làm xe trượt bánh.",
        skill: "Làm chủ tay lái trên đường ướt",
        detailTitle: "Kỹ năng đi đường ướt an toàn",
        detailBody: "1. Giảm tốc trước khi đi qua vũng nước.<br>2. Giữ tay lái chắc, đều ga.<br>3. Tăng khoảng cách với xe phía trước."
    },
    {
        id: "circ_06",
        category: "ĐIỂM MÙ XE TẢI LỚN",
        image: "circ_06.svg",
        hint: "Nếu bạn không nhìn thấy gương chiếu hậu của xe tải, tài xế cũng không thấy bạn.",
        question: "Bạn đang đi song song bên hông một chiếc xe tải lớn sắp đến đoạn rẽ phải.",
        options: [
            { text: "A. Giữ nguyên vị trí đi song song với xe tải", correct: false },
            { text: "B. Tăng tốc vượt lên bên phải xe tải", correct: false },
            { text: "C. Giảm tốc độ, lùi lại phía sau để thoát khỏi điểm mù", correct: true },
            { text: "D. Bấm còi liên tục để báo hiệu", correct: false }
        ],
        correctIndex: 2,
        whyCorrect: "Lùi lại phía sau giúp bạn nằm trong tầm quan sát và tránh bị ép vào lề khi xe tải rẽ phải.",
        whyWrong: "Đi song song hoặc vượt bên phải xe tải lớn là vùng điểm mù cực kỳ nguy hiểm.",
        skill: "Nhận diện điểm mù",
        detailTitle: "Tránh điểm mù phương tiện lớn",
        detailBody: "1. Không đi sát hông hoặc vượt bên phải xe tải.<br>2. Giữ khoảng cách đủ xa để dễ quan sát.<br>3. Chờ xe lớn chuyển hướng xong mới đi tiếp."
    },
    {
        id: "circ_07",
        category: "CHUYỂN LÀN & RẼ TRÁI",
        image: "circ_07.svg",
        hint: "Luôn quan sát gương chiếu hậu và bật xi-nhan sớm trước khi chuyển hướng.",
        question: "Bạn chuẩn bị rẽ trái vào ngõ trên tuyến đường có nhiều xe đi phía sau.",
        options: [
            { text: "A. Đánh lái rẽ trái ngay khi vừa bật xi-nhan", correct: false },
            { text: "B. Bật xi-nhan sớm, quan sát gương hậu và chuyển dần sang làn rẽ", correct: true },
            { text: "C. Giơ tay vẫy rồi cắt ngang đầu dòng xe thẳng", correct: false },
            { text: "D. Dừng đột ngột giữa làn đi thẳng", correct: false }
        ],
        correctIndex: 1,
        whyCorrect: "Báo hiệu sớm và quan sát phía sau giúp các phương tiện khác chủ động giảm tốc nhường đường.",
        whyWrong: "Chuyển hướng đột ngột khiến xe phía sau không kịp phản ứng.",
        skill: "Chuyển hướng an toàn",
        detailTitle: "Quy tắc chuyển làn và rẽ an toàn",
        detailBody: "1. Quan sát gương chiếu hậu trước khi chuyển làn.<br>2. Bật tín hiệu báo rẽ sớm và dứt khoát.<br>3. Giảm tốc độ từ từ để vào đúng làn."
    },
    {
        id: "circ_08",
        category: "VẠCH NGƯỜI ĐI BỘ",
        image: "circ_08.svg",
        hint: "Người đi bộ trên vạch kẻ đường luôn được ưu tiên.",
        question: "Phía trước có vạch sang đường và một người lớn tuổi đang chuẩn bị bước xuống lòng đường.",
        options: [
            { text: "A. Tăng tốc lướt qua trước khi họ bước tới", correct: false },
            { text: "B. Bấm còi báo hiệu để họ đứng lại chờ", correct: false },
            { text: "C. Chủ động giảm tốc độ và dừng lại trước vạch nhường đường", correct: true },
            { text: "D. Lách sang sát lề trái để đi tiếp", correct: false }
        ],
        correctIndex: 2,
        whyCorrect: "Dừng trước vạch nhường người đi bộ giúp đảm bảo an toàn và tuân thủ quy tắc giao thông.",
        whyWrong: "Cố vượt qua vạch đi bộ khi có người đang sang đường rất dễ gây tai nạn.",
        skill: "Ưu tiên người đi bộ",
        detailTitle: "Nhường đường tại vạch đi bộ",
        detailBody: "1. Giảm tốc khi đến gần vạch kẻ đường.<br>2. Dừng lại nếu có người đi bộ đang qua đường.<br>3. Không bấm còi sát người đi bộ."
    },
    {
        id: "circ_09",
        category: "XE ƯU TIÊN PHÁT TÍN HIỆU",
        image: "circ_09.svg",
        hint: "Xe ưu tiên đang làm nhiệm vụ có quyền đi trước mọi phương tiện khác.",
        question: "Bạn nghe tiếng còi ưu tiên và thấy xe cứu thương bật đèn nhấp nháy tiến tới từ phía sau.",
        options: [
            { text: "A. Giảm tốc độ, đi sát vào lề đường bên phải và nhường đường", correct: true },
            { text: "B. Chạy nhanh phía trước để dẫn đường", correct: false },
            { text: "C. Dừng ngay lập tức giữa lòng đường", correct: false },
            { text: "D. Tiếp tục chạy bình thường nếu chưa tới sát", correct: false }
        ],
        correctIndex: 0,
        whyCorrect: "Tấp gọn vào lề phải giúp mở lối thông thoáng cho xe cứu thương di chuyển nhanh nhất.",
        whyWrong: "Dừng giữa đường hoặc chạy cản phía trước làm chậm thời gian cấp cứu.",
        skill: "Nhường đường xe ưu tiên",
        detailTitle: "Cách nhường xe ưu tiên đúng chuẩn",
        detailBody: "1. Giữ bình tĩnh, không phanh gấp bất ngờ.<br>2. Tín hiệu báo và tấp gọn về sát lề phải.<br>3. Chỉ nhập lại làn khi xe ưu tiên đã đi qua."
    },
    {
        id: "circ_10",
        category: "ĐOẠN ĐƯỜNG ĐANG THI CÔNG",
        image: "circ_10.svg",
        hint: "Biển báo công trường báo hiệu mặt đường hẹp, gồ ghề và có người làm việc.",
        question: "Đoạn đường phía trước có biển báo công trường, lòng đường bị thu hẹp một nửa.",
        options: [
            { text: "A. Tăng ga vượt qua đoạn hẹp thật nhanh", correct: false },
            { text: "B. Giảm tốc độ, đi đúng phần đường và nhường xe ngược chiều nếu cần", correct: true },
            { text: "C. Đi lên vỉa hè để tránh đoạn đường hẹp", correct: false },
            { text: "D. Bám sát xe phía trước để lách qua", correct: false }
        ],
        correctIndex: 1,
        whyCorrect: "Giảm tốc và nhường đường ở đoạn đường hẹp giúp tránh va quẹt và bảo vệ công nhân.",
        whyWrong: "Tranh đường hoặc leo vỉa hè ở khu vực thi công rất nguy hiểm và vi phạm luật.",
        skill: "Xử lý đoạn đường hẹp",
        detailTitle: "An toàn qua khu vực thi công",
        detailBody: "1. Giảm tốc ngay khi thấy biển công trường.<br>2. Tuân thủ hướng dẫn của rào chắn/biển báo.<br>3. Không đi lên vỉa hè dành cho người đi bộ."
    },
    {
        id: "circ_11",
        category: "ĐÈN TÍN HIỆU CHUYỂN VÀNG",
        image: "circ_11.svg",
        hint: "Đèn vàng yêu cầu dừng lại trước vạch dừng, trừ khi đã đi quá vạch không thể dừng an toàn.",
        question: "Đèn xanh phía trước chuyển sang vàng khi bạn đang cách vạch dừng khoảng 15 mét.",
        options: [
            { text: "A. Tăng ga để cố vượt qua trước khi đèn đỏ", correct: false },
            { text: "B. Giảm tốc độ và dừng lại an toàn trước vạch dừng", correct: true },
            { text: "C. Bấm còi rồi đi tiếp qua ngã tư", correct: false },
            { text: "D. Lách sang làn rẽ để đi thẳng", correct: false }
        ],
        correctIndex: 1,
        whyCorrect: "Dừng trước vạch dừng khi còn đủ khoảng cách giúp tránh va chạm với dòng xe cắt ngang.",
        whyWrong: "Cố tăng ga vượt đèn vàng dễ dẫn đến vượt đèn đỏ và va chạm ở giao lộ.",
        skill: "Tuân thủ tín hiệu đèn giao thông",
        detailTitle: "Xử lý khi gặp đèn tín hiệu vàng",
        detailBody: "1. Đánh giá khoảng cách tới vạch dừng.<br>2. Giảm tốc và dừng trước vạch khi còn đủ an toàn.<br>3. Chỉ đi tiếp nếu đã đi quá vạch dừng."
    },
    {
        id: "circ_12",
        category: "CỬA Ô TÔ DỪNG ĐỖ",
        image: "circ_12.svg",
        hint: "Người ngồi trong xe đỗ có thể mở cửa bất ngờ mà không kịp quan sát phía sau.",
        question: "Bạn đi ngang qua hàng ô tô đang đỗ sát lề đường, một xe có đèn xi-nhan nhấp nháy.",
        options: [
            { text: "A. Đi sát tay lái vào thân xe để vượt nhanh", correct: false },
            { text: "B. Giữ khoảng cách an toàn tối thiểu 1m - 1.5m và giảm tốc", correct: true },
            { text: "C. Nhìn vào điện thoại và đi đều ga", correct: false },
            { text: "D. Bấm còi inh ỏi suốt dọc dãy xe", correct: false }
        ],
        correctIndex: 1,
        whyCorrect: "Giữ khoảng cách ngang an toàn giúp bạn tránh bị cửa xe mở bất ngờ hất ngã.",
        whyWrong: "Đi quá sát xe đỗ khiến bạn không có không gian né khi cửa xe mở đột ngột.",
        skill: "Phòng tránh va chạm cửa xe mở",
        detailTitle: "An toàn khi đi qua xe dừng đỗ",
        detailBody: "1. Luôn chừa khoảng cách an toàn với xe đỗ.<br>2. Quan sát gương chiếu hậu và thân xe.<br>3. Giảm tốc khi thấy đèn báo hoặc người ngồi trong xe."
    },
    {
        id: "circ_13",
        category: "XE TRONG HẺM NHỎ",
        image: "circ_13.svg",
        hint: "Các ngõ hẹp thường có tầm nhìn bị che khuất bởi tường rào và cây cối.",
        question: "Bạn đang đi trên đường phố và thấy một con hẻm nhỏ khuất tầm nhìn ở bên phải.",
        options: [
            { text: "A. Đi sát lề phải ngay miệng hẻm để vượt nhanh", correct: false },
            { text: "B. Giảm tốc, hơi dịch sang trái trong làn của mình và sẵn sàng phanh", correct: true },
            { text: "C. Tăng tốc để đi qua miệng hẻm sớm", correct: false },
            { text: "D. Không cần giảm tốc vì mình đang trên đường lớn", correct: false }
        ],
        correctIndex: 1,
        whyCorrect: "Giảm tốc và giữ khoảng đệm an toàn giúp bạn kịp xử lý nếu có xe từ trong hẻm lao ra.",
        whyWrong: "Đi quá sát miệng hẻm với tốc độ cao dễ gặp tình huống bất ngờ không kịp tránh.",
        skill: "Dự đoán phương tiện từ ngõ hẹp",
        detailTitle: "Đi qua khu vực nhiều ngõ hẹp",
        detailBody: "1. Chủ động giảm tốc khi qua các ngõ nhỏ.<br>2. Giữ khoảng cách hợp lý trong làn đường của mình.<br>3. Luôn đặt tay hờ phanh để phản ứng nhanh."
    },
    {
        id: "circ_14",
        category: "CHẬP TỐI & ÁNH SÁNG YẾU",
        image: "circ_14.svg",
        hint: "Khi trời chập tối, mắt người khó phân biệt vật thể và khoảng cách hơn ban ngày.",
        question: "Trời bắt đầu nhá nhem tối, nhiều phương tiện xung quanh đã bật đèn chiếu sáng.",
        options: [
            { text: "A. Chưa cần bật đèn vì vẫn nhìn thấy đường", correct: false },
            { text: "B. Bật đèn chiếu sáng gần ngay và giảm tốc độ phù hợp", correct: true },
            { text: "C. Chỉ bật đèn khi trời tối hẳn", correct: false },
            { text: "D. Bật đèn pha chiếu xa liên tục", correct: false }
        ],
        correctIndex: 1,
        whyCorrect: "Bật đèn chiếu gần đúng lúc giúp bạn thấy rõ đường và giúp xe khác dễ nhận ra bạn.",
        whyWrong: "Đi khi chập tối mà chưa bật đèn khiến người khác khó quan sát, rất dễ xảy ra va chạm.",
        skill: "Quan sát trong điều kiện thiếu sáng",
        detailTitle: "Sử dụng đèn khi trời chập tối",
        detailBody: "1. Bật đèn chiếu sáng ngay khi ánh sáng yếu.<br>2. Sử dụng đèn chiếu gần trong đô thị, khu đông người.<br>3. Giảm tốc độ do tầm nhìn bị hạn chế."
    },
    {
        id: "circ_15",
        category: "VÒNG XUYẾN GIAO THÔNG",
        image: "circ_15.svg",
        hint: "Tại vòng xuyến, chú ý quan sát và nhường đường theo quy định.",
        question: "Bạn chuẩn bị đi vào vòng xuyến có nhiều phương tiện đang lưu thông bên trong.",
        options: [
            { text: "A. Lao thẳng vào vòng xuyến không cần giảm tốc", correct: false },
            { text: "B. Giảm tốc độ, quan sát và nhường đường cho xe đi từ bên trái", correct: true },
            { text: "C. Đi ngược chiều vòng xuyến để rút ngắn quãng đường", correct: false },
            { text: "D. Dừng hẳn lại giữa vòng xuyến khi chưa thấy đường", correct: false }
        ],
        correctIndex: 1,
        whyCorrect: "Giảm tốc và nhường đường đúng quy định giúp dòng xe tại vòng xuyến lưu thông an toàn.",
        whyWrong: "Vào vòng xuyến thiếu quan sát hoặc sai hướng dễ gây va chạm liên hoàn.",
        skill: "Xử lý tại vòng xuyến",
        detailTitle: "An toàn khi qua vòng xuyến",
        detailBody: "1. Giảm tốc độ từ trước khi vào vòng xuyến.<br>2. Quan sát kỹ và nhường đường theo quy tắc.<br>3. Bật xi-nhan khi chuyển làn hoặc rời vòng xuyến."
    },
    {
        id: "circ_16",
        category: "ĐOẠN ĐƯỜNG DỐC XUỐNG",
        image: "circ_16.svg",
        hint: "Khi xuống dốc, quán tính làm xe trôi nhanh hơn và quãng đường phanh dài hơn.",
        question: "Bạn đang điều khiển xe xuống một đoạn dốc khá dài và hơi cong.",
        options: [
            { text: "A. Thả trôi tự do để tiết kiệm năng lượng", correct: false },
            { text: "B. Kiểm soát tốc độ bằng cách rà phanh nhịp nhàng, giữ khoảng cách xa hơn", correct: true },
            { text: "C. Tăng ga để xuống dốc nhanh hơn", correct: false },
            { text: "D. Chỉ dùng phanh trước thật mạnh", correct: false }
        ],
        correctIndex: 1,
        whyCorrect: "Kiểm soát tốc độ từ từ và giữ khoảng cách lớn giúp bạn làm chủ xe an toàn khi xuống dốc.",
        whyWrong: "Thả trôi hoặc phanh gấp một bánh khi xuống dốc rất dễ mất lái và trượt ngã.",
        skill: "Kiểm soát tốc độ khi xuống dốc",
        detailTitle: "Kỹ năng xuống dốc an toàn",
        detailBody: "1. Không để xe trôi tự do mất kiểm soát tốc độ.<br>2. Phanh nhẹ nhàng, đều đặn, tránh phanh chết bánh.<br>3. Giữ khoảng cách an toàn lớn hơn bình thường."
    },
    {
        id: "circ_17",
        category: "HỌC SINH TAN HỌC",
        image: "circ_17.svg",
        hint: "Giờ tan học có đông học sinh đi bộ, đi xe đạp và phụ huynh đón con.",
        question: "Bạn đi qua khu vực trường học đúng giờ tan học, vỉa hè và lòng đường đông người.",
        options: [
            { text: "A. Đi nhanh qua khu vực đông người cho sớm thoát", correct: false },
            { text: "B. Giảm tốc độ thấp, tập trung quan sát và sẵn sàng dừng xe", correct: true },
            { text: "C. Bấm còi liên tục để dẹp đường", correct: false },
            { text: "D. Lách qua các nhóm học sinh đang đi bộ", correct: false }
        ],
        correctIndex: 1,
        whyCorrect: "Đi chậm và tập trung quan sát giúp bạn xử lý kịp thời khi học sinh chạy nhảy hoặc sang đường.",
        whyWrong: "Đi nhanh hoặc lách giữa đám đông tan học tiềm ẩn nguy cơ va chạm rất cao.",
        skill: "Lái xe an toàn khu vực đông người",
        detailTitle: "Lưu ý khi đi qua cổng trường giờ cao điểm",
        detailBody: "1. Luôn giảm tốc độ dưới mức thông thường.<br>2. Tập trung quan sát, hạn chế phân tâm.<br>3. Kiên nhẫn nhường đường cho người đi bộ."
    },
    {
        id: "circ_18",
        category: "GÓC KHUẤT XE ĐỖ",
        image: "circ_18.svg",
        hint: "Trẻ em hoặc thú cưng có thể xuất hiện từ phía sau xe đỗ mà bạn không thấy trước.",
        question: "Một chiếc xe bán tải đỗ sát lề đường che khuất tầm nhìn phía bên phải.",
        options: [
            { text: "A. Đi sát hông xe bán tải và giữ nguyên tốc độ", correct: false },
            { text: "B. Giảm tốc độ, giữ khoảng cách an toàn và quan sát kỹ phía trước xe", correct: true },
            { text: "C. Tăng ga vượt qua thật nhanh", correct: false },
            { text: "D. Nhìn sang trái và không quan sát bên phải", correct: false }
        ],
        correctIndex: 1,
        whyCorrect: "Giảm tốc và quan sát kỹ giúp bạn có đủ thời gian phanh nếu có người bước ra từ đầu xe đỗ.",
        whyWrong: "Đi nhanh sát xe che khuất tầm nhìn khiến bạn không kịp phản ứng khi có vật cản bất ngờ.",
        skill: "Quan sát điểm che khuất",
        detailTitle: "Xử lý khi tầm nhìn bị che khuất",
        detailBody: "1. Coi mọi điểm khuất đều có thể có người/xe xuất hiện.<br>2. Chủ động giảm tốc độ từ sớm.<br>3. Giữ khoảng cách an toàn để kịp dừng xe."
    },
    {
        id: "circ_19",
        category: "XE PHÍA TRƯỚC PHANH ĐỘT NGỘT",
        image: "circ_19.svg",
        hint: "Đèn phanh sáng đỏ hoặc xe trước chúi đầu là dấu hiệu họ đang giảm tốc gấp.",
        question: "Xe đi phía trước bạn đột ngột phanh gấp và giảm tốc độ mạnh.",
        options: [
            { text: "A. Tiếp tục giữ nguyên ga vì nghĩ xe đó chỉ hơi chậm lại", correct: false },
            { text: "B. Giảm tốc ngay, rà phanh an toàn và giữ khoảng cách tránh tông đuôi", correct: true },
            { text: "C. Đánh lái sang trái ngay mà không nhìn gương", correct: false },
            { text: "D. Tăng tốc để vượt lên ngay lập tức", correct: false }
        ],
        correctIndex: 1,
        whyCorrect: "Phản ứng giảm tốc ngay lập tức giúp tránh va chạm từ phía sau và giữ an toàn cho bản thân.",
        whyWrong: "Chậm phản ứng hoặc đánh lái gấp khi chưa quan sát dễ gây va chạm với xe khác.",
        skill: "Giữ khoảng cách an toàn",
        detailTitle: "Phản xạ khi xe trước phanh gấp",
        detailBody: "1. Luôn giữ khoảng cách an toàn với xe phía trước.<br>2. Giảm ga và phanh kịp thời, không đánh lái mù.<br>3. Quan sát gương chiếu hậu nếu cần giảm tốc mạnh."
    },
    {
        id: "circ_20",
        category: "ĐƯỜNG CÓ Ổ GÀ / GỜ GIẢM TỐC",
        image: "circ_20.svg",
        hint: "Gờ giảm tốc và ổ gà có thể làm xe nảy lên hoặc mất thăng bằng nếu đi nhanh.",
        question: "Phía trước có gờ giảm tốc và mặt đường hơi lồi lõm.",
        options: [
            { text: "A. Phóng nhanh qua gờ để đỡ xóc", correct: false },
            { text: "B. Giảm tốc độ trước khi chạm gờ, giữ tay lái thẳng và đều ga", correct: true },
            { text: "C. Đánh lái chéo qua gờ giảm tốc", correct: false },
            { text: "D. Phanh gấp ngay trên đỉnh gờ giảm tốc", correct: false }
        ],
        correctIndex: 1,
        whyCorrect: "Giảm tốc trước gờ và giữ tay lái thẳng giúp xe qua gờ êm ái, ổn định.",
        whyWrong: "Đi nhanh hoặc phanh gấp trên gờ giảm tốc dễ làm xe nảy mạnh và mất thăng bằng.",
        skill: "Điều khiển xe qua gờ giảm tốc",
        detailTitle: "Qua gờ giảm tốc đúng kỹ thuật",
        detailBody: "1. Giảm tốc độ trước khi bánh xe chạm gờ.<br>2. Giữ tay lái thẳng và vững.<br>3. Không phanh gấp khi đang ở trên gờ."
    },
    {
        id: "circ_21",
        category: "XE MÁY ĐANG NHẬP LÀN",
        image: "circ_21.svg",
        hint: "Khi thấy phương tiện khác chuẩn bị nhập làn, hãy quan sát và nhường nhịn hợp lý.",
        question: "Một xe máy ở làn bên cạnh bật xi-nhan và đang từ từ nhập vào làn của bạn.",
        options: [
            { text: "A. Tăng ga ép không cho xe đó nhập làn", correct: false },
            { text: "B. Giảm nhẹ tốc độ, giữ khoảng cách và tạo không gian an toàn", correct: true },
            { text: "C. Bấm còi kéo dài để phản đối", correct: false },
            { text: "D. Đánh lái gấp sang làn khác khi chưa quan sát", correct: false }
        ],
        correctIndex: 1,
        whyCorrect: "Giảm nhẹ tốc độ và giữ khoảng cách giúp tránh va quẹt, giữ nhịp giao thông an toàn.",
        whyWrong: "Cố tình ép xe hoặc phản ứng gắt dễ gây va chạm trên đường đông.",
        skill: "Chia sẻ làn đường an toàn",
        detailTitle: "Xử lý khi có xe nhập làn",
        detailBody: "1. Quan sát tín hiệu và hướng di chuyển của xe bên cạnh.<br>2. Giảm tốc độ, giữ khoảng cách an toàn.<br>3. Không giành đường gây nguy hiểm."
    },
    {
        id: "circ_22",
        category: "ĐOẠN ĐƯỜNG CÓ NHIỀU CÁT / SỎI",
        image: "circ_22.svg",
        hint: "Cát, sỏi hoặc lá cây ướt trên đường làm giảm độ bám của lốp xe.",
        question: "Mặt đường đoạn phía trước có phủ một lớp cát mỏng và sỏi nhỏ.",
        options: [
            { text: "A. Giữ tốc độ vừa phải, đi thẳng, không phanh gấp hay bẻ lái gắt", correct: true },
            { text: "B. Nghiêng xe mạnh để rẽ qua lớp cát", correct: false },
            { text: "C. Tăng ga đột ngột khi đi qua cát", correct: false },
            { text: "D. Bóp phanh cứng khi xe đang trên lớp sỏi", correct: false }
        ],
        correctIndex: 0,
        whyCorrect: "Đi đều tay lái, tránh phanh gấp và tránh bẻ lái gắt giúp xe giữ cân bằng trên bề mặt trơn trượt.",
        whyWrong: "Phanh gấp hoặc nghiêng xe mạnh trên cát sỏi rất dễ làm bánh xe trượt ngang.",
        skill: "Xử lý mặt đường kém bám",
        detailTitle: "An toàn trên đường có cát sỏi",
        detailBody: "1. Giảm tốc từ trước khi vào đoạn có cát sỏi.<br>2. Giữ xe đi thẳng, đều ga, hạn chế đánh lái gấp.<br>3. Không phanh đột ngột trên mặt đường trơn."
    },
    {
        id: "circ_23",
        category: "NGƯỜI ĐI XE ĐẠP CHẠY LOẠNG CHOẠNG",
        image: "circ_23.svg",
        hint: "Người đi xe đạp (đặc biệt là trẻ nhỏ hoặc người chở hàng) có thể chao đảo bất ngờ.",
        question: "Phía trước có người đi xe đạp đang đạp chậm và hơi chao đảo.",
        options: [
            { text: "A. Vượt sát ngay bên cạnh với tốc độ cao", correct: false },
            { text: "B. Giảm tốc, giữ khoảng cách rộng hơn và vượt khi thật an toàn", correct: true },
            { text: "C. Bấm còi sát phía sau họ", correct: false },
            { text: "D. Đi sát đuôi xe đạp để chờ cơ hội lách", correct: false }
        ],
        correctIndex: 1,
        whyCorrect: "Giữ khoảng cách rộng và chỉ vượt khi đủ an toàn giúp tránh va chạm nếu họ mất thăng bằng.",
        whyWrong: "Vượt sát với tốc độ cao rất dễ va quẹt nếu người đi xe đạp chao tay lái.",
        skill: "Vượt xe an toàn",
        detailTitle: "Lưu ý khi vượt xe đạp / xe thô sơ",
        detailBody: "1. Giảm tốc độ và giữ khoảng cách ngang rộng.<br>2. Quan sát kỹ trước khi quyết định vượt.<br>3. Vượt dứt khoát khi đường thông thoáng."
    },
    {
        id: "circ_24",
        category: "RA KHỎI BÃI ĐỖ / CỔNG NHÀ",
        image: "circ_24.svg",
        hint: "Khi đi từ đường nhánh hoặc cổng ra đường chính, luôn quan sát kỹ hai chiều.",
        question: "Bạn chuẩn bị đi từ cổng nhà hoặc đường nhánh ra đường chính có xe qua lại.",
        options: [
            { text: "A. Phóng nhanh ra đường chính để nhập dòng xe", correct: false },
            { text: "B. Dừng hoặc giảm tốc quan sát kỹ cả hai hướng, nhường xe trên đường chính", correct: true },
            { text: "C. Chỉ nhìn một bên rồi đi ra ngay", correct: false },
            { text: "D. Đi cắt ngang đường mà không giảm tốc", correct: false }
        ],
        correctIndex: 1,
        whyCorrect: "Quan sát kỹ cả hai hướng và nhường đường cho xe trên đường chính giúp đảm bảo an toàn tuyệt đối.",
        whyWrong: "Ra đường chính thiếu quan sát dễ dẫn đến va chạm với xe đang lưu thông trên tuyến chính.",
        skill: "Quan sát khi nhập đường chính",
        detailTitle: "Nguyên tắc ra đường chính an toàn",
        detailBody: "1. Dừng lại ở điểm giao nếu bị khuất tầm nhìn.<br>2. Quan sát kỹ cả hai chiều trước khi di chuyển.<br>3. Nhường đường cho phương tiện trên đường chính."
    },
    {
        id: "circ_25",
        category: "CHÓI NẮNG / NGƯỢC SÁNG",
        image: "circ_25.svg",
        hint: "Ánh nắng chiếu thẳng vào mắt làm giảm tầm nhìn và dễ che lấp tín hiệu đèn.",
        question: "Ánh nắng chiều chiếu thẳng vào tầm nhìn khi bạn đang di chuyển trên đường.",
        options: [
            { text: "A. Giữ tốc độ cao để qua đoạn nắng chói nhanh", correct: false },
            { text: "B. Giảm tốc độ, tăng khoảng cách an toàn và chú ý quan sát", correct: true },
            { text: "C. Nhắm một mắt hoặc cúi thấp đầu che nắng", correct: false },
            { text: "D. Không cần chú ý vì trời đang sáng", correct: false }
        ],
        correctIndex: 1,
        whyCorrect: "Giảm tốc và tăng khoảng cách giúp bạn có thêm thời gian nhận diện vật cản khi bị chói sáng.",
        whyWrong: "Đi nhanh khi bị chói nắng khiến bạn khó phát hiện người đi bộ, đèn tín hiệu hoặc xe phía trước.",
        skill: "Xử lý khi bị chói sáng",
        detailTitle: "Lái xe an toàn khi nắng chói",
        detailBody: "1. Chủ động giảm tốc độ khi bị ngược nắng.<br>2. Giữ khoảng cách an toàn lớn hơn với xe trước.<br>3. Quan sát kỹ đèn tín hiệu và người qua đường."
    },
    {
        id: "circ_26",
        category: "ĐOẠN ĐƯỜNG ĐÔNG XE DỪNG ĐÈN ĐỎ",
        image: "circ_26.svg",
        hint: "Khi hàng xe phía trước dừng đèn đỏ, không chen lấn lên vỉa hè hoặc làn ngược chiều.",
        question: "Phía trước đang có hàng dài phương tiện dừng chờ đèn đỏ.",
        options: [
            { text: "A. Đi lên vỉa hè để vượt lên đầu hàng", correct: false },
            { text: "B. Lấn sang làn ngược chiều để chen lên", correct: false },
            { text: "C. Từ từ giảm tốc, xếp hàng đúng làn và giữ khoảng cách an toàn", correct: true },
            { text: "D. Bấm còi liên tục dù phía trước đang dừng chờ đèn", correct: false }
        ],
        correctIndex: 2,
        whyCorrect: "Đi đúng làn và giữ khoảng cách giúp đảm bảo trật tự, an toàn cho cả người đi bộ trên vỉa hè.",
        whyWrong: "Đi lên vỉa hè hoặc lấn làn ngược chiều gây nguy hiểm cho người khác và vi phạm luật giao thông.",
        skill: "Giữ trật tự và đúng làn đường",
        detailTitle: "Ứng xử khi gặp đèn đỏ đông xe",
        detailBody: "1. Giảm tốc từ xa và dừng đúng làn đường.<br>2. Không đi lên vỉa hè dành cho người đi bộ.<br>3. Không lấn sang phần đường ngược chiều."
    },
    {
        id: "circ_27",
        category: "PHƯƠNG TIỆN LÙI XE",
        image: "circ_27.svg",
        hint: "Xe đang lùi có tầm nhìn phía sau hạn chế; luôn giữ khoảng cách an toàn.",
        question: "Bạn thấy một chiếc xe phía trước bật đèn lùi và bắt đầu lùi chậm.",
        options: [
            { text: "A. Đi sát ngay phía sau xe đang lùi", correct: false },
            { text: "B. Dừng lại ở khoảng cách an toàn hoặc đi vòng qua khi thật an toàn", correct: true },
            { text: "C. Bấm còi ép xe lùi phải dừng lại ngay", correct: false },
            { text: "D. Lách sát vào đuôi xe để vượt nhanh", correct: false }
        ],
        correctIndex: 1,
        whyCorrect: "Giữ khoảng cách an toàn giúp bạn tránh va chạm nếu xe lùi không quan sát hết điểm mù.",
        whyWrong: "Đi sát sau xe đang lùi rất dễ bị va chạm do tài xế bị hạn chế tầm nhìn phía sau.",
        skill: "Giữ khoảng cách với xe đang lùi",
        detailTitle: "An toàn khi gặp phương tiện lùi",
        detailBody: "1. Không đi vào vùng phía sau xe đang lùi.<br>2. Giữ khoảng cách đủ xa và ra hiệu nếu cần.<br>3. Chỉ di chuyển qua khi đã đảm bảo an toàn."
    },
    {
        id: "circ_28",
        category: "ĐOẠN ĐƯỜNG CÓ NHIỀU VẬT CẢN",
        image: "circ_28.svg",
        hint: "Thùng rác, vật liệu hoặc cành cây rơi trên đường đòi hỏi quan sát sớm để tránh an toàn.",
        question: "Phía trước có chướng ngại vật nằm trên phần đường bên phải của bạn.",
        options: [
            { text: "A. Đánh lái gấp sang trái mà không nhìn gương hậu", correct: false },
            { text: "B. Giảm tốc, quan sát gương chiếu hậu và chuyển hướng nhẹ nhàng khi an toàn", correct: true },
            { text: "C. Tăng ga đâm thẳng qua chướng ngại vật", correct: false },
            { text: "D. Dừng đột ngột ngay sát chướng ngại vật", correct: false }
        ],
        correctIndex: 1,
        whyCorrect: "Giảm tốc và quan sát phía sau trước khi tránh vật cản giúp bạn tránh cả vật cản lẫn xe khác.",
        whyWrong: "Đánh lái gấp không quan sát hoặc lao qua vật cản dễ gây té ngã và va chạm.",
        skill: "Tránh chướng ngại vật an toàn",
        detailTitle: "Xử lý khi có vật cản trên đường",
        detailBody: "1. Giảm tốc độ ngay khi phát hiện chướng ngại vật.<br>2. Quan sát kỹ phía sau trước khi dịch chuyển.<br>3. Tránh nhẹ nhàng, dứt khoát khi đủ an toàn."
    },
    {
        id: "circ_29",
        category: "GIÓ LỚN / THỜI TIẾT XẤU",
        image: "circ_29.svg",
        hint: "Gió giật mạnh có thể làm xe chao đảo, đặc biệt với xe nhẹ hoặc khi đi qua chỗ trống trải.",
        question: "Trời có gió giật mạnh kèm mưa rào khi bạn đang lưu thông trên đường.",
        options: [
            { text: "A. Giữ chặt tay lái, giảm tốc độ và tìm chỗ trú an toàn nếu cần", correct: true },
            { text: "B. Đi sát các vật thể dễ đổ hoặc cây lớn ven đường", correct: false },
            { text: "C. Tăng tốc để chạy thật nhanh qua cơn gió", correct: false },
            { text: "D. Một tay cầm ô, một tay lái xe", correct: false }
        ],
        correctIndex: 0,
        whyCorrect: "Giữ chặt tay lái, giảm tốc và đảm bảo an toàn cá nhân giúp giảm thiểu rủi ro khi gió lớn.",
        whyWrong: "Cầm ô khi lái xe hoặc đi sát cây dễ đổ/vật thể bay là hành vi cực kỳ nguy hiểm.",
        skill: "Ứng phó thời tiết xấu",
        detailTitle: "An toàn khi gặp gió mạnh, mưa lớn",
        detailBody: "1. Luôn dùng cả hai tay điều khiển xe.<br>2. Giảm tốc độ, giữ khoảng cách an toàn.<br>3. Dừng trú an toàn nếu thời tiết quá nguy hiểm."
    },
    {
        id: "circ_30",
        category: "TỔNG HỢP QUAN SÁT TRƯỚC KHI DI CHUYỂN",
        image: "circ_30.svg",
        hint: "Một thói quen quan sát tốt trước khi xuất phát và khi di chuyển giúp phòng tránh nhiều rủi ro.",
        question: "Trước khi bắt đầu di chuyển xe từ lề đường vào dòng xe đang chạy, việc đầu tiên bạn nên làm là gì?",
        options: [
            { text: "A. Tăng ga nhập làn ngay lập tức", correct: false },
            { text: "B. Quan sát kỹ phía trước và phía sau, bật tín hiệu báo hiệu và chọn thời điểm an toàn", correct: true },
            { text: "C. Bấm còi liên tục rồi mới nhìn", correct: false },
            { text: "D. Nhìn thẳng về phía trước mà không kiểm tra hai bên", correct: false }
        ],
        correctIndex: 1,
        whyCorrect: "Quan sát toàn diện và phát tín hiệu báo hiệu giúp bạn nhập làn an toàn và chủ động.",
        whyWrong: "Nhập làn vội vàng thiếu quan sát dễ gây va chạm với phương tiện đang đi đúng làn.",
        skill: "Quan sát toàn diện khi nhập làn",
        detailTitle: "Quy trình nhập làn an toàn",
        detailBody: "1. Quan sát phía sau và hai bên kỹ lưỡng.<br>2. Bật tín hiệu báo hiệu rõ ràng.<br>3. Chỉ nhập làn khi có khoảng cách an toàn."
    }
];

let sessionQuestions = [];
let currentQuestionIndex = 0;
let correctAnswersCount = 0;
let timeLeft = 20;
let timerInterval = null;
let answered = false;

document.addEventListener("DOMContentLoaded", function () {
    startNewSession();
});

// Lấy danh sách ID các tình huống đã từng xuất hiện để không lặp lại giữa các lần làm bài
function getSeenIds() {
    try {
        const parsed = JSON.parse(localStorage.getItem(SEEN_STORAGE_KEY) || "[]");
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

function saveSeenIds(ids) {
    localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify(ids));
}

function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

// Rút 15 tình huống ngẫu nhiên ưu tiên câu chưa từng làm
function pickSessionQuestions(limit) {
    let seenIds = getSeenIds();
    let unseenPool = circumstanceBank.filter(item => !seenIds.includes(item.id));

    // Nếu đã làm hết toàn bộ 30 câu trong kho thì reset để bắt đầu vòng mới
    if (unseenPool.length === 0) {
        seenIds = [];
        unseenPool = circumstanceBank.slice();
    }

    let selected = shuffleArray(unseenPool).slice(0, limit);

    // Nếu số câu chưa làm ít hơn 15 (ví dụ còn 8 câu), bổ sung thêm từ các câu đã làm (tránh trùng trong cùng 1 lượt)
    if (selected.length < limit) {
        const selectedIds = new Set(selected.map(q => q.id));
        const fallbackPool = shuffleArray(
            circumstanceBank.filter(item => !selectedIds.has(item.id))
        );
        selected = selected.concat(fallbackPool.slice(0, limit - selected.length));
    }

    // Ghi nhận các tình huống của lượt này là đã xuất hiện
    const updatedSeen = Array.from(new Set(seenIds.concat(selected.map(q => q.id))));
    saveSeenIds(updatedSeen);

    return selected;
}

function startNewSession() {
    clearInterval(timerInterval);
    correctAnswersCount = 0;
    const scoreElem = document.getElementById("userScore");
    if (scoreElem) scoreElem.innerText = "0";

    sessionQuestions = pickSessionQuestions(SESSION_LIMIT);
    loadQuestion(0);
}

function loadQuestion(index) {
    currentQuestionIndex = index;
    answered = false;
    timeLeft = 20;
    clearInterval(timerInterval);

    const q = sessionQuestions[currentQuestionIndex];
    const total = sessionQuestions.length;
    const stepFormatted = (currentQuestionIndex + 1) < 10
        ? `0${currentQuestionIndex + 1}`
        : `${currentQuestionIndex + 1}`;
    const totalFormatted = total < 10 ? `0${total}` : `${total}`;

    const stepElem = document.getElementById("thStepText");
    if (stepElem) stepElem.innerText = `TÌNH HUỐNG ${stepFormatted} / ${totalFormatted}`;

    const footerCountElem = document.getElementById("thFooterCount");
    if (footerCountElem) footerCountElem.innerText = `${stepFormatted} / ${totalFormatted} tình huống`;

    const categoryElem = document.getElementById("thCategoryTag");
    if (categoryElem) categoryElem.innerText = q.category;

    const imgElem = document.getElementById("thImage");
    if (imgElem) imgElem.src = q.image;

    const hintElem = document.getElementById("thHintText");
    if (hintElem) hintElem.innerText = q.hint;

    const titleElem = document.getElementById("thQuestionTitle");
    if (titleElem) titleElem.innerText = q.question;

    const modeElem = document.getElementById("footerModeText");
    if (modeElem) modeElem.innerText = "LUYỆN TẬP / TÌNH HUỐNG";

    const questionSection = document.getElementById("questionSection");
    if (questionSection) questionSection.style.display = "block";

    const resultSection = document.getElementById("resultSection");
    if (resultSection) {
        resultSection.className = "result-box-hidden";
        resultSection.innerHTML = "";
    }

    const optionsList = document.getElementById("thOptionsList");
    if (optionsList) {
        optionsList.innerHTML = "";
        q.options.forEach((opt) => {
            const btn = document.createElement("button");
            btn.className = "option-btn";
            btn.innerHTML = `<span>${opt.text}</span>`;
            btn.addEventListener("click", function () {
                checkAnswer(this, opt.correct);
            });
            optionsList.appendChild(btn);
        });
    }

    startTimer();
}

function startTimer() {
    const timerText = document.getElementById("timerText");
    const timerCircle = document.getElementById("timerCircle");

    if (timerText) timerText.innerText = "20";
    if (timerCircle) {
        timerCircle.style.background = `conic-gradient(#2b6cee 0% 100%, #e2e8f0 0% 100%)`;
    }

    timerInterval = setInterval(() => {
        timeLeft--;

        if (timeLeft >= 0) {
            if (timerText) {
                timerText.innerText = timeLeft < 10 ? "0" + timeLeft : timeLeft;
            }
            const percent = (timeLeft / 20) * 100;
            if (timerCircle) {
                timerCircle.style.background = `conic-gradient(#2b6cee 0% ${percent}%, #e2e8f0 ${percent}% 100%)`;
            }
        }

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            if (!answered) {
                answered = true;
                const allButtons = document.querySelectorAll(".option-btn");
                allButtons.forEach(btn => btn.style.pointerEvents = "none");
                const q = sessionQuestions[currentQuestionIndex];
                if (allButtons[q.correctIndex]) {
                    allButtons[q.correctIndex].classList.add("correct");
                }
                handleWrongAnswer();
            }
        }
    }, 1000);
}

function checkAnswer(buttonElement, isCorrect) {
    if (answered) return;
    answered = true;
    clearInterval(timerInterval);

    const allButtons = document.querySelectorAll(".option-btn");
    allButtons.forEach(btn => btn.style.pointerEvents = "none");

    const q = sessionQuestions[currentQuestionIndex];

    if (isCorrect) {
        buttonElement.classList.add("correct");
        handleCorrectAnswer();
    } else {
        buttonElement.classList.add("wrong");
        if (allButtons[q.correctIndex]) {
            allButtons[q.correctIndex].classList.add("correct");
        }
        handleWrongAnswer();
    }
}

function getNextStepButtonHtml() {
    const isLast = currentQuestionIndex >= sessionQuestions.length - 1;
    if (isLast) {
        return `<button class="btn-action-primary" onclick="showFinalSummary()">XEM KẾT QUẢ &rarr;</button>`;
    }
    return `<button class="btn-action-primary" onclick="goToNextQuestion()">TÌNH HUỐNG TIẾP THEO &rarr;</button>`;
}

function goToNextQuestion() {
    if (currentQuestionIndex < sessionQuestions.length - 1) {
        loadQuestion(currentQuestionIndex + 1);
    } else {
        showFinalSummary();
    }
}

// Cập nhật số bài hoàn thành vào localStorage để Dashboard hiển thị
function saveProgressIfNew(questionId) {
    let doneIds = [];
    try {
        doneIds = JSON.parse(localStorage.getItem("roadwise_done_ids") || "[]");
        if (!Array.isArray(doneIds)) doneIds = [];
    } catch (e) {
        doneIds = [];
    }

    if (!doneIds.includes(questionId)) {
        doneIds.push(questionId);
        localStorage.setItem("roadwise_done_ids", JSON.stringify(doneIds));
        localStorage.setItem("roadwise_completed", doneIds.length);
    }
}

function handleCorrectAnswer() {
    const q = sessionQuestions[currentQuestionIndex];
    correctAnswersCount++;

    const scoreElem = document.getElementById("userScore");
    const currentScore = parseInt(scoreElem?.innerText || 0);
    if (scoreElem) scoreElem.innerText = currentScore + 10;

    saveProgressIfNew(q.id);

    setTimeout(() => {
        document.getElementById("questionSection").style.display = "none";

        const resultSection = document.getElementById("resultSection");
        resultSection.className = "result-box-visible";
        resultSection.innerHTML = `
            <div class="res-header-correct">
                <div class="res-title-correct">
                    <span>Bạn đã chọn phương án an toàn hơn.</span>
                </div>
                <div class="res-badge-icon">✓</div>
            </div>

            <div class="explanation-card-green">
                <h4>Vì sao?</h4>
                <p>${q.whyCorrect}</p>
            </div>

            <div class="points-added-text">
                <span>+10 điểm</span> <span class="points-added-sub">cho một quyết định an toàn</span>
            </div>

            ${getNextStepButtonHtml()}
        `;

        const modeElem = document.getElementById("footerModeText");
        if (modeElem) modeElem.innerText = "KẾT QUẢ / LỰA CHỌN AN TOÀN";
    }, 600);
}

function handleWrongAnswer() {
    const q = sessionQuestions[currentQuestionIndex];

    setTimeout(() => {
        document.getElementById("questionSection").style.display = "none";

        const resultSection = document.getElementById("resultSection");
        resultSection.className = "result-box-visible";
        resultSection.innerHTML = `
            <div class="res-header-wrong">
                <div class="res-title-wrong">
                    <span>Bạn có thể gặp nguy hiểm khi xử lý thiếu an toàn ở tình huống này.</span>
                </div>
                <div class="res-badge-icon-wrong">⚠️</div>
            </div>

            <div class="explanation-card-red">
                <h4>Hãy nhớ</h4>
                <p>${q.whyWrong}</p>
            </div>

            <div class="action-buttons-group">
                <button class="btn-action-primary" onclick="loadQuestion(${currentQuestionIndex})">THỬ LẠI</button>
                <button class="btn-action-outline" onclick="showDetailedExplanation()">XEM GIẢI THÍCH</button>
            </div>

            <div class="skill-tag-box">
                Kỹ năng cần luyện: <br>
                <span>👁️ ${q.skill}</span>
            </div>

            <div style="margin-top: 14px;">
                ${getNextStepButtonHtml()}
            </div>
        `;

        const modeElem = document.getElementById("footerModeText");
        if (modeElem) modeElem.innerText = "KẾT QUẢ / RÈN LUYỆN THÊM";
    }, 600);
}

function showDetailedExplanation() {
    const q = sessionQuestions[currentQuestionIndex];
    const resultSection = document.getElementById("resultSection");
    resultSection.innerHTML = `
        <div class="res-header-wrong">
            <div class="res-title-wrong" style="font-size: 17px;">
                <span>📖 Chi tiết quy tắc giao thông</span>
            </div>
        </div>

        <div class="explanation-card-green" style="background-color: #eff6ff; border-color: #dbeafe;">
            <h4 style="color: #1d4ed8;">${q.detailTitle}</h4>
            <p style="color: #1e3a8a;">
                ${q.detailBody}
            </p>
        </div>

        <div class="action-buttons-group">
            <button class="btn-action-primary" onclick="loadQuestion(${currentQuestionIndex})">QUAY LẠI THỬ LẠI</button>
            ${getNextStepButtonHtml()}
        </div>
    `;
}

function showFinalSummary() {
    clearInterval(timerInterval);
    const total = sessionQuestions.length;
    const totalScore = parseInt(document.getElementById("userScore")?.innerText || 0);
    const accuracy = Math.round((correctAnswersCount / total) * 100);

    let comment = "Hãy ôn lại các tình huống để phản ứng tự tin hơn nhé!";
    if (accuracy >= 80) {
        comment = "Rất tốt! Bạn nhận diện nguy cơ và xử lý tình huống rất vững.";
    } else if (accuracy >= 50) {
        comment = "Khá ổn! Bạn đã nắm được nhiều nguyên tắc an toàn cơ bản.";
    }

    const stepElem = document.getElementById("thStepText");
    if (stepElem) stepElem.innerText = `HOÀN THÀNH ${total} / ${total} TÌNH HUỐNG`;

    const modeElem = document.getElementById("footerModeText");
    if (modeElem) modeElem.innerText = "KẾT QUẢ TỔNG HỢP";

    document.getElementById("questionSection").style.display = "none";
    const resultSection = document.getElementById("resultSection");
    resultSection.className = "result-box-visible";
    resultSection.innerHTML = `
        <div class="res-header-correct">
            <div class="res-title-correct">
                <span>Kết quả luyện tập Tình huống</span>
            </div>
            <div class="res-badge-icon">🏆</div>
        </div>

        <div class="explanation-card-green">
            <h4>Tổng kết lượt luyện tập (15 tình huống)</h4>
            <p>
                • Số tình huống xử lý đúng: <strong>${correctAnswersCount} / ${total} câu</strong><br>
                • Tỷ lệ chính xác: <strong>${accuracy}%</strong><br>
                • Tổng điểm đạt được: <strong>${totalScore} điểm</strong><br>
                • Nhận xét: <strong>${comment}</strong>
            </p>
        </div>

        <div class="action-buttons-group">
            <button class="btn-action-outline" onclick="startNewSession()">LƯỢT MỚI (KHÔNG TRÙNG)</button>
            <button class="btn-action-primary" onclick="window.location.href='dashboard.html'">VỀ DASHBOARD &rarr;</button>
        </div>
    `;
}
function recordCompletedItem(itemId) {
    if (!itemId) return;
    let doneIds = [];
    try {
        doneIds = JSON.parse(localStorage.getItem("roadwise_done_ids") || "[]");
        if (!Array.isArray(doneIds)) doneIds = [];
    } catch (e) {
        doneIds = [];
    }

    if (!doneIds.includes(itemId) && doneIds.length < 100) {
        doneIds.push(itemId);
        localStorage.setItem("roadwise_done_ids", JSON.stringify(doneIds));
        localStorage.setItem("roadwise_completed", doneIds.length);
    }
}