"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./page.module.css";

type Period = "week" | "month" | "semester";

const periods: { id: Period; label: string }[] = [
  { id: "week", label: "7 ngày" },
  { id: "month", label: "30 ngày" },
  { id: "semester", label: "Học kỳ" },
];

const usageSeries: Record<Period, { labels: string[]; values: number[] }> = {
  week: {
    labels: ["T2", "T3", "T4", "T5", "T6", "T7", "CN"],
    values: [28, 36, 31, 48, 43, 61, 54],
  },
  month: {
    labels: ["01", "05", "10", "15", "20", "25", "30"],
    values: [23, 32, 29, 43, 39, 57, 54],
  },
  semester: {
    labels: ["T9", "T10", "T11", "T12", "T1", "T2", "T3"],
    values: [20, 31, 38, 35, 49, 58, 64],
  },
};

const periodMetrics: Record<Period, string[]> = {
  week: ["27/128", "412", "4,1", "71%"],
  month: ["86/128", "2.486", "4,6", "72%"],
  semester: ["121/128", "8.740", "4,4", "74%"],
};

const metrics = [
  {
    label: "Sinh viên đã dùng AI",
    detail: "trên tổng số 128 sinh viên",
    tone: "teal",
    icon: "students",
  },
  {
    label: "Lượt hỏi khi làm bài",
    detail: "trong khoảng thời gian đã chọn",
    tone: "orange",
    icon: "messages",
  },
  {
    label: "Lượt hỏi trung bình / bài",
    detail: "trên mỗi bài tập có dùng AI",
    tone: "violet",
    icon: "assignment",
  },
  {
    label: "Yêu cầu giải thích / gợi ý",
    detail: "thay vì xin đáp án hoàn chỉnh",
    tone: "green",
    icon: "sparkle",
  },
] as const;

const usageTypes = [
  { label: "Giải thích khái niệm", value: 34, tone: "teal" },
  { label: "Gỡ lỗi câu SQL", value: 29, tone: "orange" },
  { label: "Gợi ý từng bước", value: 23, tone: "violet" },
  { label: "Rà soát mô hình ER", value: 14, tone: "green" },
];

const assignmentUsage = [
  {
    name: "Lab 03 · JOIN & GROUP BY",
    subtitle: "SQL nâng cao",
    students: "76/128",
    usage: 59,
    prompts: "842 lượt hỏi",
  },
  {
    name: "Lab 02 · Truy vấn cơ bản",
    subtitle: "SELECT, WHERE, ORDER BY",
    students: "63/128",
    usage: 49,
    prompts: "624 lượt hỏi",
  },
  {
    name: "Lab 04 · Chuẩn hóa dữ liệu",
    subtitle: "3NF và phụ thuộc hàm",
    students: "52/128",
    usage: 41,
    prompts: "511 lượt hỏi",
  },
];

