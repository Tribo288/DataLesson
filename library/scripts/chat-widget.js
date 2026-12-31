(() => {
  if (customElements.get("datalesson-chat")) return;

  const scriptUrl = document.currentScript && document.currentScript.src;
  const mascotUrl = scriptUrl
    ? new URL("../../assets/mascot/mascot-wave.webp", scriptUrl).href
    : "";

  class DataLessonChat extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this.isLoading = false;
      this.messages = [
        {
          role: "assistant",
          content: "Xin chào! Bạn muốn tìm hiểu điều gì trong tài liệu?",
        },
      ];
      this.render();
    }

    connectedCallback() {
      if (this.listenersAttached) return;
      this.listenersAttached = true;
      this.shadowRoot
        .querySelector(".toggle")
        .addEventListener("click", () => this.setOpen(true));
      this.shadowRoot
        .querySelector(".close")
        .addEventListener("click", () => this.setOpen(false));
      this.shadowRoot
        .querySelector(".form")
        .addEventListener("submit", (event) => this.handleSubmit(event));
    }

    render() {
      this.shadowRoot.innerHTML = `
        <style>
          :host {
            display: block;
            position: fixed;
            z-index: 1000;
            right: 24px;
            bottom: 24px;
            --chat-text: var(--text, var(--color-text, #1c1917));
            --chat-surface: var(--surface, var(--color-surface, #fff));
            --chat-surface-muted: var(--surface-muted, var(--color-surface-muted, #fafaf9));
            --chat-border: var(--border, var(--color-border, #e7e5e4));
            --chat-border-strong: var(--border-strong, var(--color-border-strong, #d6d3d1));
            --chat-brand: var(--brand, var(--color-primary, #176b5b));
            --chat-brand-hover: var(--brand-hover, var(--color-primary-hover, #12584b));
            --chat-brand-soft: var(--brand-soft, var(--color-primary-soft, #e1eee8));
            --chat-muted: var(--muted, var(--color-text-secondary, #78716c));
            --chat-soft: var(--soft, var(--color-text-muted, #a8a29e));
            --chat-danger: var(--danger, var(--color-danger, #c24136));
            --chat-danger-soft: var(--danger-soft, var(--color-danger-soft, #fff0ef));
            color: var(--chat-text);
            font-family: Inter, ui-sans-serif, system-ui, sans-serif;
          }
          * { box-sizing: border-box; }
          button, input { font: inherit; }
          button:focus-visible, input:focus-visible {
            outline: 3px solid rgb(249 115 22 / 42%);
            outline-offset: 3px;
          }
          [hidden] { display: none !important; }
          .toggle {
            display: grid;
            width: 60px;
            height: 60px;
            place-items: center;
            border: 0;
            border-radius: 50%;
            background: var(--chat-brand);
            color: #fff;
            box-shadow: 0 8px 24px rgb(23 107 91 / 32%);
            cursor: pointer;
            transition: background-color 140ms ease, transform 140ms ease;
          }
          .toggle:hover {
            transform: translateY(-2px);
            background: var(--chat-brand-hover);
          }
          .panel {
            display: flex;
            width: 400px;
            height: 520px;
            max-width: calc(100vw - 32px);
            max-height: calc(100dvh - 48px);
            flex-direction: column;
            overflow: hidden;
            border: 1px solid var(--chat-border);
            border-radius: 18px;
            background: var(--chat-surface);
            box-shadow: 0 16px 48px rgb(0 0 0 / 20%);
          }
          .header {
            display: flex;
            min-height: 76px;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            padding: 14px 16px;
            border-bottom: 1px solid var(--chat-border);
            background: var(--chat-brand-soft);
          }
          .identity { display: flex; min-width: 0; align-items: center; gap: 10px; }
          .avatar {
            display: grid;
            width: 42px;
            height: 42px;
            flex: 0 0 auto;
            place-items: center;
            overflow: hidden;
            border: 1px solid var(--chat-border);
            border-radius: 13px;
            background: var(--chat-surface);
          }
          .avatar img { width: 42px; height: 42px; object-fit: contain; object-position: center bottom; }
          .title { margin: 0; color: var(--chat-text); font-size: 16px; font-weight: 700; line-height: 1.3; }
          .subtitle { margin: 4px 0 0; color: var(--chat-muted); font-size: 12px; line-height: 1.4; }
          .close {
            display: grid;
            width: 36px;
            height: 36px;
            place-items: center;
            border: 1px solid var(--chat-border);
            border-radius: 50%;
            background: var(--chat-surface);
            color: var(--chat-muted);
            font-size: 25px;
            line-height: 1;
            cursor: pointer;
          }
          .messages {
            display: flex;
            min-height: 0;
            flex: 1;
            flex-direction: column;
            gap: 14px;
            overflow-y: auto;
            padding: 18px 14px;
            background: var(--chat-surface-muted);
            overscroll-behavior: contain;
            scrollbar-color: var(--chat-border-strong) transparent;
            scrollbar-width: thin;
          }
          .message { display: flex; max-width: 90%; flex-direction: column; gap: 6px; }
          .message.user { align-self: flex-end; align-items: flex-end; }
          .message.assistant { align-self: flex-start; align-items: flex-start; }
          .bubble {
            padding: 10px 13px;
            border-radius: 15px;
            background: var(--chat-brand-soft);
            color: var(--chat-text);
            font-size: 14px;
            line-height: 1.55;
            overflow-wrap: anywhere;
            white-space: pre-wrap;
          }
          .message.user .bubble { border-bottom-right-radius: 5px; background: var(--chat-brand); color: #fff; }
          .message.assistant .bubble { border-bottom-left-radius: 5px; }
          .bubble.error { background: var(--chat-danger-soft); color: var(--chat-danger); }
          .sources { display: flex; flex-wrap: wrap; gap: 5px; }
          .source {
            max-width: 100%;
            overflow: hidden;
            padding: 4px 8px;
            border: 1px solid var(--chat-border);
            border-radius: 999px;
            background: var(--chat-surface);
            color: var(--chat-brand);
            font-size: 11px;
            line-height: 1.3;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
          .loading { display: flex; align-items: center; gap: 8px; align-self: flex-start; color: var(--chat-muted); font-size: 12px; line-height: 1.5; }
          .loading-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--chat-brand); animation: pulse 900ms ease-in-out infinite alternate; }
          .form { display: flex; align-items: center; gap: 8px; padding: 12px; border-top: 1px solid var(--chat-border); background: var(--chat-surface); }
          .input {
            width: 100%;
            min-width: 0;
            height: 42px;
            padding: 0 12px;
            border: 1px solid var(--chat-border-strong);
            border-radius: 11px;
            background: var(--chat-surface);
            color: var(--chat-text);
            font-size: 14px;
          }
          .input::placeholder { color: var(--chat-soft); }
          .send {
            min-width: 58px;
            height: 42px;
            padding: 0 12px;
            border: 0;
            border-radius: 11px;
            background: var(--chat-brand);
            color: #fff;
            font-size: 13px;
            font-weight: 700;
            cursor: pointer;
          }
          .send:hover:not(:disabled) { background: var(--chat-brand-hover); }
          .send:disabled { cursor: wait; opacity: .65; }
          @keyframes pulse { to { opacity: .35; } }
          @media (max-width: 480px) {
            :host { right: 16px; bottom: 16px; }
            .panel { max-height: calc(100dvh - 32px); }
          }
          @media (prefers-reduced-motion: reduce) {
            .toggle, .loading-dot { animation: none; transition: none; }
          }
        </style>
        <button class="toggle" type="button" aria-label="Mở Mèo giáo sư" aria-expanded="false">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="25" height="25" fill="none">
            <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6.5a7.5 7.5 0 1 1 17-3Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <section class="panel" aria-label="Mèo giáo sư" role="dialog" hidden>
          <header class="header">
            <div class="identity">
              <span class="avatar"><img alt="" /></span>
              <div><h2 class="title">Mèo giáo sư</h2><p class="subtitle">Hỏi đáp theo tài liệu</p></div>
            </div>
            <button type="button" class="close" aria-label="Thu nhỏ khung chat">−</button>
          </header>
          <div class="messages" role="log" aria-live="polite" aria-relevant="additions text"></div>
          <form class="form">
            <input class="input" type="text" placeholder="Nhập câu hỏi của bạn..." aria-label="Câu hỏi" autocomplete="off" />
            <button class="send" type="submit" disabled>Gửi</button>
          </form>
        </section>`;

      const avatar = this.shadowRoot.querySelector(".avatar img");
      if (mascotUrl) avatar.src = mascotUrl;

      this.toggle = this.shadowRoot.querySelector(".toggle");
      this.panel = this.shadowRoot.querySelector(".panel");
      this.messagesElement = this.shadowRoot.querySelector(".messages");
      this.input = this.shadowRoot.querySelector(".input");
      this.sendButton = this.shadowRoot.querySelector(".send");
      this.input.addEventListener("input", () => {
        this.sendButton.disabled = this.isLoading || !this.input.value.trim();
      });
      this.renderMessages();
    }

    setOpen(isOpen) {
      this.panel.hidden = !isOpen;
      this.toggle.hidden = isOpen;
      this.toggle.setAttribute("aria-expanded", String(isOpen));
      if (isOpen) {
        this.input.focus();
        this.scrollToBottom();
      }
    }

    renderMessages() {
      this.messagesElement.replaceChildren();
      this.messages.forEach((message) => {
        const article = document.createElement("article");
        article.className = `message ${message.role}`;
        const bubble = document.createElement("div");
        bubble.className = `bubble${message.isError ? " error" : ""}`;
        bubble.textContent = message.content;
        article.append(bubble);
        if (message.role === "assistant" && message.sources && message.sources.length) {
          const sources = document.createElement("div");
          sources.className = "sources";
          sources.setAttribute("aria-label", "Tài liệu tham khảo");
          message.sources.forEach((source) => {
            const label = document.createElement("span");
            label.className = "source";
            label.textContent = source.filename;
            sources.append(label);
          });
          article.append(sources);
        }
        this.messagesElement.append(article);
      });
      if (this.isLoading) {
        const loading = document.createElement("div");
        loading.className = "loading";
        loading.setAttribute("role", "status");
        loading.innerHTML = '<span class="loading-dot"></span>Đang tìm trong tài liệu...';
        this.messagesElement.append(loading);
      }
      this.scrollToBottom();
    }

    scrollToBottom() {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      this.messagesElement.scrollTo({
        top: this.messagesElement.scrollHeight,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    }

    async handleSubmit(event) {
      event.preventDefault();
      const question = this.input.value.trim();
      if (!question || this.isLoading) return;

      this.messages.push({ role: "user", content: question });
      this.input.value = "";
      this.isLoading = true;
      this.sendButton.disabled = true;
      this.renderMessages();

      try {
        const apiUrl =
          this.getAttribute("api-url") ||
          document.querySelector('meta[name="datalesson-rag-api-url"]')?.content?.trim();
        if (!apiUrl) {
          throw new Error("Chưa cấu hình URL RAG API cho Chat AI.");
        }
        let baseUrl;
        try {
          baseUrl = new URL(apiUrl);
        } catch {
          throw new Error("URL RAG API không hợp lệ.");
        }
        if (!["http:", "https:"].includes(baseUrl.protocol)) {
          throw new Error("URL RAG API không hợp lệ.");
        }

        const response = await fetch(`${baseUrl.href.replace(/\/+$/, "")}/api/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question }),
        });
        const body = await response.text();
        let result;
        try {
          result = body ? JSON.parse(body) : {};
        } catch {
          if (response.ok) throw new Error("Backend trả về dữ liệu chat không hợp lệ.");
          result = body;
        }
        if (!response.ok) {
          throw new Error(this.getServerError(result) || `Yêu cầu thất bại (mã ${response.status}).`);
        }
        if (
          !result ||
          typeof result.answer !== "string" ||
          !Array.isArray(result.sources) ||
          result.sources.some(
            (source) =>
              !source ||
              typeof source.filename !== "string" ||
              typeof source.excerpt !== "string",
          )
        ) {
          throw new Error("Backend trả về dữ liệu chat không hợp lệ.");
        }
        this.messages.push({
          role: "assistant",
          content: result.answer,
          sources: result.sources,
        });
      } catch (error) {
        this.messages.push({
          role: "assistant",
          content:
            error instanceof TypeError
              ? "Không kết nối được RAG backend. Hãy kiểm tra dịch vụ và cấu hình CORS."
              : error instanceof Error
                ? error.message
                : "Không gửi được câu hỏi. Vui lòng thử lại.",
          isError: true,
        });
      } finally {
        this.isLoading = false;
        this.sendButton.disabled = !this.input.value.trim();
        this.renderMessages();
      }
    }

    getServerError(body) {
      if (typeof body === "string") return body.trim();
      if (!body || typeof body !== "object") return "";
      for (const key of ["detail", "message", "error"]) {
        const value = body[key];
        if (typeof value === "string" && value.trim()) return value;
        if (Array.isArray(value)) {
          const messages = value
            .map((item) => {
              if (typeof item === "string") return item;
              return item && typeof item.msg === "string" ? item.msg : "";
            })
            .filter(Boolean);
          if (messages.length) return messages.join("; ");
        }
      }
      return "";
    }
  }

  customElements.define("datalesson-chat", DataLessonChat);
})();
