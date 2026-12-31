(function () {
  const h = React.createElement;
  const periods = {
    week: {
      label: "7 ngày",
      metrics: ["27/128 SV", "412", "4,1 lượt", "71%"],
      labels: ["T2", "T3", "T4", "T5", "T6", "T7", "CN"],
      values: [28, 36, 31, 48, 43, 61, 54],
    },
    month: {
      label: "30 ngày",
      metrics: ["86/128 SV", "2.486", "4,6 lượt", "72%"],
      labels: ["01", "05", "10", "15", "20", "25", "30"],
      values: [23, 32, 29, 43, 39, 57, 54],
    },
    semester: {
      label: "Học kỳ",
      metrics: ["121/128 SV", "8.740", "4,4 lượt", "74%"],
      labels: ["T9", "T10", "T11", "T12", "T1", "T2", "T3"],
      values: [20, 31, 38, 35, 49, 58, 64],
    },
  };
  const metricLabels = [
    ["Sinh viên đã dùng AI", "trên tổng số 128 sinh viên"],
    ["Lượt hỏi khi làm bài", "trong khoảng thời gian đã chọn"],
    ["Lượt hỏi trung bình / bài", "trên mỗi bài có dùng AI"],
    ["Yêu cầu giải thích / gợi ý", "thay vì xin đáp án hoàn chỉnh"],
  ];
  const purposes = [
    ["Giải thích khái niệm", 34],
    ["Gỡ lỗi câu SQL", 29],
    ["Gợi ý từng bước", 23],
    ["Rà soát mô hình ER", 14],
  ];
  const assignments = [
    ["Lab 03 · JOIN & GROUP BY", "SQL nâng cao", "59%", "842 lượt hỏi", "76/128 sinh viên"],
    ["Lab 02 · Truy vấn cơ bản", "SELECT, WHERE, ORDER BY", "49%", "624 lượt hỏi", "63/128 sinh viên"],
    ["Lab 04 · Chuẩn hóa dữ liệu", "3NF và phụ thuộc hàm", "41%", "511 lượt hỏi", "52/128 sinh viên"],
  ];

  window.TeacherAIManagement = function TeacherAIManagement() {
    const [period, setPeriod] = React.useState("month");
    const data = periods[period];
    const documentsMeta = document.querySelector(
      'meta[name="datalesson-documents-url"]',
    );
    const documentsUrl =
      documentsMeta && documentsMeta.content
        ? documentsMeta.content
        : "/documents";

    return h(
      "section",
      { className: "ai-management", "aria-labelledby": "ai-management-title" },
      h(
        "header",
        { className: "ai-management-heading" },
        h(
          "div",
          null,
          h("span", { className: "ai-management-kicker" }, "DẠY HỌC CÙNG AI"),
          h("h1", { id: "ai-management-title" }, "Quản lý AI"),
          h(
            "p",
            null,
            "Theo dõi cách sinh viên sử dụng AI trong lớp và cập nhật kho giáo trình để trợ lý hỗ trợ đúng trọng tâm.",
          ),
        ),
        h(
          "a",
          {
            className: "ai-documents-link",
            href: documentsUrl,
            target: "_blank",
            rel: "noreferrer",
          },
          h(
            "svg",
            { viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true" },
            h("path", {
              d: "M5 4.5A2.5 2.5 0 0 1 7.5 2H20v17H7.5A2.5 2.5 0 0 0 5 21.5v-17Z",
            }),
            h("path", {
              d: "M5 17.5A2.5 2.5 0 0 1 7.5 15H20M9 6h7M9 10h7",
            }),
          ),
          "Quản lý tài liệu RAG",
          h("span", { "aria-hidden": "true" }, "↗"),
        ),
      ),
      h(
        "section",
        { className: "ai-metric-grid", "aria-label": "Chỉ số sử dụng AI" },
        metricLabels.map(function (metric, index) {
          return h(
            "article",
            { className: "ai-metric-card", key: metric[0] },
            h("span", { className: "ai-metric-index" }, `0${index + 1}`),
            h("p", null, metric[0]),
            h("strong", null, data.metrics[index]),
            h("small", null, metric[1]),
          );
        }),
      ),
      h(
        "div",
        { className: "ai-analysis-grid" },
        h(
          "section",
          { className: "ai-panel", "aria-labelledby": "ai-usage-title" },
          h(
            "div",
            { className: "ai-panel-heading" },
            h(
              "div",
              null,
              h("h2", { id: "ai-usage-title" }, "Mức sử dụng AI khi làm bài"),
              h("p", null, "Lượt hỏi của sinh viên theo thời gian"),
            ),
            h(
              "div",
              { className: "ai-period-tabs", role: "group", "aria-label": "Khoảng thời gian" },
              Object.keys(periods).map(function (key) {
                return h(
                  "button",
                  {
                    key: key,
                    type: "button",
                    className: period === key ? "ai-period-active" : "",
                    "aria-pressed": period === key,
                    onClick: function () {
                      setPeriod(key);
                    },
                  },
                  periods[key].label,
                );
              }),
            ),
          ),
          h(
            "div",
            {
              className: "ai-chart",
              role: "img",
              "aria-label": `Lượt sử dụng AI: ${data.values.join(", ")}`,
            },
            data.values.map(function (value, index) {
              return h(
                "div",
                { className: "ai-chart-column", key: data.labels[index] },
                h("span", { className: "ai-chart-value" }, value),
                h(
                  "div",
                  { className: "ai-chart-track" },
                  h("span", {
                    className: "ai-chart-bar",
                    style: { height: `${(value / 70) * 100}%` },
                  }),
                ),
                h("small", null, data.labels[index]),
              );
            }),
          ),
          h(
            "p",
            { className: "ai-panel-note" },
            "Thống kê tổng hợp theo lớp, không xếp hạng cá nhân.",
          ),
        ),
        h(
          "section",
          { className: "ai-panel", "aria-labelledby": "ai-purpose-title" },
          h(
            "div",
            { className: "ai-panel-heading" },
            h(
              "div",
              null,
              h("h2", { id: "ai-purpose-title" }, "Sinh viên đang cần hỗ trợ gì?"),
              h("p", null, "Tỷ trọng lượt hỏi trong 30 ngày"),
            ),
          ),
          h(
            "div",
            { className: "ai-purpose-list" },
            purposes.map(function (purpose) {
              return h(
                "div",
                { className: "ai-purpose-item", key: purpose[0] },
                h(
                  "div",
                  { className: "ai-purpose-label" },
                  h("span", null, purpose[0]),
                  h("strong", null, `${purpose[1]}%`),
                ),
                h(
                  "div",
                  { className: "ai-purpose-track" },
                  h("span", { style: { width: `${purpose[1]}%` } }),
                ),
              );
            }),
          ),
          h(
            "div",
            { className: "ai-positive-note" },
            h("strong", null, "Điểm tích cực: "),
            "72% lượt hỏi tập trung vào giải thích và gợi ý từng bước.",
          ),
        ),
      ),
      h(
        "div",
        { className: "ai-bottom-grid" },
        h(
          "section",
          { className: "ai-panel ai-assignment-panel", "aria-labelledby": "ai-assignment-title" },
          h(
            "div",
            { className: "ai-panel-heading" },
            h(
              "div",
              null,
              h("h2", { id: "ai-assignment-title" }, "Bài tập có mức sử dụng AI cao"),
              h("p", null, "Dữ liệu minh họa trong 30 ngày gần nhất"),
            ),
          ),
          h(
            "div",
            { className: "ai-assignment-list" },
            assignments.map(function (assignment, index) {
              return h(
                "article",
                { className: "ai-assignment-row", key: assignment[0] },
                h("span", { className: "ai-assignment-rank" }, `0${index + 1}`),
                h(
                  "div",
                  { className: "ai-assignment-name" },
                  h("strong", null, assignment[0]),
                  h("small", null, assignment[1]),
                ),
                h(
                  "div",
                  { className: "ai-assignment-usage" },
                  h("strong", null, assignment[2]),
                  h("small", null, "SV dùng AI"),
                ),
                h(
                  "div",
                  { className: "ai-assignment-prompts" },
                  h("strong", null, assignment[3]),
                  h("small", null, assignment[4]),
                ),
              );
            }),
          ),
        ),
        h(
          "aside",
          { className: "ai-insight-card" },
          h("span", { className: "ai-insight-kicker" }, "GỢI Ý CHO GIẢNG VIÊN"),
          h("h2", null, "Biến câu hỏi thành cơ hội học sâu"),
          h(
            "p",
            null,
            "Sinh viên hỏi nhiều ở phần JOIN và GROUP BY. Hãy bổ sung ví dụ có lời giải từng bước để trợ lý hướng dẫn nhất quán hơn.",
          ),
          h(
            "span",
            { className: "ai-insight-footnote" },
            "Số liệu trên trang là dữ liệu minh họa.",
          ),
        ),
      ),
    );
  };
})();