function MetricIcon({ name }: { name: (typeof metrics)[number]["icon"] }) {
  const paths = {
    students: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 19v-1.5a5.5 5.5 0 0 1 11 0V19M16 5.5a3 3 0 0 1 0 5.8m1.2 3.2a4.8 4.8 0 0 1 3.3 4.5V19" />
      </>
    ),
    messages: (
      <>
        <path d="M20 11.5a7.5 7.5 0 0 1-8 7.5 8.4 8.4 0 0 1-3.4-.7L4 20l1.2-3.7A7.2 7.2 0 0 1 4 12c0-4.1 3.6-7.5 8-7.5s8 3.1 8 7Z" />
        <path d="M8 12h.01M12 12h.01M16 12h.01" />
      </>
    ),
    assignment: (
      <>
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <path d="M9 4.5h6M8.5 10h7M8.5 14h7M8.5 18h4" />
      </>
    ),
    sparkle: (
      <>
        <path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" />
        <path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function UsageChart({ period }: { period: Period }) {
  const series = usageSeries[period];
  const points = series.values.map((value, index) => ({
    x: 42 + (index * 500) / (series.values.length - 1),
    y: 151 - (value / 70) * 105,
  }));
  const linePoints = points.map(({ x, y }) => `${x},${y}`).join(" ");
  const areaPath = `M ${points[0].x} 160 L ${points
    .map(({ x, y }) => `${x} ${y}`)
    .join(" L ")} L ${points[points.length - 1].x} 160 Z`;

  return (
    <div className={styles.chart}>
      <svg
        className={styles.chartSvg}
        viewBox="0 0 584 190"
        role="img"
        aria-label={`Lượt sinh viên sử dụng AI theo ngày: ${series.values.join(", ")}`}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="usage-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--brand)" stopOpacity=".2" />
            <stop offset="100%" stopColor="var(--brand)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[46, 84, 122, 160].map((y) => (
          <line
            key={y}
            x1="42"
            x2="542"
            y1={y}
            y2={y}
            className={styles.chartGrid}
          />
        ))}
        <path d={areaPath} fill="url(#usage-fill)" />
        <polyline
          points={linePoints}
          fill="none"
          className={styles.chartLine}
        />
        {points.map(({ x, y }, index) => (
          <circle
            key={series.labels[index]}
            cx={x}
            cy={y}
            r="3.5"
            className={styles.chartPoint}
          />
        ))}
      </svg>
      <div className={styles.chartLabels} aria-hidden="true">
        {series.labels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const [period, setPeriod] = useState<Period>("month");
  const activeMetrics = periodMetrics[period];

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} />
              BẢNG ĐIỀU KHIỂN GIẢNG VIÊN
            </p>
            <h1>Quản lý AI học tập</h1>
            <p className={styles.heroDescription}>
              Theo dõi cách sinh viên sử dụng AI khi làm bài và điều chỉnh kho
              giáo trình để trợ lý hỗ trợ đúng trọng tâm môn học.
            </p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href="/documents">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H20v17H7.5A2.5 2.5 0 0 0 5 21.5v-17Z" />
                  <path d="M5 17.5A2.5 2.5 0 0 1 7.5 15H20M9 6h7M9 10h7" />
                </svg>
                Quản lý giáo trình AI
                <span aria-hidden="true">→</span>
              </Link>
              <span className={styles.heroNote}>Mở trực tiếp kho tài liệu</span>
            </div>
          </div>
          <div className={styles.heroAside}>
            <div className={styles.aiOrb} aria-hidden="true">
              <span>AI</span>
              <i />
              <i />
              <i />
            </div>
            <p>Trợ lý đang đồng hành cùng lớp CSDL-K70</p>
            <span className={styles.demoBadge}>
              <span /> Dữ liệu minh họa
            </span>
          </div>
        </section>

        <section className={styles.metricGrid} aria-label="Chỉ số sử dụng AI">
          {metrics.map((metric, index) => (
            <article
              className={styles.metricCard}
              data-tone={metric.tone}
              key={metric.label}
            >
              <div className={styles.metricTop}>
                <span className={styles.metricIcon}>
                  <MetricIcon name={metric.icon} />
                </span>
                <span className={styles.metricPeriod}>
                  {index === 0 ? "Trong kỳ" : periods.find((item) => item.id === period)?.label}
                </span>
              </div>
              <p className={styles.metricLabel}>{metric.label}</p>
              <strong className={styles.metricValue}>
                {activeMetrics[index]}
                {index === 0 && <small> SV</small>}
                {index === 2 && <small> lượt</small>}
              </strong>
              <p className={styles.metricDetail}>{metric.detail}</p>
            </article>
          ))}
        </section>

        <section className={styles.analyticsGrid} aria-label="Phân tích sử dụng AI">
          <article className={`${styles.panel} ${styles.activityPanel}`}>
            <div className={styles.panelHeading}>
              <div>
                <p className={styles.sectionKicker}>HOẠT ĐỘNG HỌC TẬP</p>
                <h2>Mức sử dụng AI khi làm bài</h2>
                <p className={styles.panelDescription}>
                  Số lượt hỏi của sinh viên theo thời gian
                </p>
              </div>
              <div className={styles.periodPicker} aria-label="Khoảng thời gian">
                {periods.map((item) => (
                  <button
                    className={period === item.id ? styles.periodActive : ""}
                    key={item.id}
                    type="button"
                    onClick={() => setPeriod(item.id)}
                    aria-pressed={period === item.id}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            <UsageChart period={period} />
            <div className={styles.chartFooter}>
              <span>
                <i className={styles.legendDot} />
                Lượt sử dụng AI trong bài tập
              </span>
              <small>Thống kê tổng hợp, không xếp hạng cá nhân</small>
            </div>
          </article>

          <article className={`${styles.panel} ${styles.intentPanel}`}>
            <div className={styles.panelHeading}>
              <div>
                <p className={styles.sectionKicker}>MỤC ĐÍCH SỬ DỤNG</p>
                <h2>Sinh viên đang cần hỗ trợ gì?</h2>
                <p className={styles.panelDescription}>
                  Tỷ trọng lượt hỏi trong 30 ngày
                </p>
              </div>
            </div>
            <div className={styles.intentList}>
              {usageTypes.map((item) => (
                <div className={styles.intentItem} key={item.label}>
                  <div className={styles.intentMeta}>
                    <span>{item.label}</span>
                    <strong>{item.value}%</strong>
                  </div>
                  <div className={styles.progressTrack}>
                    <span
                      className={styles.progressValue}
                      data-tone={item.tone}
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.insight}>
              <span className={styles.insightIcon} aria-hidden="true">
                ✦
              </span>
              <p>
                <strong>Điểm tích cực:</strong> 72% lượt hỏi tập trung vào giải
                thích và gợi ý từng bước, thay vì yêu cầu AI làm thay toàn bộ.
              </p>
            </div>
          </article>
        </section>

        <section className={styles.lowerGrid}>
          <article className={`${styles.panel} ${styles.assignmentsPanel}`}>
            <div className={styles.panelHeading}>
              <div>
                <p className={styles.sectionKicker}>TỔNG HỢP THEO BÀI TẬP</p>
                <h2>Bài tập có mức sử dụng AI cao</h2>
                <p className={styles.panelDescription}>
                  Dữ liệu mô phỏng trong 30 ngày gần nhất
                </p>
              </div>
              <span className={styles.aggregateTag}>Theo lớp</span>
            </div>
            <div className={styles.assignmentList}>
              {assignmentUsage.map((assignment, index) => (
                <div className={styles.assignmentRow} key={assignment.name}>
                  <span className={styles.assignmentRank}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className={styles.assignmentName}>
                    <strong>{assignment.name}</strong>
                    <small>{assignment.subtitle}</small>
                  </div>
                  <div className={styles.assignmentUsage}>
                    <div className={styles.assignmentUsageTop}>
                      <strong>{assignment.usage}%</strong>
                      <span>SV dùng AI</span>
                    </div>
                    <div className={styles.progressTrack}>
                      <span
                        className={styles.assignmentBar}
                        style={{ width: `${assignment.usage}%` }}
                      />
                    </div>
                  </div>
                  <div className={styles.assignmentPrompts}>
                    <strong>{assignment.prompts}</strong>
                    <small>{assignment.students} sinh viên</small>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <aside className={`${styles.panel} ${styles.guidancePanel}`}>
            <div className={styles.guidanceIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.36-6.36-1.42 1.42M7.06 16.94l-1.42 1.42m12.72 0-1.42-1.42M7.06 7.06 5.64 5.64" />
                <circle cx="12" cy="12" r="4" />
              </svg>
            </div>
            <p className={styles.sectionKicker}>GỢI Ý CHO GIẢNG VIÊN</p>
            <h2>Biến câu hỏi thành cơ hội học sâu</h2>
            <p className={styles.guidanceText}>
              Sinh viên hỏi nhiều nhất ở phần JOIN và GROUP BY. Hãy bổ sung ví
              dụ có lời giải từng bước vào giáo trình để trợ lý hướng dẫn nhất
              quán hơn.
            </p>
            <Link className={styles.textLink} href="/documents">
              Cập nhật giáo trình AI <span aria-hidden="true">→</span>
            </Link>
            <p className={styles.privacyNote}>
              Chỉ số được tổng hợp theo lớp; dữ liệu trên màn hình này là minh
              họa, chưa kết nối log sử dụng thực tế.
            </p>
          </aside>
        </section>
      </div>
    </main>
  );
}
