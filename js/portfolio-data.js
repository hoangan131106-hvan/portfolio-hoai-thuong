// Complete authentic portfolio data extracted from Chu Thị Hoài Thương's 7 Word documents
// Includes original .docx file links and all 26 verified academic references
window.PORTFOLIO_DATA = {
  liveBaseUrl: "https://hoangan131106-hvan.github.io/portfolio-hoai-thuong/",
  masterDoc: {
    fileName: "Portfolio_Cong_nghe_so_AI_Hoai_Thuong.docx",
    path: "assets/docs/Portfolio_Cong_nghe_so_AI_Hoai_Thuong.docx",
    sizeLabel: "35 KB",
    label: "Tải bản Word tổng hợp Portfolio (.docx)"
  },
  student: {
    fullName: "Chu Thị Hoài Thương",
    shortName: "Hoài Thương",
    monogram: "HT",
    studentId: "25010163",
    classCode: "VNU1001 1",
    major: "Sư phạm Khoa học tự nhiên",
    faculty: "Khoa Sư phạm",
    university: "Trường Đại học Giáo dục – ĐHQGHN",
    universityShort: "UEd – ĐHQGHN",
    course: "Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo",
    instructor: "TS. Kim Mạnh Tuấn",
    hobbies: ["Làm đồ handmade", "Nghe nhạc", "Chạy bộ"],
    intro:
      "Xin chào! Mình là Chu Thị Hoài Thương, hiện đang là sinh viên ngành Sư phạm Khoa học tự nhiên, Trường Đại học Giáo dục – ĐHQGHN (MSV: 25010163). Ngoài việc học tập, mình có sở thích làm đồ handmade, nghe nhạc và chạy bộ — những hoạt động giúp mình thư giãn, cân bằng cuộc sống và phát huy sự sáng tạo của bản thân.",
    purpose:
      "Portfolio được xây dựng nhằm tập hợp, lưu trữ và giới thiệu các sản phẩm học tập đã thực hiện trong học phần Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo. Qua đó, mình có thể nhìn lại hành trình học tập, thể hiện kiến thức – kỹ năng đã tích lũy, tự đánh giá sự tiến bộ và xác định hướng phát triển cho nghề nghiệp sư phạm tương lai."
  },

  learningGoals: [
    {
      id: "goal-1",
      title: "Tổ chức & Quản lý Dữ liệu",
      desc: "Nâng cao kiến thức, kỹ năng sử dụng công nghệ số; chuẩn hóa cấu trúc thư mục cá nhân, đặt tên tệp khoa học và sao lưu đa nền tảng.",
      icon: "folder"
    },
    {
      id: "goal-2",
      title: "Tìm kiếm & Thẩm định Học thuật",
      desc: "Biết tìm kiếm, chọn lọc, đánh giá độ tin cậy của tài liệu khoa học trên nhiều cơ sở dữ liệu uy tín (Scholar, OpenAlex, ERIC).",
      icon: "search"
    },
    {
      id: "goal-3",
      title: "Cộng tác Trực tuyến & Dự án Nhóm",
      desc: "Ứng dụng Trello, Google Docs, Google Drive và Zalo để quản lý tiến độ, đồng biên soạn và phối hợp nhịp nhàng trong dự án nhóm.",
      icon: "users"
    },
    {
      id: "goal-4",
      title: "Kỹ thuật Prompt & Học liệu STEM",
      desc: "Thiết kế prompt có cấu trúc (Role, Chain-of-Thought, Few-shot) và ứng dụng AI tạo sinh xây dựng học liệu trực quan môn Khoa học tự nhiên.",
      icon: "sparkles"
    },
    {
      id: "goal-5",
      title: "Tư duy Phản biện & AI Có trách nhiệm",
      desc: "Phát triển tư duy độc lập, kiểm chứng nguồn thông tin, tôn trọng liêm chính học thuật và thực hành bộ 7 nguyên tắc sử dụng AI cá nhân.",
      icon: "shield"
    }
  ],

  tools: [
    { name: "ChatGPT", role: "Prompt & Kịch bản", icon: "chatgpt" },
    { name: "Gemini", role: "Số liệu thực chứng", icon: "gemini" },
    { name: "Grok 2", role: "Gợi ý 3D & Màu sắc", icon: "grok" },
    { name: "Canva", role: "Thiết kế Infographic", icon: "canva" },
    { name: "Trello", role: "Quản lý dự án nhóm", icon: "trello" },
    { name: "Google Docs", role: "Đồng biên soạn", icon: "docs" },
    { name: "Google Drive", role: "Lưu trữ & Chia sẻ", icon: "drive" },
    { name: "OpenAlex & ERIC", role: "Tra cứu học thuật", icon: "scholar" }
  ],

  reflections: [
    {
      id: "learned",
      quote:
        "Qua 6 bài tập, mình đã rèn luyện kỹ năng quản lý dữ liệu, tìm kiếm và đánh giá tài liệu, làm việc nhóm trực tuyến, xây dựng Prompt và ứng dụng AI trong học tập, sáng tạo. Mình hiểu rõ hơn cách lựa chọn công cụ phù hợp và vận dụng công nghệ vào từng nhiệm vụ cụ thể.",
      label: "Những gì đã học được",
      sub: "6 bài tập thực hành"
    },
    {
      id: "challenges",
      quote:
        "Trong quá trình thực hiện, mình gặp khó khăn khi lựa chọn nguồn tài liệu đáng tin cậy, thiết kế Prompt chuẩn xác và kiểm soát chất lượng sản phẩm do AI tạo ra. Sự kiên trì thử nghiệm, đối chiếu nguồn gốc và tự kiểm chứng đã giúp mình làm chủ công cụ hiệu quả hơn.",
      label: "Khó khăn & Vượt qua",
      sub: "Tư duy phản biện"
    },
    {
      id: "future",
      quote:
        "Trong thời gian tới, mình sẽ tiếp tục tìm hiểu công cụ số và AI mới, nâng cao kỹ năng xử lý thông tin và thiết kế học liệu, hướng tới vận dụng vào nghiên cứu khoa học và thiết kế hoạt động dạy học môn Khoa học tự nhiên một cách sáng tạo và có trách nhiệm.",
      label: "Kế hoạch phát triển",
      sub: "Định hướng Sư phạm KHTN"
    }
  ],

  aiPrinciples: [
    {
      num: "01",
      title: "Hỗ trợ, không làm thay",
      desc: "Chỉ sử dụng AI để hỗ trợ tìm ý tưởng, giải thích kiến thức và định hướng bài viết; không để AI hoàn thành toàn bộ bài tập."
    },
    {
      num: "02",
      title: "Kiểm chứng thông tin",
      desc: "Luôn đối chiếu các thông tin do AI cung cấp bằng giáo trình, bài báo khoa học hoặc những nguồn học thuật đáng tin cậy."
    },
    {
      num: "03",
      title: "Chủ động biên tập",
      desc: "Chủ động chỉnh sửa, bổ sung và phát triển nội dung bằng quan điểm, ngôn ngữ và lập luận của chính bản thân."
    },
    {
      num: "04",
      title: "Minh bạch khai báo",
      desc: "Minh bạch về việc sử dụng AI, chủ động khai báo công cụ và phạm vi hỗ trợ khi có yêu cầu của giảng viên hoặc nhà trường."
    },
    {
      num: "05",
      title: "Không sao chép, đạo văn",
      desc: "Không sao chép nguyên văn nội dung do AI tạo ra hoặc sử dụng nội dung của người khác mà không ghi rõ nguồn tham khảo."
    },
    {
      num: "06",
      title: "Bảo vệ dữ liệu cá nhân",
      desc: "Bảo vệ thông tin cá nhân, không cung cấp dữ liệu nhạy cảm hoặc tài liệu riêng tư lên các công cụ AI khi chưa được phép."
    },
    {
      num: "07",
      title: "Chịu trách nhiệm cuối cùng",
      desc: "Chịu trách nhiệm hoàn toàn về tính chính xác, tính trung thực và chất lượng của sản phẩm học tập cuối cùng."
    }
  ],

  // All 26 authentic academic references compiled from Bài tập 02, 04, 05 & 06 Word documents
  references: [
    {
      exercise: "bt2",
      exerciseLabel: "Bài 02",
      citationHtml: "Becker, J.P. and Shimada, S. (eds) (1997). <i>The open-ended approach: a new proposal for teaching mathematics</i>. Reston, VA: National Council of Teachers of Mathematics."
    },
    {
      exercise: "bt2",
      exerciseLabel: "Bài 02",
      citationHtml: "Boaler, J. (1998). ‘Open and closed mathematics: student experiences and understandings’, <i>Journal for Research in Mathematics Education</i>, 29(1), pp. 41–62.",
      url: "https://doi.org/10.2307/749717"
    },
    {
      exercise: "bt2",
      exerciseLabel: "Bài 02",
      citationHtml: "Bộ Giáo dục và Đào tạo (2018). <i>Chương trình giáo dục phổ thông môn Toán</i> (Ban hành kèm theo Thông tư số 32/2018/TT-BGDĐT ngày 26/12/2018). Hà Nội: Bộ Giáo dục và Đào tạo."
    },
    {
      exercise: "bt2",
      exerciseLabel: "Bài 02",
      citationHtml: "HoaTieu.vn (n.d.). <i>PowerPoint Toán 8 bài 25: Phương trình bậc nhất một ẩn</i> (Nguồn mở phổ thông dùng để đối chiếu, xếp hạng D).",
      url: "https://hoatieu.vn/powerpoint-toan-8-bai-25-phuong-trinh-bac-nhat-mot-an-227632"
    },
    {
      exercise: "bt2",
      exerciseLabel: "Bài 02",
      citationHtml: "Nguyễn Ái Quốc &amp; Nguyễn Phúc Anh Thư (2026). ‘Dạy học giải các bài toán bằng cách lập phương trình (Toán 8) nhằm bồi dưỡng năng lực giải quyết vấn đề toán học cho học sinh’, <i>Tạp chí Giáo dục</i>, 26(Số đặc biệt 4), pp. 106–110.",
      url: "https://tcgd.tapchigiaoduc.edu.vn/index.php/tapchi/article/view/5127"
    },
    {
      exercise: "bt2",
      exerciseLabel: "Bài 02",
      citationHtml: "Nguyễn Bá Kim (2015). <i>Phương pháp dạy học môn Toán</i>. Hà Nội: NXB Đại học Sư phạm."
    },
    {
      exercise: "bt2",
      exerciseLabel: "Bài 02",
      citationHtml: "Nguyễn Dương Hoàng &amp; Trương Minh Kha (2026). ‘Thiết kế tình huống dạy học chủ đề Phương trình và Hệ phương trình nhằm phát triển năng lực vận dụng toán học vào thực tiễn cho học sinh lớp 9’, <i>Tạp chí Khoa học Đại học Đồng Tháp</i>, 15(04S), pp. 60–74.",
      url: "https://doi.org/10.52714/dthu.sch.3337.1994"
    },
    {
      exercise: "bt2",
      exerciseLabel: "Bài 02",
      citationHtml: "Nguyễn Trung Hiếu &amp; Lê Thị Phương Thảo (2025). ‘Thiết kế tình huống dạy học theo hướng phát triển năng lực tư duy và lập luận toán học trong dạy học chủ đề Phương trình – Toán 8’, <i>Tạp chí Khoa học Đại học Đồng Tháp</i>, 14(07S), pp. 235–249.",
      url: "https://doi.org/10.52714/dthu.14.07S.2025.1718"
    },
    {
      exercise: "bt2",
      exerciseLabel: "Bài 02",
      citationHtml: "OECD (2023). <i>PISA 2022 assessment and analytical framework</i>. Paris: OECD Publishing.",
      url: "https://doi.org/10.1787/dfe0bf9c-en"
    },
    {
      exercise: "bt2",
      exerciseLabel: "Bài 02",
      citationHtml: "Palm, T. (2008). ‘Impact of authenticity on sense making in word problem solving’, <i>Educational Studies in Mathematics</i>, 67(1), pp. 37–58.",
      url: "https://doi.org/10.1007/s10649-007-9083-3"
    },
    {
      exercise: "bt2",
      exerciseLabel: "Bài 02",
      citationHtml: "Pehkonen, E. (1997). ‘Introduction to the concept “open-ended problem”’, in <i>Use of open-ended problems in mathematics classroom</i>, Research Report 176. Helsinki: University of Helsinki, pp. 7–11.",
      url: "https://files.eric.ed.gov/fulltext/ED419714.pdf"
    },
    {
      exercise: "bt2",
      exerciseLabel: "Bài 02",
      citationHtml: "Pólya, G. (1945). <i>How to solve it: a new aspect of mathematical method</i>. Princeton, NJ: Princeton University Press."
    },
    {
      exercise: "bt2",
      exerciseLabel: "Bài 02",
      citationHtml: "Schukajlow, S., Krawitz, J., Kanefke, J., Blum, W. &amp; Rakoczy, K. (2023). ‘Open modelling problems: cognitive barriers and instructional prompts’, <i>Educational Studies in Mathematics</i>, 114(3), pp. 417–438.",
      url: "https://doi.org/10.1007/s10649-023-10265-6"
    },
    {
      exercise: "bt2",
      exerciseLabel: "Bài 02",
      citationHtml: "Stein, M.K., Grover, B.W. &amp; Henningsen, M. (1996). ‘Building student capacity for mathematical thinking and reasoning: an analysis of mathematical tasks used in reform classrooms’, <i>American Educational Research Journal</i>, 33(2), pp. 455–488.",
      url: "https://doi.org/10.3102/00028312033002455"
    },
    {
      exercise: "bt2",
      exerciseLabel: "Bài 02",
      citationHtml: "Trần Vui (2014). ‘Lesson study as a means to innovation for good practices in teaching and learning mathematics in Vietnam’, <i>VNU Journal of Science: Education Research</i>, 30(4), pp. 31–40.",
      url: "https://js.vnu.edu.vn/ER/article/view/302/288"
    },
    {
      exercise: "bt2",
      exerciseLabel: "Bài 02",
      citationHtml: "Yeo, J.B.W. (2017). ‘Development of a framework to characterise the openness of mathematical tasks’, <i>International Journal of Science and Mathematics Education</i>, 15(1), pp. 175–191.",
      url: "https://doi.org/10.1007/s10763-015-9675-9"
    },
    {
      exercise: "bt4",
      exerciseLabel: "Bài 04",
      citationHtml: "Nguyễn, T. T. N. (2024). ‘Tổng quan nghiên cứu về ứng dụng ChatGPT trong dạy học và đánh giá ứng dụng ChatGPT vào việc thiết kế bài giảng’, <i>Tạp chí Giáo dục</i>, 24(Đặc biệt 9), pp. 21–26.",
      url: "https://tcgd.tapchigiaoduc.edu.vn/index.php/tapchi/article/view/2190"
    },
    {
      exercise: "bt5",
      exerciseLabel: "Bài 05",
      citationHtml: "Báo Nhân Dân điện tử (2026, 25 tháng 11). <i>Nền móng cho nhân lực khoa học, công nghệ</i>.",
      url: "https://nhandan.vn/nen-mong-cho-nhan-luc-khoa-hoc-cong-nghe-post1005442.html"
    },
    {
      exercise: "bt5",
      exerciseLabel: "Bài 05",
      citationHtml: "Bộ Giáo dục và Đào tạo (2018). <i>Chương trình giáo dục phổ thông môn Khoa học tự nhiên</i> (Ban hành kèm theo Thông tư số 32/2018/TT-BGDĐT ngày 26/12/2018)."
    },
    {
      exercise: "bt5",
      exerciseLabel: "Bài 05",
      citationHtml: "Bộ Giáo dục và Đào tạo (2020). <i>Công văn số 3089/BGDĐT-GDTrH ngày 14 tháng 8 năm 2020 về việc triển khai thực hiện giáo dục STEM trong giáo dục trung học</i>."
    },
    {
      exercise: "bt5",
      exerciseLabel: "Bài 05",
      citationHtml: "Bybee, R. W. (2015). <i>The BSCS 5E instructional model: Creating teachable moments</i>. NSTA Press."
    },
    {
      exercise: "bt5",
      exerciseLabel: "Bài 05",
      citationHtml: "Google (2026). <i>Gemini</i> [Mô hình AI tạo sinh hỗ trợ tìm kiếm số liệu thực chứng].",
      url: "https://gemini.google.com"
    },
    {
      exercise: "bt5",
      exerciseLabel: "Bài 05",
      citationHtml: "Kelley, T. R. &amp; Knowles, J. G. (2016). ‘A conceptual framework for integrated STEM education’, <i>International Journal of STEM Education</i>, 3, Article 11.",
      url: "https://doi.org/10.1186/s40594-016-0046-z"
    },
    {
      exercise: "bt5",
      exerciseLabel: "Bài 05",
      citationHtml: "Miao, F. &amp; Holmes, W. (2023). <i>Guidance for generative AI in education and research</i>. Paris: UNESCO.",
      url: "https://doi.org/10.54675/EWZM9535"
    },
    {
      exercise: "bt5",
      exerciseLabel: "Bài 05",
      citationHtml: "OpenAI (2026). <i>ChatGPT</i> [Mô hình ngôn ngữ lớn hỗ trợ xây dựng kịch bản và dàn ý học thuật].",
      url: "https://chatgpt.com"
    },
    {
      exercise: "bt5",
      exerciseLabel: "Bài 05",
      citationHtml: "xAI (2026). <i>Grok 2</i> [Công cụ AI gợi ý định hướng thị giác 3D Isometric và bảng màu].",
      url: "https://x.com/i/grok"
    }
  ],

  projects: [
    {
      id: "bt1",
      number: "Bài thực hành 01",
      shortNum: "BT 01",
      waxSeal: "File Explorer",
      category: "data",
      categoryLabel: "DỮ LIỆU & LƯU TRỮ",
      shortTitle: "Tổ chức dữ liệu cá nhân",
      impactStat: "5 nhóm thư mục · 30 bước Explorer",
      toolsUsed: ["Windows File Explorer", "Google Drive", "OneDrive"],
      title: "Tổ chức và quản lý dữ liệu cá nhân khoa học",
      sourceFile: "tmpyqw2dz_thuchanh_chuthihoaithuong.docx",
      docFile: {
        name: "BaiTap01_ThucHanh_QuanLyDuLieu_ChuThiHoaiThuong.docx",
        path: "assets/docs/BaiTap01_ThucHanh_QuanLyDuLieu_ChuThiHoaiThuong.docx",
        size: "2.6 MB",
        title: "Báo cáo thực hành quản lý tệp tin & thư mục (30 ảnh minh chứng)"
      },
      summary:
        "Xây dựng hệ thống thư mục DU_LIEU_CA_NHAN gồm 5 phân nhóm rõ ràng, thực hành đầy đủ quy trình thao tác tệp trên File Explorer và thiết lập phương án sao lưu kép trên Google Drive & OneDrive.",
      objective:
        "Xây dựng hệ thống lưu trữ dữ liệu cá nhân khoa học, dễ tìm kiếm, thuận tiện quản lý và bảo vệ thông tin an toàn thông qua sao lưu định kỳ.",
      deliverables:
        "Báo cáo tổ chức và quản lý dữ liệu cá nhân, hệ thống thư mục trước – sau sắp xếp (5 nhóm chính), quy trình thực hành File Explorer (30 bước minh chứng) và phương án sao lưu đám mây.",
      process: [
        "Khảo sát thực trạng dữ liệu trên Desktop và OneDrive, nhận diện tình trạng lưu trữ phân tán, tên tệp chưa thống nhất.",
        "Thiết kế cây thư mục gốc DU_LIEU_CA_NHAN phân chia thành 5 nhóm chuyên biệt: Học tập, Hình ảnh – Video, Công việc, Tài liệu cá nhân và Lưu trữ.",
        "Thực hành quy trình quản trị tệp tin trên Windows File Explorer: tạo thư mục ThucHanh_ChuThiHoaiThuong và thư mục con TaiLieu; tạo tệp GhiChu.txt, đổi tên thành GhiChuQuanTrong.txt; sao chép (Copy & Paste), di chuyển (Cut & Paste) tệp DiChuyen.txt; xóa tạm vào Recycle Bin, xóa vĩnh viễn (Shift + Delete) và khôi phục (Restore).",
        "Kiểm tra toàn vẹn cấu trúc, khả năng truy xuất tệp và thiết lập đồng bộ sao lưu trên Google Drive cùng OneDrive."
      ],
      folderTree: [
        { name: "DU_LIEU_CA_NHAN/", note: "Thư mục gốc chuẩn hóa", level: 0 },
        { name: "01_Hoc_tap/", note: "Bài giảng, giáo trình, bài tập học phần", level: 1 },
        { name: "02_Hinh_anh_Video/", note: "Học liệu trực quan, minh chứng thực hành", level: 1 },
        { name: "03_Cong_viec/", note: "Dự án nhóm, hoạt động ngoại khóa", level: 1 },
        { name: "04_Tai_lieu_ca_nhan/", note: "Hồ sơ sinh viên, biểu mẫu quan trọng", level: 1 },
        { name: "05_Luu_tru/", note: "Bản sao lưu định kỳ & tài liệu lưu kho", level: 1 },
        { name: "ThucHanh_ChuThiHoaiThuong/", note: "Thư mục thực hành File Explorer (TaiLieu/, GhiChuQuanTrong.txt)", level: 0 }
      ],
      explorerSteps: [
        { step: "Khởi tạo", detail: "Mở File Explorer → truy cập Documents → tạo thư mục ThucHanh_ChuThiHoaiThuong và thư mục con TaiLieu." },
        { step: "Tạo & Đổi tên", detail: "Tạo tệp GhiChu.txt → thực hiện Rename thành GhiChuQuanTrong.txt chuẩn quy ước." },
        { step: "Sao chép & Di chuyển", detail: "Copy & Paste GhiChuQuanTrong.txt vào TaiLieu; tạo và Cut & Paste DiChuyen.txt sang vị trí mới." },
        { step: "Xóa & Khôi phục", detail: "Phân biệt Delete (chuyển vào Recycle Bin để Restore khi cần) và Shift + Delete (xóa vĩnh viễn)." }
      ],
      outcome:
        "Dữ liệu cá nhân được tổ chức mạch lạc, rút ngắn thời gian tìm kiếm và hạn chế thất lạc. Rèn luyện được tư duy hệ thống hóa thông tin, chuẩn hóa quy tắc đặt tên tệp và thói quen sao lưu định kỳ đa nền tảng.",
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
          caption: "Thực hành xóa tệp và khôi phục dữ liệu an toàn từ Recycle Bin"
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
      shortTitle: "Tìm kiếm & đánh giá thông tin",
      impactStat: "16 nguồn · 7 nguồn Hạng A",
      toolsUsed: ["Google Scholar", "OpenAlex", "ERIC", "VNU-LIC"],
      title: "Tìm kiếm và đánh giá độ tin cậy 16 nguồn học thuật",
      sourceFile: "tmp9zhfch_25010163_chuthihoaithuong_baocaotimkiemdanhgiathongtin.docx",
      docFile: {
        name: "BaiTap02_TimKiemDanhGiaThongTin_ChuThiHoaiThuong.docx",
        path: "assets/docs/BaiTap02_TimKiemDanhGiaThongTin_ChuThiHoaiThuong.docx",
        size: "34 KB",
        title: "Báo cáo tìm kiếm và đánh giá thông tin học thuật (kèm 3 bảng & 16 tài liệu)"
      },
      summary:
        "Khai thác 40 tài liệu tiềm năng từ Google Scholar, OpenAlex, ERIC và VNU-LIC về chủ đề Bài toán mở gắn thực tiễn trong dạy học Phương trình (Toán 8), sàng lọc và chấm điểm xếp hạng độ tin cậy 16 nguồn theo khung 5 tiêu chí (thang 15 điểm).",
      objective:
        "Rèn luyện kỹ năng tìm kiếm tài liệu bằng từ khóa song ngữ, sàng lọc khoa học và đánh giá độ tin cậy học thuật phục vụ đề tài nghiên cứu Sư phạm Toán – Khoa học tự nhiên.",
      deliverables:
        "Báo cáo tìm kiếm và đánh giá thông tin học thuật, Bảng 1 (5 nhóm nguồn khai thác), Bảng 2 (Thang chấm 5 tiêu chí), Bảng 3 (Xếp hạng 16 nguồn: 7 hạng A, 8 hạng B, 1 hạng D) và danh mục 16 tài liệu tham khảo chuẩn Harvard.",
      topicDetail:
        "Chủ đề: “Bài toán mở gắn với thực tiễn trong dạy học chủ đề Phương trình (Toán 8) nhằm phát triển năng lực giải quyết vấn đề toán học” (ưu tiên giai đoạn 2015–2026 kết hợp tài liệu kinh điển; song ngữ Việt – Anh).",
      process: [
        "Xác định 3 câu hỏi nghiên cứu trọng tâm về định nghĩa bài toán mở, tác động của bối cảnh thực tiễn đến năng lực giải quyết vấn đề (GQVĐ) và thực trạng nghiên cứu tại Việt Nam theo CT GDPT 2018.",
        "Truy vấn từ khóa tiếng Việt (“bài toán mở”, “tình huống” AND “phương trình” AND “Toán 8”) và tiếng Anh (“open-ended problem*” AND mathematics, “open modelling problems”, “cognitive demand”) trên Google Scholar, OpenAlex, ERIC, VNU-LIC cùng kỹ thuật lần theo danh mục tham khảo (snowballing).",
        "Sàng lọc từ khoảng 40 tài liệu xuống 16 nguồn đại diện (9 bài báo khoa học, 3 sách chuyên khảo, 1 báo cáo nghiên cứu, 2 văn bản/khung chính thức và 1 nguồn mở đối chiếu).",
        "Chấm điểm theo 5 tiêu chí (Tác giả, Cơ quan xuất bản, Phương pháp nghiên cứu, Trích dẫn tra cứu trên OpenAlex ngày 26/10/2026, Tính cập nhật — mỗi tiêu chí 1–3 điểm, tổng 15 điểm)."
      ],
      sourcesTable: [
        { stt: 1, doc: "Bộ GD&ĐT (2018) – Chương trình GDPT môn Toán", scores: "3·3·3·3·3", total: 15, rank: "A", note: "Văn bản gốc quy định yêu cầu cần đạt Phương trình lớp 8 & năng lực GQVĐ" },
        { stt: 2, doc: "OECD (2023) – Khung đánh giá PISA 2022 (DOI)", scores: "3·3·3·3·3", total: 15, rank: "A", note: "Định nghĩa năng lực toán học & 4 bối cảnh thực tiễn; 341 lượt trích dẫn" },
        { stt: 3, doc: "Schukajlow et al. (2023) – Educational Studies in Mathematics", scores: "3·3·3·2·3", total: 14, rank: "A", note: "Thực nghiệm so sánh gợi ý; chỉ ra 4 rào cản giải bài toán mở thiếu dữ kiện" },
        { stt: 4, doc: "Stein, Grover & Henningsen (1996) – AERJ", scores: "3·3·3·3·1", total: 13, rank: "A", note: "Phân tích 144 nhiệm vụ toán học; 1.311 lượt trích dẫn" },
        { stt: 5, doc: "Boaler (1998) – Journal for Research in Mathematics Education", scores: "3·3·3·3·1", total: 13, rank: "A", note: "Nghiên cứu dọc 3 năm so sánh dạy học mở và đóng; 598 lượt trích dẫn" },
        { stt: 6, doc: "Palm (2008) – Educational Studies in Mathematics", scores: "3·3·3·3·1", total: 13, rank: "A", note: "Thực nghiệm tính xác thực trên 161 học sinh; 196 lượt trích dẫn" },
        { stt: 7, doc: "Nguyễn Bá Kim (2015) – NXB Đại học Sư phạm", scores: "3·3·2·3·2", total: 13, rank: "A", note: "Giáo trình nền tảng về tình huống gợi vấn đề tại Việt Nam" },
        { stt: 8, doc: "Yeo (2017) – Int. Journal of Science & Math Education", scores: "3·3·2·2·2", total: 12, rank: "B", note: "Khung đo độ mở nhiệm vụ theo 5 chiều; 70 lượt trích dẫn" },
        { stt: 9, doc: "Pólya (1945) – Princeton University Press", scores: "3·3·2·3·1", total: 12, rank: "B", note: "Tác phẩm kinh điển mô hình 4 bước giải toán; >3.600 trích dẫn" },
        { stt: 10, doc: "Becker & Shimada (1997) – NCTM", scores: "3·3·2·3·1", total: 12, rank: "B", note: "Nguồn gốc cách tiếp cận mở Nhật Bản; 294 lượt trích dẫn" },
        { stt: 11, doc: "Nguyễn Dương Hoàng & Trương Minh Kha (2026) – TC KH ĐH Đồng Tháp", scores: "3·2·2·1·3", total: 11, rank: "B", note: "Quy trình 4 bước & thử nghiệm dạy học phương trình gắn thực tiễn (40 HS)" },
        { stt: 12, doc: "Nguyễn Trung Hiếu & Lê Thị Phương Thảo (2025) – TC KH ĐH Đồng Tháp", scores: "2·2·2·1·3", total: 10, rank: "B", note: "Đúng chủ đề Phương trình Toán 8; quy trình thiết kế & 2 tình huống mẫu" },
        { stt: 13, doc: "Nguyễn Ái Quốc & Nguyễn Phúc Anh Thư (2026) – Tạp chí Giáo dục", scores: "2·2·2·1·3", total: 10, rank: "B", note: "Sát đề tài nhất: lập phương trình Toán 8 & năng lực GQVĐ toán học" },
        { stt: 14, doc: "Trần Vui (2014) – VNU Journal of Science: Education Research", scores: "3·2·2·1·2", total: 10, rank: "B", note: "Gắn bài toán mở với nghiên cứu bài học (Lesson Study) tại Việt Nam" },
        { stt: 15, doc: "Pehkonen (1997) – Báo cáo ĐH Helsinki (ERIC)", scores: "3·2·2·2·1", total: 10, rank: "B", note: "Định nghĩa bài toán mở theo trạng thái xuất phát – trạng thái đích" },
        { stt: 16, doc: "HoaTieu.vn (n.d.) – Website chia sẻ giáo án", scores: "1·1·1·1·1", total: 5, rank: "D", note: "Không rõ tác giả, không kiểm duyệt — chỉ giữ để đối chiếu" }
      ],
      outcome:
        "Đúc kết 3 bài học quan trọng: (1) Cần kết hợp đa cơ sở dữ liệu (dùng OpenAlex mở thay Microsoft Academic đã ngừng); (2) Kỹ thuật snowballing giúp lần ra tài liệu gốc kinh điển; (3) Điểm số đánh giá phải đặt trong vai trò của tài liệu và không chỉ nhìn vào lượt trích dẫn.",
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
      shortTitle: "Dự án Nhóm 15 · Trello & Docs",
      impactStat: "5 thành viên · 3 nền tảng cộng tác",
      toolsUsed: ["Trello", "Google Docs", "Google Drive", "Zalo"],
      title: "Ứng dụng công cụ hợp tác trực tuyến trong dự án Nhóm 15",
      sourceFile: "tmpvikbwb_cns_qhs_baitapnhom15_25010163_chuthihoaithuong.docx",
      docFile: {
        name: "BaiTap03_HopTacTrucTuyen_Nhom15_ChuThiHoaiThuong.docx",
        path: "assets/docs/BaiTap03_HopTacTrucTuyen_Nhom15_ChuThiHoaiThuong.docx",
        size: "1.1 MB",
        title: "Báo cáo thực hành công cụ hợp tác trực tuyến — Nhóm 15"
      },
      summary:
        "Phối hợp cùng 5 thành viên Nhóm 15 trong 1 tuần (09/11 – 15/11/2026) xây dựng Tài liệu ôn tập & Kế hoạch học tập môn Công nghệ số và AI thông qua Trello, Google Docs, Google Drive và Zalo Group.",
      objective:
        "Rèn luyện kỹ năng quản lý công việc, đồng biên soạn tài liệu theo thời gian thực và tổ chức kho dữ liệu chung qua hệ sinh thái công cụ cộng tác trực tuyến.",
      deliverables:
        "Bảng quản lý công việc Trello Nhóm 15, tài liệu ôn tập tổng hợp trên Google Docs (chịu trách nhiệm mục “Khái niệm cơ bản về công nghệ số”), hệ thống 3 thư mục phân cấp trên Google Drive và báo cáo trải nghiệm nhóm.",
      teamInfo:
        "Nhóm 15 (5 thành viên): Bùi Đức Toàn, Chu Thị Hoài Thương, Văn Hà Tiên, Vũ Thùy Trang, Chu Vân Anh · Thời gian triển khai: 09/11 – 15/11/2026.",
      process: [
        "Quản lý tiến độ bằng Trello: Tạo board “Ôn tập Nhập môn Công nghệ số và Trí tuệ nhân tạo - Nhóm 15” với 3 cột Cần làm, Đang thực hiện, Hoàn thành; gắn thẻ cá nhân @25010163hoaithuong cùng deadline rõ ràng cho 3 đầu việc.",
        "Đồng biên soạn trên Google Docs: Trực tiếp soạn thảo mục “1. Khái niệm cơ bản về công nghệ số”, sử dụng tính năng Bình luận (Comments) để góp ý cho các phần của thành viên khác và theo dõi lịch sử phiên bản.",
        "Tổ chức kho tệp trên Google Drive: Tạo thư mục chính chia làm 3 thư mục con (Tài liệu chính, Hình ảnh minh họa, File phụ) và phân quyền chỉnh sửa minh bạch cho cả 5 thành viên.",
        "Kết hợp Zalo Group để trao đổi nhanh, nhắc tiến độ và giải quyết kịp thời tình huống xung đột chỉnh sửa đồng thời."
      ],
      challengesTable: [
        {
          challenge: "Một vài thành viên có lịch cá nhân bận rộn nên phản hồi chưa kịp thời.",
          solution: "Chủ động gắn thẻ (tag), nhắc tên trên thẻ Trello có hạn chót và nhắn nhắc nhẹ nhàng trên nhóm Zalo."
        },
        {
          challenge: "Khó thống nhất cách trình bày chủ đề AI và đôi lúc 2 người chỉnh cùng một đoạn trên Docs.",
          solution: "Trao đổi trực tiếp bằng tính năng Bình luận của Google Docs, biểu quyết theo đa số và chốt phương án qua Zalo."
        },
        {
          challenge: "Thời gian đầu chưa quen cách phân loại, tổ chức tài nguyên nhóm trên Google Drive.",
          solution: "Thiết kế lại cây thư mục thành 3 nhóm rạch ròi (Tài liệu chính, Hình ảnh minh họa, File phụ)."
        }
      ],
      outcome:
        "Hoàn thành sản phẩm đúng hạn với quy trình phối hợp mượt mà, loại bỏ cảnh gửi tệp qua lại thủ công. Rút ra bài học cốt lõi: cộng tác trực tuyến thành công đòi hỏi sự chủ động giao tiếp, tính tự giác và kỷ luật cá nhân.",
      evidenceImages: [
        {
          src: "assets/evidence/bt3_trello_board.png",
          caption: "Bảng Trello Nhóm 15 với 3 cột Cần làm – Đang thực hiện – Hoàn thành"
        },
        {
          src: "assets/evidence/bt3_trello_card.png",
          caption: "Chi tiết thẻ nhiệm vụ cá nhân kèm checklist và hạn hoàn thành"
        },
        {
          src: "assets/evidence/bt3_google_docs.png",
          caption: "Tài liệu ôn tập chung trên Google Docs – mục 1 do Chu Thị Hoài Thương biên soạn"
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
      categoryLabel: "PROMPT ENGINEERING",
      shortTitle: "Kỹ năng viết Prompt hiệu quả",
      impactStat: "9 Prompts · Tác vụ 2 đạt 20/20đ",
      toolsUsed: ["ChatGPT", "Role Prompting", "Chain-of-Thought", "Few-shot"],
      title: "Phát triển kỹ năng viết Prompt hiệu quả trong học tập",
      sourceFile: "tmpqvtjrk_cns_ctht.docx",
      docFile: {
        name: "BaiTap04_KyNangVietPrompt_ChuThiHoaiThuong.docx",
        path: "assets/docs/BaiTap04_KyNangVietPrompt_ChuThiHoaiThuong.docx",
        size: "3.3 MB",
        title: "Báo cáo thực hành kỹ năng viết Prompt (9 câu lệnh & 32 ảnh đối chứng)"
      },
      summary:
        "Thiết kế và thực nghiệm đối chứng 9 phiên bản prompt (Cơ bản – Cải tiến – Nâng cao) trên ChatGPT cho 3 tác vụ học tập Sư phạm, đánh giá định lượng theo 4 tiêu chí và tổng hợp bộ 8 nguyên tắc viết Prompt.",
      objective:
        "Làm chủ các kỹ thuật Prompt Engineering (Role Prompting, Chain-of-Thought, Few-shot, Ràng buộc đầu ra) và xây dựng quy trình kiểm chứng độc lập câu trả lời AI.",
      deliverables:
        "Báo cáo thực hành kỹ năng viết Prompt, bộ 9 câu lệnh & 32 ảnh chụp minh chứng hội thoại ChatGPT độc lập, bảng chấm điểm so sánh thang 1–5 và bộ 8 nguyên tắc – mẹo viết Prompt.",
      process: [
        "Lựa chọn 3 tác vụ tạo thành chu trình học khép kín: (1) Tóm tắt bài báo khoa học của Nguyễn, T. T. N. (2024) về ChatGPT trong thiết kế bài giảng; (2) Giải thích khái niệm “Dạy học giải quyết vấn đề” cho SV Sư phạm năm 2; (3) Tạo bộ 10 câu hỏi ôn tập “Phương trình bậc nhất một ẩn” Toán 8 (6 TN + 4 TL, ma trận 3–3–3–1).",
        "Xây dựng 3 cấp độ prompt cho mỗi tác vụ: Cơ bản (ngắn gọn), Cải tiến (rõ đối tượng, cấu trúc, độ dài) và Nâng cao (kết hợp Role Prompting + Chain-of-Thought từng bước + Few-shot ví dụ mẫu + Ràng buộc nguồn).",
        "Thử nghiệm từng prompt trên ChatGPT trong các cuộc hội thoại mới hoàn toàn để tránh nhiễu ngữ cảnh.",
        "Tự chấm điểm đầu ra trên thang 1–5 theo 4 tiêu chí (Độ chính xác, Tính đầy đủ, Đúng cấu trúc, Phù hợp người học) và đối chiếu lỗi sai thực tế."
      ],
      promptExperiments: [
        {
          taskId: "t1",
          taskTitle: "Tác vụ 1: Tóm tắt bài báo khoa học",
          target: "Nguyễn, T. T. N. (2024) — Ứng dụng ChatGPT trong thiết kế bài giảng",
          versions: {
            basic: {
              label: "Cơ bản",
              score: "10/20đ (3·3·2·2)",
              prompt: "Tóm tắt bài báo sau: Nguyễn, T. T. N. (2024). Tổng quan nghiên cứu về ứng dụng ChatGPT trong dạy học và đánh giá ứng dụng ChatGPT vào việc thiết kế bài giảng. Tạp chí Giáo dục, 24(Đặc biệt 9), 21–26.",
              critique: "Tự chia 4 phần, chủ yếu nhắc lại tên và hướng của bài; thiếu mục hạn chế và không điều chỉnh theo trình độ người đọc."
            },
            improved: {
              label: "Cải tiến",
              score: "15/20đ (3·3·5·4)",
              prompt: "Hãy tóm tắt bài báo học thuật dưới đây bằng tiếng Việt, dài khoảng 200 từ, cho sinh viên sư phạm năm 3. Trình bày theo 4 mục: (1) Vấn đề nghiên cứu, (2) Phương pháp, (3) Kết quả chính, (4) Hạn chế. Chỉ dùng thông tin có trong văn bản.",
              critique: "Đạt điểm tối đa 5/5 về cấu trúc; mục Hạn chế ghi rõ chưa đủ căn cứ thay vì tự bịa nhờ câu ràng buộc nguồn."
            },
            advanced: {
              label: "Nâng cao",
              score: "17/20đ (4·4·5·4)",
              prompt: "Bạn là một trợ lý nghiên cứu giáo dục có kinh nghiệm hướng dẫn sinh viên đọc tài liệu học thuật. Nhiệm vụ: tóm tắt bài báo cho sinh viên sư phạm năm 3, dài khoảng 200 từ, bằng tiếng Việt theo 5 bước suy luận (xác định câu hỏi, phương pháp, kết quả, hạn chế, viết bản tóm tắt theo định dạng mẫu Few-shot). Không thêm thông tin ngoài văn bản; thiếu mục nào ghi rõ “bài không nêu”.",
              critique: "Đánh dấu thông tin còn thiếu rất rõ ràng và cụ thể hơn; bài học rút ra là vẫn cần cung cấp toàn văn bài báo thay vì chỉ dán đường dẫn."
            }
          }
        },
        {
          taskId: "t2",
          taskTitle: "Tác vụ 2: Giải thích khái niệm phức tạp",
          target: "Khái niệm “Dạy học giải quyết vấn đề” cho SV Sư phạm năm 2",
          versions: {
            basic: {
              label: "Cơ bản",
              score: "13/20đ (4·3·3·3)",
              prompt: "Giải thích khái niệm dạy học giải quyết vấn đề.",
              critique: "Có định nghĩa, 4 bước và ví dụ Toán 8 đúng nhưng thiếu phần phân biệt với dạy học truyền thống và câu hỏi tự kiểm tra."
            },
            improved: {
              label: "Cải tiến",
              score: "17/20đ (4·4·5·4)",
              prompt: "Hãy giải thích khái niệm “dạy học giải quyết vấn đề” cho sinh viên sư phạm năm 2 chưa học sâu về lý luận dạy học. Trình bày theo cấu trúc 4 mục: Định nghĩa ngắn gọn, Các bước cơ bản, Một ví dụ môn Toán lớp 8, Phân biệt với dạy học thuyết giảng. Độ dài 300–400 từ.",
              critique: "Đủ 4 phần, có bảng so sánh trực quan; tuy nhiên ví dụ phương trình 10.000x = 50.000 còn thiên về thao tác tính toán đơn giản."
            },
            advanced: {
              label: "Nâng cao",
              score: "20/20đ (5·5·5·5)",
              prompt: "Bạn là một giảng viên lý luận dạy học giàu kinh nghiệm. Hãy giải thích khái niệm “dạy học giải quyết vấn đề” cho sinh viên sư phạm năm 2 theo 6 bước: (1) Mở bằng tình huống đời thường gợi trực giác; (2) Nêu định nghĩa chính xác; (3) Chỉ ra 3 đặc điểm cốt lõi; (4) Ví dụ Toán lớp 8 nối từng bước với từng đặc điểm; (5) Nêu hiểu lầm phổ biến và cách sửa; (6) Đặt 2 câu hỏi tự kiểm tra. Kèm đoạn mẫu phong cách “qua sông” (400–500 từ).",
              critique: "Đạt điểm tuyệt đối 20/20! Tính sư phạm xuất sắc, dẫn dắt tự nhiên từ trực giác đời thường tới định nghĩa và kiểm tra mức hiểu."
            }
          }
        },
        {
          taskId: "t3",
          taskTitle: "Tác vụ 3: Tạo bộ câu hỏi ôn tập Toán 8",
          target: "Chủ đề “Phương trình bậc nhất một ẩn” — Ma trận 3–3–3–1",
          versions: {
            basic: {
              label: "Cơ bản",
              score: "11/20đ (3·3·2·3)",
              prompt: "Tạo câu hỏi ôn tập về phương trình bậc nhất một ẩn.",
              critique: "Tạo tới 18 câu, không đúng số lượng và ma trận nhận thức; câu 2 mắc lỗi có 2 phương án đều đúng."
            },
            improved: {
              label: "Cải tiến",
              score: "13/20đ (2·3·4·4)",
              prompt: "Hãy tạo 10 câu hỏi ôn tập về chủ đề “Phương trình bậc nhất một ẩn” cho học sinh lớp 8, gồm 6 trắc nghiệm 4 lựa chọn và 4 tự luận theo phân bố 3 nhận biết – 3 thông hiểu – 3 vận dụng – 1 vận dụng cao, kèm đáp án và lời giải ngắn gọn.",
              critique: "Đủ 10 câu nhưng lệch ma trận thực tế (3–3–2–2); câu 6 không có đáp án hợp lệ và câu 8 thiếu phương trình trong đề."
            },
            advanced: {
              label: "Nâng cao",
              score: "12/20đ (3·2·3·4)",
              prompt: "Bạn là giáo viên Toán THCS từng biên soạn đề kiểm tra theo CT GDPT 2018. Tạo bộ 10 câu (6 TN + 4 TL, phân bố 3–3–3–1) theo 4 bước: (1) Liệt kê kiến thức phủ; (2) Viết đề và tự giải từng bước để kiểm tra đáp án; (3) Thiết kế đáp án nhiễu theo lỗi sai thường gặp của học sinh; (4) Rà soát trùng ý. Kèm 1 câu mẫu Few-shot.",
              critique: "Yêu cầu tự giải giúp AI tự phát hiện lỗi câu 4 và phân tích đáp án nhiễu rõ ràng — minh chứng rõ rằng vẫn luôn cần người học kiểm chứng độc lập."
            }
          }
        }
      ],
      promptScores: [
        { task: "Tác vụ 1: Tóm tắt bài báo", version: "Cơ bản", acc: 3, comp: 3, struct: 2, fit: 2, note: "Tự chia 4 phần, thiếu mục hạn chế, nhắc lại chung chung." },
        { task: "Tác vụ 1: Tóm tắt bài báo", version: "Cải tiến", acc: 3, comp: 3, struct: 5, fit: 4, note: "Đúng 4 mục yêu cầu; ghi rõ khi chưa đủ căn cứ thay vì bịa." },
        { task: "Tác vụ 1: Tóm tắt bài báo", version: "Nâng cao", acc: 4, comp: 4, struct: 5, fit: 4, note: "Đánh dấu thông tin thiếu rõ ràng; còn lỗi nhỏ chưa nhất quán ở bước 2." },
        { task: "Tác vụ 2: Giải thích khái niệm", version: "Cơ bản", acc: 4, comp: 3, struct: 3, fit: 3, note: "Có định nghĩa & ví dụ đúng nhưng thiếu so sánh và câu hỏi tự kiểm tra." },
        { task: "Tác vụ 2: Giải thích khái niệm", version: "Cải tiến", acc: 4, comp: 4, struct: 5, fit: 4, note: "Đủ 4 phần, có bảng so sánh thuyết giảng; ví dụ còn hơi đơn giản." },
        { task: "Tác vụ 2: Giải thích khái niệm", version: "Nâng cao", acc: 5, comp: 5, struct: 5, fit: 5, note: "Đạt tuyệt đối 20/20: mở bằng tình huống đời thường, nối từng bước với đặc điểm cốt lõi, nêu hiểu lầm & 2 câu tự kiểm tra." },
        { task: "Tác vụ 3: Đề ôn Toán 8", version: "Cơ bản", acc: 3, comp: 3, struct: 2, fit: 3, note: "Tạo 18 câu sai cơ cấu; câu 2 có hai phương án đều đúng." },
        { task: "Tác vụ 3: Đề ôn Toán 8", version: "Cải tiến", acc: 2, comp: 3, struct: 4, fit: 4, note: "Đủ 10 câu nhưng lệch ma trận (3–3–2–2); câu 6 lỗi đáp án, câu 8 thiếu đề." },
        { task: "Tác vụ 3: Đề ôn Toán 8", version: "Nâng cao", acc: 3, comp: 2, struct: 3, fit: 4, note: "Phân tích đáp án nhiễu theo lỗi HS; AI tự phát hiện lỗi câu 4 nhưng vẫn cần kiểm tra độc lập." }
      ],
      promptTips: [
        "1. Nêu rõ đối tượng người học và mục đích sử dụng.",
        "2. Chỉ định rõ cấu trúc, số mục, độ dài và số lượng câu.",
        "3. Gán vai trò chuyên môn (Role prompting) đi kèm chuẩn mực đánh giá.",
        "4. Yêu cầu trình bày các bước xử lý chính & tự giải kiểm tra đáp án.",
        "5. Cung cấp ví dụ mẫu (Few-shot) đúng định dạng mong muốn.",
        "6. Ràng buộc nguồn dữ liệu: “chỉ dựa trên văn bản, thiếu thì ghi rõ”.",
        "7. Luôn kiểm chứng độc lập, giải lại bài toán trước khi dùng.",
        "8. Thiết lập sẵn tiêu chí đánh giá đầu ra để lặp và tinh chỉnh prompt."
      ],
      outcome:
        "Khẳng định mối liên hệ chặt chẽ giữa độ rõ ràng của prompt và chất lượng câu trả lời (Tác vụ 2 nâng cao đạt 5/5 trên cả 4 tiêu chí). Tuy nhiên, prompt dài không thay thế được dữ liệu đầu vào đầy đủ và bắt buộc phải có bước kiểm chứng độc lập của người học.",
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
      categoryLabel: "AI SÁNG TẠO & STEM",
      shortTitle: "Infographic STEM đa nền tảng",
      impactStat: "3 AI phối hợp · Draft 1 → Canva A4",
      toolsUsed: ["ChatGPT", "Gemini", "Grok 2", "Canva"],
      beforeAfter: {
        beforeSrc: "assets/evidence/bt5_draft1.png",
        beforeLabel: "Trước · Bản nháp Draft 1 (Illustrator)",
        afterSrc: "assets/evidence/bt5_canva_infographic.png",
        afterLabel: "Sau · Infographic A4 hoàn thiện (Canva)"
      },
      title: "Ứng dụng AI tạo sinh thiết kế học liệu trực quan & Infographic STEM",
      sourceFile: "tmptbyxqn_btcns_chuong5_chuthihoaithuong.docx",
      docFile: {
        name: "BaiTap05_AISangTao_InfographicSTEM_ChuThiHoaiThuong.docx",
        path: "assets/docs/BaiTap05_AISangTao_InfographicSTEM_ChuThiHoaiThuong.docx",
        size: "6.9 MB",
        title: "Báo cáo chiến lược ứng dụng AI tạo sinh thiết kế mô hình dạy học STEM/KHTN"
      },
      summary:
        "Điều phối 3 công cụ AI tạo sinh (ChatGPT xây kịch bản, Gemini truy xuất số liệu STEM thực chứng, Grok 2 định hướng 3D Isometric & bảng màu) theo nguyên tắc “con người trong vòng lặp” để hoàn thiện Infographic A4 trên Canva.",
      objective:
        "Rèn luyện năng lực phối hợp đa nền tảng AI tạo sinh để thiết kế sản phẩm học tập trực quan phục vụ dạy học tích hợp STEM và mô phỏng thí nghiệm Khoa học tự nhiên.",
      deliverables:
        "Báo cáo chiến lược ứng dụng AI tạo sinh (kèm ma trận đối chiếu ChatGPT – Gemini – Grok 2), Draft 1 trên Illustrator, Poster Infographic A4 hoàn thiện trên Canva và định hướng storyboard video KHTN.",
      process: [
        "Thiết lập nguyên tắc “Con người trong vòng lặp” theo khuyến nghị UNESCO (Miao & Holmes, 2023) gắn với CT KHTN 2018 và Công văn 3089 về giáo dục STEM.",
        "ChatGPT (Văn bản): Đóng vai Chuyên gia PPDH tích hợp xây dựng kịch bản poster 4 khối và thông điệp “AI hỗ trợ kiến tạo học liệu – Thực nghiệm kiểm chứng tri thức – Giáo viên làm chủ quá trình sư phạm”.",
        "Gemini (Dữ liệu): Truy xuất và đối chiếu nguồn thực chứng từ Báo Nhân Dân điện tử (2026) — năm 2026 có 212.601/633.415 thí sinh xác nhận nhập học nhóm ngành STEM (33,56%), tổng quy mô 848.286 người học.",
        "Grok 2 (Thị giác): Tư vấn prompt 3D Isometric và bảng màu HEX; sau đó sinh viên trực tiếp biên tập trên Canva, khắc phục lỗi chữ AI, mở rộng quy trình 4 bước thành 5 bước (B1–B5) và bổ sung khối Liêm chính học thuật."
      ],
      aiMatrix: [
        {
          tool: "ChatGPT (OpenAI)",
          role: "Xây dựng kịch bản 4 khối nội dung, thông điệp chủ đạo & chuẩn hóa văn phong học thuật.",
          strength: "Cấu trúc mạch lạc, tiếng Việt tự nhiên, bám sát vai trò sư phạm.",
          control: "Cụ thể hóa bảng tiêu chí so sánh và mở rộng quy trình từ 4 lên 5 bước."
        },
        {
          tool: "Gemini (Google)",
          role: "Tìm kiếm số liệu thực chứng quy mô đào tạo STEM có dẫn liên kết nguồn.",
          strength: "Tích hợp tìm kiếm web kèm nguồn gốc để kiểm chứng chéo.",
          control: "Đối chiếu bài báo gốc trước khi dùng; chỉ đưa vào bối cảnh báo cáo, không suy diễn lên poster."
        },
        {
          tool: "Grok 2 (xAI)",
          role: "Gợi ý prompt hình ảnh 3D Isometric, mã màu HEX và luồng bố cục 4 khối.",
          strength: "Gợi ý thị giác chi tiết, dễ chuyển hóa sang bản thiết kế thực tế.",
          control: "Chữ tiếng Việt trong ảnh AI bị lỗi → tự dàn trang và biên tập chữ hoàn toàn trên Canva."
        }
      ],
      outcome:
        "Khẳng định giá trị cốt lõi của sinh viên không nằm ở việc sinh nội dung tự động mà ở khâu điều phối, kiểm chứng chéo chống “ảo giác AI”, tái cấu trúc thông tin và biên tập thị giác phù hợp với người học Sư phạm KHTN.",
      evidenceImages: [
        {
          src: "assets/evidence/bt5_canva_infographic.png",
          caption: "Sản phẩm hoàn thiện: Bộ Infographic học thuật A4 thiết kế và biên tập trên Canva"
        },
        {
          src: "assets/evidence/bt5_draft1.png",
          caption: "Bản nháp sơ bộ (Draft 1) trước khi tái cấu trúc và tinh gọn thị giác"
        },
        {
          src: "assets/evidence/bt5_chatgpt.png",
          caption: "Phiên làm việc với ChatGPT xây dựng kịch bản 4 khối và thông điệp chủ đạo"
        },
        {
          src: "assets/evidence/bt5_grok.png",
          caption: "Phiên làm việc với Grok 2 đề xuất hình ảnh 3D Isometric và bảng màu"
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
      categoryLabel: "ĐẠO ĐỨC & LIÊM CHÍNH SỐ",
      shortTitle: "Sử dụng AI có trách nhiệm",
      impactStat: "7 nguyên tắc · Chính sách ĐHQGHN",
      toolsUsed: ["ChatGPT", "Chính sách ĐHQGHN", "Infographic"],
      title: "Sử dụng AI có trách nhiệm & Bộ 7 nguyên tắc liêm chính học thuật",
      sourceFile: "tmpbnbqri_cns_baitap6_chuthihoaithuong_25010163.docx",
      docFile: {
        name: "BaiTap06_AICoTrachNhiem_ChuThiHoaiThuong.docx",
        path: "assets/docs/BaiTap06_AICoTrachNhiem_ChuThiHoaiThuong.docx",
        size: "861 KB",
        title: "Báo cáo thực hành sử dụng AI có trách nhiệm & Bộ 7 nguyên tắc cá nhân"
      },
      summary:
        "Tìm hiểu chính sách AI của ĐHQGHN, thực hành lập dàn ý tiểu luận “Vai trò của thí nghiệm ảo trong dạy học KHTN THCS” có khai báo AI minh bạch, phân tích 3 vấn đề đạo đức học thuật và thiết kế Infographic Bộ 7 nguyên tắc cá nhân.",
      objective:
        "Nâng cao nhận thức về liêm chính học thuật, phân định rõ ranh giới giữa hỗ trợ hợp lý với gian lận và hình thành bộ quy tắc đạo đức khi dùng AI.",
      deliverables:
        "Báo cáo thực hành sử dụng AI có trách nhiệm, bản khai báo minh bạch quá trình dùng ChatGPT, phân tích 3 vấn đề đạo đức học thuật, Bộ 7 nguyên tắc cá nhân và Infographic trực quan.",
      process: [
        "Nghiên cứu định hướng và chính sách của ĐHQGHN: khuyến khích sinh viên khai thác AI chủ động để hỗ trợ tìm hiểu kiến thức nhưng tuyệt đối tôn trọng liêm chính học thuật, kiểm chứng nguồn và bảo vệ dữ liệu.",
        "Thực hành có trách nhiệm trên chủ đề “Vai trò của thí nghiệm ảo trong dạy học môn Khoa học tự nhiên ở trường THCS”: dùng ChatGPT gợi ý khía cạnh (Bước 1) và khung dàn ý 3 chương (Bước 2), sau đó chủ động chỉnh sửa bổ sung đặc thù 3 phân môn Vật lí – Hóa học – Sinh học và sự kết hợp giữa thí nghiệm ảo với thí nghiệm thực tế.",
        "Thực hiện Khai báo sử dụng AI minh bạch, đồng thời phân tích sâu 3 khía cạnh đạo đức: (1) Ranh giới hỗ trợ hợp lý vs. gian lận học thuật; (2) Quyền sở hữu trí tuệ & trích dẫn; (3) Nguy cơ phụ thuộc làm suy giảm tư duy phản biện.",
        "Đúc kết Bộ 7 nguyên tắc cá nhân sử dụng AI có trách nhiệm và thiết kế Infographic minh họa dễ nhớ, dễ lan tỏa."
      ],
      ethicsAnalysis: [
        {
          title: "Ranh giới hỗ trợ hợp lý & gian lận",
          detail: "Nằm ở mức độ chủ động tư duy và đóng góp thực chất của người học. Dùng AI để gợi ý dàn ý, giải thích khái niệm là hợp lý; sao chép nguyên văn hay để AI làm trọn bài là vi phạm liêm chính."
        },
        {
          title: "Sở hữu trí tuệ & Trích dẫn",
          detail: "Mọi thông tin AI gợi ý đều phải đối chiếu bằng giáo trình và bài báo khoa học đáng tin cậy; luôn khai báo minh bạch vai trò của AI theo quy định giảng viên."
        },
        {
          title: "AI là “Trợ lý”, không phải “Người làm thay”",
          detail: "Tránh phụ thuộc thụ động làm mai một tư duy phản biện và khả năng diễn đạt bằng ngôn ngữ cá nhân."
        }
      ],
      outcome:
        "Xác lập lập trường học thuật vững vàng: công nghệ AI chỉ phát huy giá trị đích thực khi đi cùng tư duy độc lập, sự trung thực, minh bạch và trách nhiệm của người học đối với sản phẩm cuối cùng.",
      evidenceImages: [
        {
          src: "assets/evidence/bt6_ai_ethics_infographic.png",
          caption: "Infographic Bộ 7 nguyên tắc sử dụng AI có trách nhiệm trong học thuật"
        },
        {
          src: "assets/evidence/bt6_chatgpt_step1.png",
          caption: "Bước 1: Dùng ChatGPT gợi ý khía cạnh triển khai tiểu luận thí nghiệm ảo KHTN"
        },
        {
          src: "assets/evidence/bt6_chatgpt_step2.png",
          caption: "Bước 2: Lập dàn ý chi tiết có chọn lọc, biên tập và khai báo minh bạch"
        }
      ],
      previewImage: "assets/evidence/bt6_ai_ethics_infographic.png",
      cardStyle: "framed-ethics"
    }
  ]
};
