// Dữ liệu hồ sơ học tập chuẩn hóa từ các tệp Word thực hành của sinh viên Chu Thị Hoài Thương
window.PORTFOLIO_DATA = {
  liveBaseUrl: "https://hoangan131106-hvan.github.io/portfolio-hoai-thuong/",
  student: {
    fullName: "Chu Thị Hoài Thương",
    shortName: "Hoài Thương",
    monogram: "HT",
    studentId: "25010163",
    classCode: "VNU1001 1",
    major: "Sư phạm Khoa học tự nhiên",
    faculty: "Khoa Sư phạm",
    university: "Trường Đại học Giáo dục, ĐHQGHN",
    universityShort: "UEd, ĐHQGHN",
    course: "Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo",
    instructor: "TS. Kim Mạnh Tuấn",
    hobbies: ["Làm đồ thủ công", "Nghe nhạc", "Chạy bộ"],
    intro:
      "Tôi là Chu Thị Hoài Thương, sinh viên ngành Sư phạm Khoa học tự nhiên, Trường Đại học Giáo dục, ĐHQGHN (MSV: 25010163). Bên cạnh thời gian học tập, tôi yêu thích làm đồ thủ công, nghe nhạc và chạy bộ. Các hoạt động này giúp tôi giữ sự cân bằng trong sinh hoạt và hỗ trợ tư duy sáng tạo khi thiết kế học liệu.",
    purpose:
      "Hồ sơ học tập được xây dựng nhằm tập hợp, lưu trữ và hệ thống hóa các sản phẩm đã hoàn thành trong học phần Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo. Qua hồ sơ này, tôi có cơ sở rà soát quá trình học tập, tự đánh giá năng lực đã tích lũy và xác định hướng phát triển chuyên môn cho nghề nghiệp sư phạm."
  },

  learningGoals: [
    {
      id: "goal-1",
      title: "Tổ chức và quản lý dữ liệu",
      desc: "Chuẩn hóa cấu trúc thư mục cá nhân, đặt tên tệp thống nhất theo quy ước và thiết lập sao lưu trên nhiều nền tảng.",
      icon: "folder"
    },
    {
      id: "goal-2",
      title: "Tìm kiếm và thẩm định nguồn học thuật",
      desc: "Tìm kiếm tài liệu bằng từ khóa song ngữ, chọn lọc và đánh giá độ tin cậy trên các cơ sở dữ liệu uy tín (Google Scholar, OpenAlex, ERIC, VNU-LIC).",
      icon: "search"
    },
    {
      id: "goal-3",
      title: "Cộng tác trực tuyến trong dự án nhóm",
      desc: "Vận dụng Trello, Google Docs, Google Drive và Zalo để phân công nhiệm vụ, đồng biên soạn và theo dõi tiến độ nhóm.",
      icon: "users"
    },
    {
      id: "goal-4",
      title: "Kỹ thuật viết Prompt và thiết kế học liệu",
      desc: "Xây dựng câu lệnh có cấu trúc (gán vai trò, suy luận từng bước, ví dụ mẫu) và phối hợp AI tạo sinh khi thiết kế học liệu môn Khoa học tự nhiên.",
      icon: "sparkles"
    },
    {
      id: "goal-5",
      title: "Tư duy phản biện và sử dụng AI có trách nhiệm",
      desc: "Duy trì tư duy độc lập, đối chiếu thông tin từ nguồn gốc, tuân thủ liêm chính học thuật và áp dụng bộ 7 nguyên tắc cá nhân khi dùng AI.",
      icon: "shield"
    }
  ],

  tools: [
    { name: "ChatGPT", role: "Câu lệnh và kịch bản", icon: "chatgpt" },
    { name: "Gemini", role: "Tra cứu số liệu gốc", icon: "gemini" },
    { name: "Grok 2", role: "Gợi ý thị giác và màu sắc", icon: "grok" },
    { name: "Canva", role: "Biên tập Infographic", icon: "canva" },
    { name: "Trello", role: "Quản lý tiến độ nhóm", icon: "trello" },
    { name: "Google Docs", role: "Đồng biên soạn văn bản", icon: "docs" },
    { name: "Google Drive", role: "Lưu trữ và phân quyền", icon: "drive" },
    { name: "OpenAlex và ERIC", role: "Tra cứu học thuật", icon: "scholar" }
  ],

  reflections: [
    {
      id: "learned",
      quote:
        "Qua 6 bài thực hành, tôi đã rèn luyện các kỹ năng quản lý dữ liệu cá nhân, tìm kiếm và đánh giá tài liệu khoa học, cộng tác nhóm trực tuyến, thiết kế câu lệnh (prompt) và ứng dụng AI trong học tập. Quá trình này giúp tôi biết cách chọn công cụ phù hợp cho từng yêu cầu cụ thể.",
      label: "Kiến thức và kỹ năng tích lũy",
      sub: "6 bài thực hành học phần"
    },
    {
      id: "challenges",
      quote:
        "Trong quá trình thực hiện, tôi gặp một số hạn chế khi chọn lọc nguồn tài liệu tin cậy, diễn đạt câu lệnh đủ rõ ràng và kiểm soát sai sót trong kết quả do AI tạo ra. Việc thử nghiệm lặp lại, đối chiếu nguồn gốc và tự kiểm chứng đã giúp tôi khắc phục dần các khó khăn này.",
      label: "Khó khăn và hướng khắc phục",
      sub: "Kiểm chứng và phản biện"
    },
    {
      id: "future",
      quote:
        "Trong thời gian tới, tôi dự định tiếp tục cập nhật các công cụ số phù hợp, cải thiện kỹ năng xử lý thông tin và biên tập học liệu, nhằm phục vụ hiệu quả hơn cho nghiên cứu học thuật và hoạt động dạy học môn Khoa học tự nhiên.",
      label: "Định hướng phát triển",
      sub: "Chuyên ngành Sư phạm KHTN"
    }
  ],

  aiPrinciples: [
    {
      num: "01",
      title: "Hỗ trợ, không làm thay",
      desc: "Chỉ sử dụng AI để gợi ý ý tưởng, giải thích khái niệm và hỗ trợ lập dàn ý; không giao cho AI hoàn thành toàn bộ bài làm."
    },
    {
      num: "02",
      title: "Kiểm chứng thông tin",
      desc: "Luôn đối chiếu thông tin do AI cung cấp với giáo trình, bài báo khoa học hoặc các nguồn học thuật đáng tin cậy."
    },
    {
      num: "03",
      title: "Chủ động biên tập",
      desc: "Trực tiếp chỉnh sửa, bổ sung và diễn đạt lại nội dung bằng quan điểm, ngôn ngữ và lập luận của bản thân."
    },
    {
      num: "04",
      title: "Minh bạch khai báo",
      desc: "Ghi rõ công cụ AI đã sử dụng và phạm vi hỗ trợ khi có yêu cầu từ giảng viên hoặc quy định của nhà trường."
    },
    {
      num: "05",
      title: "Không sao chép, đạo văn",
      desc: "Không sao chép nguyên văn nội dung do AI tạo ra hoặc trích dùng tài liệu của người khác mà không ghi nguồn."
    },
    {
      num: "06",
      title: "Bảo vệ dữ liệu cá nhân",
      desc: "Không tải lên thông tin cá nhân nhạy cảm hoặc tài liệu riêng tư vào các công cụ AI khi chưa được cho phép."
    },
    {
      num: "07",
      title: "Chịu trách nhiệm cuối cùng",
      desc: "Chịu trách nhiệm hoàn toàn về độ chính xác, tính trung thực và chất lượng của sản phẩm học tập nộp cho học phần."
    }
  ],

  projects: [
    {
      id: "bt1",
      number: "Bài thực hành 01",
      shortNum: "BT 01",
      waxSeal: "File Explorer",
      category: "data",
      categoryLabel: "DỮ LIỆU VÀ LƯU TRỮ",
      shortTitle: "Tổ chức dữ liệu cá nhân",
      impactStat: "5 nhóm thư mục, 30 bước Explorer",
      toolsUsed: ["Windows File Explorer", "Google Drive", "OneDrive"],
      title: "Tổ chức và quản lý dữ liệu cá nhân",
      sourceFile: "tmpyqw2dz_thuchanh_chuthihoaithuong.docx",
      docFile: {
        name: "BaiTap01_ThucHanh_QuanLyDuLieu_ChuThiHoaiThuong.docx",
        path: "assets/docs/BaiTap01_ThucHanh_QuanLyDuLieu_ChuThiHoaiThuong.docx",
        size: "2.6 MB",
        title: "Báo cáo thực hành quản lý tệp tin và thư mục (30 ảnh minh chứng)"
      },
      summary:
        "Xây dựng cây thư mục DU_LIEU_CA_NHAN gồm 5 phân nhóm, thực hành các thao tác quản lý tệp trên Windows File Explorer và thiết lập phương án sao lưu trên Google Drive và OneDrive.",
      objective:
        "Xây dựng cấu trúc lưu trữ dữ liệu cá nhân có hệ thống, thuận tiện cho việc tìm kiếm, quản lý và bảo toàn dữ liệu thông qua sao lưu định kỳ.",
      deliverables:
        "Báo cáo tổ chức dữ liệu cá nhân, cấu trúc thư mục trước và sau sắp xếp (5 nhóm chính), quy trình thao tác File Explorer (30 ảnh minh chứng) và phương án sao lưu đám mây.",
      process: [
        "Khảo sát thực trạng tệp tin trên Desktop và OneDrive, ghi nhận tình trạng lưu trữ phân tán và cách đặt tên chưa đồng nhất.",
        "Thiết kế thư mục gốc DU_LIEU_CA_NHAN gồm 5 nhóm chức năng: Học tập, Hình ảnh và Video, Công việc, Tài liệu cá nhân và Lưu trữ.",
        "Thực hành quản trị tệp trên Windows File Explorer: tạo thư mục ThucHanh_ChuThiHoaiThuong và thư mục con TaiLieu; tạo tệp GhiChu.txt, đổi tên thành GhiChuQuanTrong.txt; sao chép (Copy và Paste), di chuyển (Cut và Paste) tệp DiChuyen.txt; xóa tạm vào Recycle Bin, xóa vĩnh viễn (Shift + Delete) và khôi phục (Restore).",
        "Kiểm tra khả năng truy xuất tệp sau khi sắp xếp và đồng bộ bản sao lưu trên Google Drive cùng OneDrive."
      ],
      folderTree: [
        { name: "DU_LIEU_CA_NHAN/", note: "Thư mục gốc chuẩn hóa", level: 0 },
        { name: "01_Hoc_tap/", note: "Bài giảng, giáo trình, bài tập học phần", level: 1 },
        { name: "02_Hinh_anh_Video/", note: "Học liệu trực quan, minh chứng thực hành", level: 1 },
        { name: "03_Cong_viec/", note: "Dự án nhóm, hoạt động ngoại khóa", level: 1 },
        { name: "04_Tai_lieu_ca_nhan/", note: "Hồ sơ sinh viên, biểu mẫu cần thiết", level: 1 },
        { name: "05_Luu_tru/", note: "Bản sao lưu định kỳ và tài liệu lưu kho", level: 1 },
        { name: "ThucHanh_ChuThiHoaiThuong/", note: "Thư mục thực hành File Explorer (TaiLieu/, GhiChuQuanTrong.txt)", level: 0 }
      ],
      explorerSteps: [
        { step: "Khởi tạo", detail: "Mở File Explorer, truy cập Documents, tạo thư mục ThucHanh_ChuThiHoaiThuong và thư mục con TaiLieu." },
        { step: "Tạo và đổi tên", detail: "Tạo tệp GhiChu.txt và đổi tên (Rename) thành GhiChuQuanTrong.txt theo quy ước thống nhất." },
        { step: "Sao chép và di chuyển", detail: "Dùng Copy và Paste đưa GhiChuQuanTrong.txt vào TaiLieu; tạo và dùng Cut và Paste chuyển DiChuyen.txt sang vị trí mới." },
        { step: "Xóa và khôi phục", detail: "Phân biệt thao tác Delete (chuyển vào Recycle Bin để có thể Restore) với Shift + Delete (xóa vĩnh viễn)." }
      ],
      outcome:
        "Dữ liệu cá nhân được phân loại rõ ràng, rút ngắn thời gian tìm kiếm và giảm nguy cơ thất lạc tệp. Quá trình thực hành giúp hình thành thói quen đặt tên tệp nhất quán và sao lưu định kỳ trên nhiều nền tảng.",
      evidenceImages: [
        {
          src: "assets/evidence/bt1_folder_setup.png",
          caption: "Thiết lập thư mục thực hành ThucHanh_ChuThiHoaiThuong trên Windows File Explorer"
        },
        {
          src: "assets/evidence/bt1_explorer.png",
          caption: "Thao tác tạo thư mục con TaiLieu, đổi tên tệp GhiChuQuanTrong.txt và quản lý tệp"
        },
        {
          src: "assets/evidence/bt1_recycle_restore.png",
          caption: "Thực hành xóa tệp và khôi phục dữ liệu từ Recycle Bin"
        }
      ],
      cardStyle: "dark-rose"
    },
    {
      id: "bt2",
      number: "Bài thực hành 02",
      shortNum: "BT 02",
      waxSeal: "16 Nguồn tin",
      category: "data",
      categoryLabel: "NGHIÊN CỨU HỌC THUẬT",
      shortTitle: "Tìm kiếm và đánh giá thông tin",
      impactStat: "16 nguồn, 7 nguồn Hạng A",
      toolsUsed: ["Google Scholar", "OpenAlex", "ERIC", "VNU-LIC"],
      title: "Tìm kiếm và đánh giá độ tin cậy 16 nguồn học thuật",
      sourceFile: "tmp9zhfch_25010163_chuthihoaithuong_baocaotimkiemdanhgiathongtin.docx",
      docFile: {
        name: "BaiTap02_TimKiemDanhGiaThongTin_ChuThiHoaiThuong.docx",
        path: "assets/docs/BaiTap02_TimKiemDanhGiaThongTin_ChuThiHoaiThuong.docx",
        size: "34 KB",
        title: "Báo cáo tìm kiếm và đánh giá thông tin học thuật (3 bảng tổng hợp và 16 nguồn)"
      },
      summary:
        "Khảo sát khoảng 40 tài liệu từ Google Scholar, OpenAlex, ERIC và VNU-LIC về chủ đề Bài toán mở gắn thực tiễn trong dạy học Phương trình (Toán 8), sau đó sàng lọc và chấm điểm 16 nguồn theo khung 5 tiêu chí (thang 15 điểm).",
      objective:
        "Rèn luyện kỹ năng tìm kiếm tài liệu bằng từ khóa song ngữ, chọn lọc nguồn tin và đánh giá độ tin cậy học thuật phục vụ nghiên cứu chuyên ngành Sư phạm.",
      deliverables:
        "Báo cáo tìm kiếm và đánh giá thông tin học thuật gồm Bảng 1 (5 nhóm nguồn khai thác), Bảng 2 (Thang chấm 5 tiêu chí), Bảng 3 (Xếp hạng 16 nguồn: 7 hạng A, 8 hạng B, 1 hạng D) và danh mục trích dẫn chuẩn Harvard trong tệp Word.",
      topicDetail:
        "Chủ đề: “Bài toán mở gắn với thực tiễn trong dạy học chủ đề Phương trình (Toán 8) nhằm phát triển năng lực giải quyết vấn đề toán học” (ưu tiên giai đoạn 2015–2026 kết hợp tài liệu kinh điển; tài liệu tiếng Việt và tiếng Anh).",
      process: [
        "Xác định 3 câu hỏi tìm hiểu chính: định nghĩa bài toán mở, tác động của bối cảnh thực tiễn đến năng lực giải quyết vấn đề (GQVĐ) và tình hình nghiên cứu tại Việt Nam theo Chương trình GDPT 2018.",
        "Truy vấn bằng từ khóa tiếng Việt (“bài toán mở”, “tình huống” AND “phương trình” AND “Toán 8”) và tiếng Anh (“open-ended problem*” AND mathematics, “open modelling problems”, “cognitive demand”) trên Google Scholar, OpenAlex, ERIC, VNU-LIC, kết hợp lần theo danh mục tài liệu gốc (snowballing).",
        "Sàng lọc từ khoảng 40 tài liệu ban đầu xuống 16 nguồn đại diện gồm 9 bài báo khoa học, 3 sách chuyên khảo, 1 báo cáo nghiên cứu, 2 văn bản khung chính thức và 1 nguồn mở dùng để đối chiếu.",
        "Chấm điểm theo 5 tiêu chí: Tác giả, Cơ quan xuất bản, Phương pháp nghiên cứu, Lượt trích dẫn (tra cứu trên OpenAlex ngày 26/10/2026) và Tính cập nhật. Mỗi tiêu chí từ 1 đến 3 điểm, tổng điểm tối đa là 15."
      ],
      sourcesTable: [
        { stt: 1, doc: "Bộ GD&ĐT (2018), Chương trình GDPT môn Toán", scores: "3-3-3-3-3", total: 15, rank: "A", note: "Văn bản pháp quy nêu yêu cầu cần đạt chủ đề Phương trình lớp 8 và năng lực GQVĐ" },
        { stt: 2, doc: "OECD (2023), Khung đánh giá PISA 2022 (DOI)", scores: "3-3-3-3-3", total: 15, rank: "A", note: "Định nghĩa năng lực toán học và 4 bối cảnh thực tiễn; 341 lượt trích dẫn" },
        { stt: 3, doc: "Schukajlow et al. (2023), Educational Studies in Mathematics", scores: "3-3-3-2-3", total: 14, rank: "A", note: "Thực nghiệm so sánh gợi ý; chỉ ra 4 rào cản khi giải bài toán mở thiếu dữ kiện" },
        { stt: 4, doc: "Stein, Grover & Henningsen (1996), AERJ", scores: "3-3-3-3-1", total: 13, rank: "A", note: "Phân tích 144 nhiệm vụ toán học; 1.311 lượt trích dẫn" },
        { stt: 5, doc: "Boaler (1998), Journal for Research in Mathematics Education", scores: "3-3-3-3-1", total: 13, rank: "A", note: "Nghiên cứu dọc 3 năm so sánh dạy học mở và đóng; 598 lượt trích dẫn" },
        { stt: 6, doc: "Palm (2008), Educational Studies in Mathematics", scores: "3-3-3-3-1", total: 13, rank: "A", note: "Thực nghiệm tính xác thực trên 161 học sinh; 196 lượt trích dẫn" },
        { stt: 7, doc: "Nguyễn Bá Kim (2015), NXB Đại học Sư phạm", scores: "3-3-2-3-2", total: 13, rank: "A", note: "Giáo trình nền tảng về tình huống gợi vấn đề tại Việt Nam" },
        { stt: 8, doc: "Yeo (2017), Int. Journal of Science & Math Education", scores: "3-3-2-2-2", total: 12, rank: "B", note: "Khung phân loại độ mở của nhiệm vụ toán học theo 5 chiều; 70 lượt trích dẫn" },
        { stt: 9, doc: "Pólya (1945), Princeton University Press", scores: "3-3-2-3-1", total: 12, rank: "B", note: "Tác phẩm kinh điển về mô hình 4 bước giải toán; hơn 3.600 lượt trích dẫn" },
        { stt: 10, doc: "Becker & Shimada (1997), NCTM", scores: "3-3-2-3-1", total: 12, rank: "B", note: "Tài liệu gốc về cách tiếp cận mở của Nhật Bản; 294 lượt trích dẫn" },
        { stt: 11, doc: "Nguyễn Dương Hoàng & Trương Minh Kha (2026), TC KH ĐH Đồng Tháp", scores: "3-2-2-1-3", total: 11, rank: "B", note: "Đề xuất quy trình 4 bước và thử nghiệm dạy học phương trình gắn thực tiễn (40 HS)" },
        { stt: 12, doc: "Nguyễn Trung Hiếu & Lê Thị Phương Thảo (2025), TC KH ĐH Đồng Tháp", scores: "2-2-2-1-3", total: 10, rank: "B", note: "Trực tiếp về chủ đề Phương trình Toán 8; nêu quy trình thiết kế và 2 tình huống mẫu" },
        { stt: 13, doc: "Nguyễn Ái Quốc & Nguyễn Phúc Anh Thư (2026), Tạp chí Giáo dục", scores: "2-2-2-1-3", total: 10, rank: "B", note: "Trùng khớp cao với đề tài: lập phương trình Toán 8 và năng lực GQVĐ toán học" },
        { stt: 14, doc: "Trần Vui (2014), VNU Journal of Science: Education Research", scores: "3-2-2-1-2", total: 10, rank: "B", note: "Kết nối bài toán mở với mô hình nghiên cứu bài học (Lesson Study) tại Việt Nam" },
        { stt: 15, doc: "Pehkonen (1997), Báo cáo ĐH Helsinki (ERIC)", scores: "3-2-2-2-1", total: 10, rank: "B", note: "Định nghĩa bài toán mở theo trạng thái xuất phát và trạng thái đích" },
        { stt: 16, doc: "HoaTieu.vn (n.d.), Trang chia sẻ giáo án phổ thông", scores: "1-1-1-1-1", total: 5, rank: "D", note: "Không rõ tác giả và không qua phản biện; chỉ giữ lại để đối chiếu mức độ tin cậy" }
      ],
      outcome:
        "Quá trình thực hiện rút ra 3 điểm cần lưu ý: (1) nên kết hợp nhiều cơ sở dữ liệu học thuật (sử dụng OpenAlex thay thế Microsoft Academic đã ngừng hoạt động); (2) kỹ thuật lần theo tài liệu tham khảo (snowballing) hỗ trợ tìm về tài liệu gốc kinh điển; (3) điểm số xếp hạng cần xem xét cùng vai trò của tài liệu trong bài nghiên cứu thay vì chỉ căn cứ vào số lượt trích dẫn.",
      evidenceImages: [],
      cardStyle: "blush-light"
    },
    {
      id: "bt3",
      number: "Bài thực hành 03",
      shortNum: "BT 03",
      waxSeal: "Nhóm 15",
      category: "collab",
      categoryLabel: "CỘNG TÁC TRỰC TUYẾN",
      shortTitle: "Dự án Nhóm 15 với Trello và Docs",
      impactStat: "5 thành viên, 3 nền tảng cộng tác",
      toolsUsed: ["Trello", "Google Docs", "Google Drive", "Zalo"],
      title: "Ứng dụng công cụ hợp tác trực tuyến trong dự án Nhóm 15",
      sourceFile: "tmpvikbwb_cns_qhs_baitapnhom15_25010163_chuthihoaithuong.docx",
      docFile: {
        name: "BaiTap03_HopTacTrucTuyen_Nhom15_ChuThiHoaiThuong.docx",
        path: "assets/docs/BaiTap03_HopTacTrucTuyen_Nhom15_ChuThiHoaiThuong.docx",
        size: "1.1 MB",
        title: "Báo cáo thực hành công cụ hợp tác trực tuyến (Nhóm 15)"
      },
      summary:
        "Phối hợp cùng 5 thành viên Nhóm 15 trong 1 tuần (09/11 đến 15/11/2026) để hoàn thiện Tài liệu ôn tập và Kế hoạch học tập môn Công nghệ số và AI bằng Trello, Google Docs, Google Drive và nhóm Zalo.",
      objective:
        "Rèn luyện kỹ năng lập kế hoạch công việc, đồng biên soạn tài liệu theo thời gian thực và quản lý kho dữ liệu chung qua các công cụ cộng tác trực tuyến.",
      deliverables:
        "Bảng quản lý công việc Trello Nhóm 15, tài liệu ôn tập chung trên Google Docs (trực tiếp biên soạn mục “Khái niệm cơ bản về công nghệ số”), hệ thống 3 thư mục phân cấp trên Google Drive và báo cáo tổng kết trải nghiệm nhóm.",
      teamInfo:
        "Nhóm 15 gồm 5 thành viên: Bùi Đức Toàn, Chu Thị Hoài Thương, Văn Hà Tiên, Vũ Thùy Trang và Chu Vân Anh. Thời gian thực hiện: 09/11 đến 15/11/2026.",
      process: [
        "Quản lý tiến độ bằng Trello: tạo bảng “Ôn tập Nhập môn Công nghệ số và Trí tuệ nhân tạo - Nhóm 15” gồm 3 cột Cần làm, Đang thực hiện và Hoàn thành; gắn tài khoản @25010163hoaithuong cùng hạn hoàn thành cụ thể cho 3 đầu việc.",
        "Đồng biên soạn trên Google Docs: trực tiếp soạn thảo mục “1. Khái niệm cơ bản về công nghệ số”, dùng tính năng Bình luận (Comments) để góp ý cho phần nội dung của thành viên khác và theo dõi lịch sử chỉnh sửa.",
        "Tổ chức tài nguyên trên Google Drive: tạo thư mục chung gồm 3 thư mục con (Tài liệu chính, Hình ảnh minh họa, File phụ) và cấp quyền chỉnh sửa cho cả 5 thành viên.",
        "Kết hợp nhóm Zalo để trao đổi tiến độ, thống nhất cách trình bày và xử lý kịp thời tình huống chỉnh sửa chồng chéo."
      ],
      challengesTable: [
        {
          challenge: "Một số thành viên có lịch học và lịch cá nhân bận nên phản hồi chậm.",
          solution: "Gắn thẻ tên trực tiếp trên thẻ Trello có ghi rõ hạn hoàn thành và nhắc tiến độ trong nhóm Zalo."
        },
        {
          challenge: "Chưa thống nhất ngay cách trình bày chủ đề AI và có thời điểm hai thành viên chỉnh cùng một đoạn trên Google Docs.",
          solution: "Trao đổi qua tính năng Bình luận của Google Docs, thống nhất theo đa số và chốt lại phương án trên nhóm Zalo."
        },
        {
          challenge: "Giai đoạn đầu chưa phân loại rạch ròi tài liệu chung của nhóm trên Google Drive.",
          solution: "Sắp xếp lại thành 3 thư mục con rõ mục đích: Tài liệu chính, Hình ảnh minh họa và File phụ."
        }
      ],
      outcome:
        "Nhóm hoàn thành sản phẩm đúng thời hạn, duy trì quy trình phối hợp thống nhất và hạn chế tình trạng gửi nhiều phiên bản tệp rời rạc. Thực hành cho thấy hiệu quả cộng tác trực tuyến phụ thuộc lớn vào sự chủ động trao đổi và tính kỷ luật của từng thành viên.",
      evidenceImages: [
        {
          src: "assets/evidence/bt3_trello_board.png",
          caption: "Bảng Trello Nhóm 15 gồm 3 cột Cần làm, Đang thực hiện và Hoàn thành"
        },
        {
          src: "assets/evidence/bt3_trello_card.png",
          caption: "Chi tiết thẻ công việc cá nhân kèm danh mục kiểm tra và hạn hoàn thành"
        },
        {
          src: "assets/evidence/bt3_google_docs.png",
          caption: "Tài liệu ôn tập chung trên Google Docs, mục 1 do Chu Thị Hoài Thương biên soạn"
        },
        {
          src: "assets/evidence/bt3_google_drive.png",
          caption: "Cấu trúc 3 thư mục phân cấp của Nhóm 15 trên Google Drive VNU"
        }
      ],
      cardStyle: "dusty-split"
    },
    {
      id: "bt4",
      number: "Bài thực hành 04",
      shortNum: "BT 04",
      waxSeal: "9 Prompts",
      category: "collab",
      categoryLabel: "KỸ THUẬT VIẾT PROMPT",
      shortTitle: "Kỹ năng viết Prompt hiệu quả",
      impactStat: "9 Prompts, Tác vụ 2 đạt 20/20đ",
      toolsUsed: ["ChatGPT", "Role Prompting", "Chain-of-Thought", "Few-shot"],
      title: "Phát triển kỹ năng viết Prompt trong học tập",
      sourceFile: "tmpqvtjrk_cns_ctht.docx",
      docFile: {
        name: "BaiTap04_KyNangVietPrompt_ChuThiHoaiThuong.docx",
        path: "assets/docs/BaiTap04_KyNangVietPrompt_ChuThiHoaiThuong.docx",
        size: "3.3 MB",
        title: "Báo cáo thực hành kỹ năng viết Prompt (9 câu lệnh và 32 ảnh đối chứng)"
      },
      summary:
        "Thiết kế và thử nghiệm đối chứng 9 phiên bản câu lệnh (Cơ bản, Cải tiến, Nâng cao) trên ChatGPT cho 3 tác vụ học tập sư phạm, chấm điểm theo 4 tiêu chí và tổng hợp 8 nguyên tắc viết Prompt.",
      objective:
        "Thực hành các kỹ thuật viết câu lệnh có cấu trúc (gán vai trò, hướng dẫn suy luận từng bước, cung cấp ví dụ mẫu và ràng buộc nguồn) kết hợp quy trình tự kiểm chứng kết quả AI.",
      deliverables:
        "Báo cáo thực hành kỹ năng viết Prompt, bộ 9 câu lệnh kèm 32 ảnh chụp minh chứng hội thoại ChatGPT độc lập, bảng chấm điểm thang 1–5 và 8 nguyên tắc viết câu lệnh.",
      process: [
        "Lựa chọn 3 tác vụ học tập nối tiếp nhau: (1) tóm tắt bài báo khoa học của Nguyễn, T. T. N. (2024) về ứng dụng ChatGPT trong thiết kế bài giảng; (2) giải thích khái niệm “Dạy học giải quyết vấn đề” cho sinh viên sư phạm năm 2; (3) biên soạn 10 câu hỏi ôn tập chủ đề “Phương trình bậc nhất một ẩn” Toán 8 (6 câu trắc nghiệm, 4 câu tự luận theo ma trận 3–3–3–1).",
        "Xây dựng 3 phiên bản câu lệnh cho mỗi tác vụ: Cơ bản (ngắn gọn), Cải tiến (chỉ rõ đối tượng, cấu trúc và độ dài) và Nâng cao (kết hợp gán vai trò, suy luận từng bước, ví dụ mẫu Few-shot và ràng buộc nguồn).",
        "Thử nghiệm từng câu lệnh trên ChatGPT trong các phiên hội thoại tách biệt nhằm tránh ảnh hưởng ngữ cảnh từ phiên trước.",
        "Chấm điểm kết quả theo thang 1–5 trên 4 tiêu chí (Độ chính xác, Tính đầy đủ, Đúng cấu trúc, Mức độ phù hợp với người học) và ghi nhận các lỗi cụ thể."
      ],
      promptExperiments: [
        {
          taskId: "t1",
          taskTitle: "Tác vụ 1: Tóm tắt bài báo khoa học",
          target: "Nguyễn, T. T. N. (2024), Ứng dụng ChatGPT trong thiết kế bài giảng",
          versions: {
            basic: {
              label: "Cơ bản",
              score: "10/20đ (3-3-2-2)",
              prompt: "Tóm tắt bài báo sau: Nguyễn, T. T. N. (2024). Tổng quan nghiên cứu về ứng dụng ChatGPT trong dạy học và đánh giá ứng dụng ChatGPT vào việc thiết kế bài giảng. Tạp chí Giáo dục, 24(Đặc biệt 9), 21–26.",
              critique: "AI tự chia thành 4 phần nhưng chủ yếu nhắc lại tiêu đề và hướng nghiên cứu chung; thiếu mục hạn chế và chưa điều chỉnh theo trình độ người đọc."
            },
            improved: {
              label: "Cải tiến",
              score: "15/20đ (3-3-5-4)",
              prompt: "Hãy tóm tắt bài báo học thuật dưới đây bằng tiếng Việt, dài khoảng 200 từ, cho sinh viên sư phạm năm 3. Trình bày theo 4 mục: (1) Vấn đề nghiên cứu, (2) Phương pháp, (3) Kết quả chính, (4) Hạn chế. Chỉ dùng thông tin có trong văn bản.",
              critique: "Đạt 5/5 điểm ở tiêu chí cấu trúc; mục Hạn chế nêu rõ chưa đủ căn cứ thay vì tự suy diễn nhờ yêu cầu ràng buộc nguồn."
            },
            advanced: {
              label: "Nâng cao",
              score: "17/20đ (4-4-5-4)",
              prompt: "Bạn là một trợ lý nghiên cứu giáo dục có kinh nghiệm hướng dẫn sinh viên đọc tài liệu học thuật. Nhiệm vụ: tóm tắt bài báo cho sinh viên sư phạm năm 3, dài khoảng 200 từ, bằng tiếng Việt theo 5 bước suy luận (xác định câu hỏi, phương pháp, kết quả, hạn chế, viết bản tóm tắt theo định dạng mẫu Few-shot). Không thêm thông tin ngoài văn bản; thiếu mục nào ghi rõ “bài không nêu”.",
              critique: "Chỉ rõ các thông tin còn thiếu và trình bày mạch lạc hơn. Tuy nhiên, kết quả cho thấy vẫn cần cung cấp toàn văn bài báo thay vì chỉ nêu thông tin thư mục."
            }
          }
        },
        {
          taskId: "t2",
          taskTitle: "Tác vụ 2: Giải thích khái niệm chuyên môn",
          target: "Khái niệm “Dạy học giải quyết vấn đề” cho sinh viên sư phạm năm 2",
          versions: {
            basic: {
              label: "Cơ bản",
              score: "13/20đ (4-3-3-3)",
              prompt: "Giải thích khái niệm dạy học giải quyết vấn đề.",
              critique: "Trình bày đúng định nghĩa, 4 bước và ví dụ Toán 8 nhưng thiếu phần phân biệt với dạy học thuyết giảng và chưa có câu hỏi tự kiểm tra."
            },
            improved: {
              label: "Cải tiến",
              score: "17/20đ (4-4-5-4)",
              prompt: "Hãy giải thích khái niệm “dạy học giải quyết vấn đề” cho sinh viên sư phạm năm 2 chưa học sâu về lý luận dạy học. Trình bày theo cấu trúc 4 mục: Định nghĩa ngắn gọn, Các bước cơ bản, Một ví dụ môn Toán lớp 8, Phân biệt với dạy học thuyết giảng. Độ dài 300–400 từ.",
              critique: "Đáp ứng đủ 4 mục và có bảng đối chiếu rõ ràng, nhưng ví dụ phương trình 10.000x = 50.000 còn thiên về thao tác tính toán đơn giản."
            },
            advanced: {
              label: "Nâng cao",
              score: "20/20đ (5-5-5-5)",
              prompt: "Bạn là một giảng viên lý luận dạy học giàu kinh nghiệm. Hãy giải thích khái niệm “dạy học giải quyết vấn đề” cho sinh viên sư phạm năm 2 theo 6 bước: (1) Mở bằng tình huống đời thường gợi trực giác; (2) Nêu định nghĩa chính xác; (3) Chỉ ra 3 đặc điểm cốt lõi; (4) Ví dụ Toán lớp 8 nối từng bước với từng đặc điểm; (5) Nêu hiểu lầm phổ biến và cách sửa; (6) Đặt 2 câu hỏi tự kiểm tra. Kèm đoạn mẫu phong cách “qua sông” (400–500 từ).",
              critique: "Đạt 20/20 điểm theo khung tự đánh giá. Cấu trúc dẫn dắt hợp lý từ tình huống thực tiễn đến định nghĩa, ví dụ Toán 8, hiểu lầm thường gặp và câu hỏi tự kiểm tra."
            }
          }
        },
        {
          taskId: "t3",
          taskTitle: "Tác vụ 3: Tạo bộ câu hỏi ôn tập Toán 8",
          target: "Chủ đề “Phương trình bậc nhất một ẩn”, ma trận 3–3–3–1",
          versions: {
            basic: {
              label: "Cơ bản",
              score: "11/20đ (3-3-2-3)",
              prompt: "Tạo câu hỏi ôn tập về phương trình bậc nhất một ẩn.",
              critique: "Tạo 18 câu, không đúng số lượng và ma trận nhận thức; câu 2 có hai phương án trả lời đều đúng."
            },
            improved: {
              label: "Cải tiến",
              score: "13/20đ (2-3-4-4)",
              prompt: "Hãy tạo 10 câu hỏi ôn tập về chủ đề “Phương trình bậc nhất một ẩn” cho học sinh lớp 8, gồm 6 trắc nghiệm 4 lựa chọn và 4 tự luận theo phân bố 3 nhận biết – 3 thông hiểu – 3 vận dụng – 1 vận dụng cao, kèm đáp án và lời giải ngắn gọn.",
              critique: "Đủ 10 câu nhưng lệch ma trận thực tế (3–3–2–2); câu 6 không có phương án đúng và câu 8 thiếu phương trình trong đề."
            },
            advanced: {
              label: "Nâng cao",
              score: "12/20đ (3-2-3-4)",
              prompt: "Bạn là giáo viên Toán THCS từng biên soạn đề kiểm tra theo CT GDPT 2018. Tạo bộ 10 câu (6 TN + 4 TL, phân bố 3–3–3–1) theo 4 bước: (1) Liệt kê kiến thức phủ; (2) Viết đề và tự giải từng bước để kiểm tra đáp án; (3) Thiết kế đáp án nhiễu theo lỗi sai thường gặp của học sinh; (4) Rà soát trùng ý. Kèm 1 câu mẫu Few-shot.",
              critique: "Yêu cầu tự giải giúp AI phát hiện lỗi ở câu 4 và giải thích phương án nhiễu rõ hơn, nhưng kết quả vẫn còn thiếu sót và đòi hỏi người học giải lại độc lập."
            }
          }
        }
      ],
      promptScores: [
        { task: "Tác vụ 1: Tóm tắt bài báo", version: "Cơ bản", acc: 3, comp: 3, struct: 2, fit: 2, note: "Tự chia 4 phần, thiếu mục hạn chế, nội dung còn chung chung." },
        { task: "Tác vụ 1: Tóm tắt bài báo", version: "Cải tiến", acc: 3, comp: 3, struct: 5, fit: 4, note: "Đúng 4 mục yêu cầu; ghi rõ khi chưa đủ căn cứ thay vì suy diễn." },
        { task: "Tác vụ 1: Tóm tắt bài báo", version: "Nâng cao", acc: 4, comp: 4, struct: 5, fit: 4, note: "Chỉ rõ phần thông tin thiếu; còn một điểm chưa nhất quán ở bước 2." },
        { task: "Tác vụ 2: Giải thích khái niệm", version: "Cơ bản", acc: 4, comp: 3, struct: 3, fit: 3, note: "Đúng định nghĩa và ví dụ nhưng thiếu phần so sánh và câu hỏi tự kiểm tra." },
        { task: "Tác vụ 2: Giải thích khái niệm", version: "Cải tiến", acc: 4, comp: 4, struct: 5, fit: 4, note: "Đủ 4 phần, có bảng so sánh với dạy học thuyết giảng; ví dụ còn đơn giản." },
        { task: "Tác vụ 2: Giải thích khái niệm", version: "Nâng cao", acc: 5, comp: 5, struct: 5, fit: 5, note: "Đạt 20/20 điểm: mở từ tình huống thực tiễn, liên kết các đặc điểm, nêu hiểu lầm và 2 câu tự kiểm tra." },
        { task: "Tác vụ 3: Đề ôn Toán 8", version: "Cơ bản", acc: 3, comp: 3, struct: 2, fit: 3, note: "Tạo 18 câu sai cơ cấu; câu 2 có hai phương án đều đúng." },
        { task: "Tác vụ 3: Đề ôn Toán 8", version: "Cải tiến", acc: 2, comp: 3, struct: 4, fit: 4, note: "Đủ 10 câu nhưng lệch ma trận (3–3–2–2); câu 6 lỗi đáp án, câu 8 thiếu đề." },
        { task: "Tác vụ 3: Đề ôn Toán 8", version: "Nâng cao", acc: 3, comp: 2, struct: 3, fit: 4, note: "Phân tích đáp án nhiễu theo lỗi học sinh; AI tự phát hiện lỗi câu 4 nhưng vẫn cần kiểm tra độc lập." }
      ],
      promptTips: [
        "1. Nêu rõ đối tượng người học và mục đích sử dụng.",
        "2. Chỉ định cụ thể cấu trúc, số mục, độ dài và số lượng câu hỏi.",
        "3. Gán vai trò chuyên môn (Role prompting) gắn với tiêu chuẩn đầu ra.",
        "4. Yêu cầu trình bày các bước xử lý chính và tự giải lại để kiểm tra đáp án.",
        "5. Cung cấp ví dụ mẫu (Few-shot) theo đúng định dạng mong muốn.",
        "6. Ràng buộc phạm vi dữ liệu: “chỉ dựa trên văn bản cung cấp, thiếu thì ghi rõ”.",
        "7. Luôn tự kiểm chứng và giải lại các bài toán trước khi sử dụng.",
        "8. Xác lập sẵn tiêu chí đánh giá để rà soát và điều chỉnh câu lệnh qua từng vòng."
      ],
      outcome:
        "Kết quả thực nghiệm cho thấy mức độ cụ thể của câu lệnh ảnh hưởng trực tiếp đến chất lượng phản hồi (Tác vụ 2 phiên bản nâng cao đạt 5/5 trên cả 4 tiêu chí). Tuy vậy, câu lệnh chi tiết không thay thế được nguồn dữ liệu đầu vào đầy đủ và bước tự kiểm chứng của người học.",
      evidenceImages: [
        {
          src: "assets/evidence/bt4_prompt_task1.png",
          caption: "Minh chứng thử nghiệm Tác vụ 1: Tóm tắt bài báo học thuật trên ChatGPT"
        },
        {
          src: "assets/evidence/bt4_prompt_task2.png",
          caption: "Minh chứng thử nghiệm Tác vụ 2: Giải thích khái niệm Dạy học giải quyết vấn đề"
        },
        {
          src: "assets/evidence/bt4_prompt_task3.png",
          caption: "Minh chứng thử nghiệm Tác vụ 3: Bộ câu hỏi ôn tập Phương trình bậc nhất một ẩn Toán 8"
        }
      ],
      cardStyle: "rose-soft"
    },
    {
      id: "bt5",
      number: "Bài thực hành 05",
      shortNum: "BT 05",
      waxSeal: "Gen AI STEM",
      category: "ai",
      categoryLabel: "AI TẠO SINH VÀ STEM",
      shortTitle: "Infographic STEM đa nền tảng",
      impactStat: "3 công cụ AI, Draft 1 sang Canva A4",
      toolsUsed: ["ChatGPT", "Gemini", "Grok 2", "Canva"],
      beforeAfter: {
        beforeSrc: "assets/evidence/bt5_draft1.png",
        beforeLabel: "Trước: Bản nháp Draft 1 (Illustrator)",
        afterSrc: "assets/evidence/bt5_canva_infographic.png",
        afterLabel: "Sau: Infographic A4 hoàn thiện (Canva)"
      },
      title: "Ứng dụng AI tạo sinh thiết kế học liệu trực quan và Infographic STEM",
      sourceFile: "tmptbyxqn_btcns_chuong5_chuthihoaithuong.docx",
      docFile: {
        name: "BaiTap05_AISangTao_InfographicSTEM_ChuThiHoaiThuong.docx",
        path: "assets/docs/BaiTap05_AISangTao_InfographicSTEM_ChuThiHoaiThuong.docx",
        size: "6.9 MB",
        title: "Báo cáo chiến lược ứng dụng AI tạo sinh thiết kế mô hình dạy học STEM/KHTN"
      },
      summary:
        "Phối hợp 3 công cụ AI tạo sinh (ChatGPT xây kịch bản, Gemini tra cứu số liệu STEM có nguồn gốc, Grok 2 gợi ý bố cục 3D Isometric và bảng màu) theo nguyên tắc “con người trong vòng lặp” để hoàn thiện Infographic A4 trên Canva.",
      objective:
        "Rèn luyện năng lực phối hợp nhiều công cụ AI tạo sinh khi thiết kế học liệu trực quan phục vụ dạy học tích hợp STEM và mô phỏng thí nghiệm môn Khoa học tự nhiên.",
      deliverables:
        "Báo cáo chiến lược ứng dụng AI tạo sinh (kèm bảng đối chiếu ChatGPT, Gemini và Grok 2), bản nháp Draft 1 trên Illustrator, Infographic A4 hoàn thiện trên Canva và định hướng kịch bản video KHTN.",
      process: [
        "Áp dụng nguyên tắc “Con người trong vòng lặp” theo khuyến nghị của UNESCO (Miao & Holmes, 2023), gắn với Chương trình GDPT môn KHTN 2018 và Công văn 3089 về giáo dục STEM.",
        "ChatGPT (Văn bản): đóng vai chuyên gia phương pháp dạy học tích hợp để phác thảo kịch bản poster 4 khối và thông điệp “AI hỗ trợ kiến tạo học liệu, thực nghiệm kiểm chứng tri thức, giáo viên làm chủ quá trình sư phạm”.",
        "Gemini (Dữ liệu): tra cứu và đối chiếu số liệu từ Báo Nhân Dân điện tử (2026), ghi nhận năm 2026 có 212.601 trên 633.415 thí sinh xác nhận nhập học nhóm ngành STEM (33,56%) với tổng quy mô 848.286 người học.",
        "Grok 2 (Thị giác): gợi ý câu lệnh minh họa 3D Isometric và bảng mã màu HEX. Sau đó, sinh viên trực tiếp dàn trang lại trên Canva để sửa lỗi phông chữ tiếng Việt của ảnh AI, mở rộng quy trình từ 4 bước lên 5 bước (B1–B5) và bổ sung khối Liêm chính học thuật."
      ],
      aiMatrix: [
        {
          tool: "ChatGPT (OpenAI)",
          role: "Phác thảo kịch bản 4 khối nội dung, thông điệp chính và chuẩn hóa diễn đạt.",
          strength: "Bố cục rõ ràng, tiếng Việt mạch lạc, bám sát yêu cầu sư phạm.",
          control: "Cụ thể hóa bảng tiêu chí so sánh và mở rộng quy trình thực hiện từ 4 lên 5 bước."
        },
        {
          tool: "Gemini (Google)",
          role: "Tìm kiếm số liệu về quy mô đào tạo STEM kèm đường dẫn nguồn.",
          strength: "Tích hợp tìm kiếm web có trích dẫn liên kết để kiểm tra chéo.",
          control: "Đối chiếu lại bài báo gốc trước khi trích dẫn; chỉ sử dụng trong phần bối cảnh báo cáo, không suy diễn trên poster."
        },
        {
          tool: "Grok 2 (xAI)",
          role: "Đề xuất câu lệnh hình ảnh 3D Isometric, mã màu HEX và bố cục 4 khối.",
          strength: "Gợi ý định hướng thị giác cụ thể, thuận lợi khi chuyển sang thiết kế thực tế.",
          control: "Khắc phục lỗi chữ tiếng Việt trong ảnh AI bằng cách biên tập và dàn trang lại toàn bộ trên Canva."
        }
      ],
      outcome:
        "Kết quả thực hành cho thấy vai trò trọng tâm của người học nằm ở việc điều phối các công cụ, kiểm chứng chéo nhằm hạn chế sai lệch thông tin, tái cấu trúc nội dung và biên tập thị giác phù hợp với người học ngành Sư phạm KHTN.",
      evidenceImages: [
        {
          src: "assets/evidence/bt5_canva_infographic.png",
          caption: "Sản phẩm hoàn thiện: Infographic học thuật khổ A4 biên tập trên Canva"
        },
        {
          src: "assets/evidence/bt5_draft1.png",
          caption: "Bản nháp sơ bộ (Draft 1) trước khi tái cấu trúc bố cục và tinh gọn chữ"
        },
        {
          src: "assets/evidence/bt5_chatgpt.png",
          caption: "Phiên làm việc với ChatGPT xây dựng kịch bản 4 khối và thông điệp chính"
        },
        {
          src: "assets/evidence/bt5_grok.png",
          caption: "Phiên làm việc với Grok 2 đề xuất minh họa 3D Isometric và bảng màu"
        }
      ],
      previewImage: "assets/evidence/bt5_canva_infographic.png",
      cardStyle: "framed-infographic"
    },
    {
      id: "bt6",
      number: "Bài thực hành 06",
      shortNum: "BT 06",
      waxSeal: "Liêm chính AI",
      category: "ai",
      categoryLabel: "ĐẠO ĐỨC VÀ LIÊM CHÍNH SỐ",
      shortTitle: "Sử dụng AI có trách nhiệm",
      impactStat: "7 nguyên tắc, Chính sách ĐHQGHN",
      toolsUsed: ["ChatGPT", "Chính sách ĐHQGHN", "Infographic"],
      title: "Sử dụng AI có trách nhiệm và Bộ 7 nguyên tắc liêm chính học thuật",
      sourceFile: "tmpbnbqri_cns_baitap6_chuthihoaithuong_25010163.docx",
      docFile: {
        name: "BaiTap06_AICoTrachNhiem_ChuThiHoaiThuong.docx",
        path: "assets/docs/BaiTap06_AICoTrachNhiem_ChuThiHoaiThuong.docx",
        size: "861 KB",
        title: "Báo cáo thực hành sử dụng AI có trách nhiệm và Bộ 7 nguyên tắc cá nhân"
      },
      summary:
        "Tìm hiểu định hướng sử dụng AI của ĐHQGHN, thực hành lập dàn ý tiểu luận “Vai trò của thí nghiệm ảo trong dạy học KHTN THCS” có khai báo minh bạch, phân tích 3 vấn đề đạo đức học thuật và thiết kế Infographic Bộ 7 nguyên tắc cá nhân.",
      objective:
        "Nâng cao nhận thức về liêm chính học thuật, phân định ranh giới giữa hỗ trợ hợp lý và gian lận, đồng thời xây dựng bộ nguyên tắc cá nhân khi sử dụng AI.",
      deliverables:
        "Báo cáo thực hành sử dụng AI có trách nhiệm, bản khai báo minh bạch quá trình dùng ChatGPT, phân tích 3 vấn đề đạo đức học thuật, Bộ 7 nguyên tắc cá nhân và Infographic minh họa.",
      process: [
        "Tìm hiểu định hướng và chính sách của ĐHQGHN về việc khuyến khích sinh viên khai thác AI hỗ trợ học tập đi kèm yêu cầu tuân thủ liêm chính học thuật, kiểm chứng nguồn và bảo vệ dữ liệu.",
        "Thực hành trên chủ đề “Vai trò của thí nghiệm ảo trong dạy học môn Khoa học tự nhiên ở trường THCS”: dùng ChatGPT gợi ý khía cạnh (Bước 1) và khung dàn ý 3 chương (Bước 2), sau đó tự biên tập để bổ sung đặc thù ba phân môn Vật lí, Hóa học, Sinh học cùng sự kết hợp giữa thí nghiệm ảo và thí nghiệm thực tế.",
        "Lập bản khai báo sử dụng AI minh bạch và phân tích 3 khía cạnh đạo đức: (1) ranh giới giữa hỗ trợ hợp lý và gian lận học thuật; (2) quyền sở hữu trí tuệ và trách nhiệm trích dẫn; (3) nguy cơ phụ thuộc làm giảm năng lực tư duy phản biện.",
        "Tổng hợp 7 nguyên tắc cá nhân về sử dụng AI có trách nhiệm và trình bày dưới dạng Infographic."
      ],
      ethicsAnalysis: [
        {
          title: "Ranh giới hỗ trợ hợp lý và gian lận",
          detail: "Phân định dựa trên mức độ chủ động tư duy và đóng góp thực chất của người học. Dùng AI để gợi ý dàn ý hoặc giải thích khái niệm là hợp lý, còn sao chép nguyên văn hay để AI làm toàn bộ bài tập là vi phạm liêm chính."
        },
        {
          title: "Sở hữu trí tuệ và trích dẫn",
          detail: "Thông tin do AI gợi ý cần được đối chiếu lại bằng giáo trình và bài báo khoa học đáng tin cậy; vai trò hỗ trợ của AI cần được khai báo minh bạch theo quy định của giảng viên."
        },
        {
          title: "Vai trò hỗ trợ, không làm thay",
          detail: "Hạn chế tâm lý phụ thuộc thụ động vào công cụ để duy trì năng lực phản biện và khả năng diễn đạt bằng ngôn ngữ học thuật cá nhân."
        }
      ],
      outcome:
        "Thực hành cho thấy AI chỉ phát huy giá trị học thuật khi gắn với tư duy độc lập, sự trung thực, tính minh bạch và trách nhiệm của người học đối với sản phẩm cuối cùng.",
      evidenceImages: [
        {
          src: "assets/evidence/bt6_ai_ethics_infographic.png",
          caption: "Infographic Bộ 7 nguyên tắc sử dụng AI có trách nhiệm trong học thuật"
        },
        {
          src: "assets/evidence/bt6_chatgpt_step1.png",
          caption: "Bước 1: Sử dụng ChatGPT gợi ý các khía cạnh cho tiểu luận thí nghiệm ảo KHTN"
        },
        {
          src: "assets/evidence/bt6_chatgpt_step2.png",
          caption: "Bước 2: Xây dựng dàn ý chi tiết có chọn lọc, biên tập và khai báo minh bạch"
        }
      ],
      previewImage: "assets/evidence/bt6_ai_ethics_infographic.png",
      cardStyle: "framed-ethics"
    }
  ]
};
