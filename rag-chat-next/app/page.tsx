import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <div className={styles.mark} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <p className={styles.kicker}>DataLesson · Học liệu</p>
        <h1>
          Hỏi từ tài liệu.
          <br />
          Học cho đến khi hiểu.
        </h1>
        <p className={styles.description}>
          Đặt câu hỏi với trợ lý học tập. Câu trả lời đi kèm tên tài liệu tham
          khảo để bạn tiện xem lại.
        </p>
        <p className={styles.hint}>
          Mở biểu tượng trò chuyện ở góc dưới để bắt đầu.
        </p>
      </div>
    </main>
  );
}
