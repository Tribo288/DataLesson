const ThemeToggle = window.DataLessonThemeToggle;

function LoginApp() {
  const [isRegistering, setIsRegistering] = React.useState(false);
  const [accountInput, setAccountInput] = React.useState("");
  const [emailInput, setEmailInput] = React.useState("");
  const [passwordInput, setPasswordInput] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [message, setMessage] = React.useState("");
  const [messageType, setMessageType] = React.useState("error");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [rememberPassword, setRememberPassword] = React.useState(false);
  const rememberedCredentialsKey = "datalesson.remembered-credentials";

  React.useEffect(() => {
    if (isRegistering) return;

    try {
      const savedCredentials = JSON.parse(
        window.localStorage.getItem(rememberedCredentialsKey) || "null"
      );
      if (savedCredentials?.username && savedCredentials?.password) {
        setAccountInput(savedCredentials.username);
        setPasswordInput(savedCredentials.password);
        setRememberPassword(true);
      }
    } catch (_error) {
      window.localStorage.removeItem(rememberedCredentialsKey);
    }
  }, [isRegistering]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const auth = window.DataLessonAuth;

    if (!auth) {
      setMessage("Chưa khởi tạo được kết nối dịch vụ tài khoản.");
      setMessageType("error");
      return;
    }

    if (isRegistering && passwordInput !== confirmPassword) {
      setMessage("Mật khẩu xác nhận không trùng khớp.");
      setMessageType("error");
      return;
    }

    setIsSubmitting(true);
    setMessage("");
    try {
      if (isRegistering) {
        const { requiresEmailConfirmation } = await auth.signUp({
          username: accountInput,
          email: emailInput,
          password: passwordInput,
        });

        if (requiresEmailConfirmation) {
          setMessage("Đăng ký thành công. Hãy kiểm tra email để xác nhận tài khoản.");
          setMessageType("info");
          return;
        }

        window.location.href = "../index.html";
        return;
      }

      await auth.signIn({
        username: accountInput,
        password: passwordInput,
      });
      if (rememberPassword) {
        window.localStorage.setItem(
          rememberedCredentialsKey,
          JSON.stringify({
            username: accountInput.trim(),
            password: passwordInput,
          })
        );
      } else {
        window.localStorage.removeItem(rememberedCredentialsKey);
      }
      window.location.href = "../index.html";
    } catch (error) {
      if (error instanceof TypeError) {
        setMessage("Không thể kết nối Apps Script API. Kiểm tra URL, quyền Anyone, CORS và phiên bản Web App đã triển khai.");
        setMessageType("error");
        return;
      }
      if (error instanceof Error) {
        setMessage(error.message);
        setMessageType("error");
        return;
      }
      throw error;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative flex min-h-dvh flex-col bg-[#176b5b] md:flex-row">
      <header className="absolute right-4 top-4 z-10 flex items-center gap-2 sm:right-6 sm:top-6">
        <a
          href="../index.html"
          className="inline-flex min-h-11 items-center rounded-lg border border-white/30 bg-white/10 px-4 text-sm font-semibold text-white transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
        >
          Trang chủ
        </a>
        <ThemeToggle />
      </header>

      <section className="flex min-h-[260px] flex-col items-center justify-center px-6 pb-8 pt-20 text-center text-white md:min-h-dvh md:w-[42%] md:px-10 md:py-12">
        <div className="mb-6 grid h-20 w-20 place-items-center rounded-2xl border border-white/30 bg-white/10 sm:h-24 sm:w-24">
          <svg
            aria-hidden="true"
            className="h-12 w-12 sm:h-14 sm:w-14"
            viewBox="0 0 48 48"
            fill="none"
          >
            <ellipse cx="24" cy="11" rx="14" ry="6" stroke="currentColor" strokeWidth="3" />
            <path d="M10 11v26c0 3.3 6.3 6 14 6s14-2.7 14-6V11" stroke="currentColor" strokeWidth="3" />
            <path d="M10 20c0 3.3 6.3 6 14 6s14-2.7 14-6M10 29c0 3.3 6.3 6 14 6s14-2.7 14-6" stroke="currentColor" strokeWidth="3" />
          </svg>
        </div>
        <p className="text-2xl font-bold tracking-[0.12em] sm:text-3xl">DATALESSON</p>
        <p className="mt-3 max-w-xs text-sm leading-6 text-white/85 sm:text-base">
          Học cơ sở dữ liệu theo cách trực quan và tương tác
        </p>
      </section>

      <section className="login-form-panel flex flex-1 items-center justify-center rounded-t-3xl bg-white px-6 pb-12 pt-10 md:min-h-dvh md:rounded-l-3xl md:rounded-tr-none md:px-12 md:pb-12 md:pt-24 lg:px-20">
        <div className="w-full max-w-md">
          <h1 className="login-heading mb-8 text-center text-3xl font-bold tracking-tight text-[#163c37] sm:text-4xl">
            {isRegistering ? "Đăng ký tài khoản" : "Đăng nhập"}
          </h1>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="account"
                className="login-label mb-2 block text-sm font-semibold text-gray-700"
              >
                Tên tài khoản
              </label>
              <input
                id="account"
                name="account"
                type="text"
                autoComplete="username"
                required
                value={accountInput}
                onChange={(event) => {
                  setAccountInput(event.target.value);
                  setMessage("");
                }}
                className="login-input h-12 w-full rounded-lg border border-gray-300 bg-white px-3 text-base text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#176b5b] focus:ring-2 focus:ring-[#176b5b]/20"
              />
            </div>

            {isRegistering && (
              <div>
                <label
                  htmlFor="email"
                  className="login-label mb-2 block text-sm font-semibold text-gray-700"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={emailInput}
                  onChange={(event) => {
                    setEmailInput(event.target.value);
                    setMessage("");
                  }}
                  className="login-input h-12 w-full rounded-lg border border-gray-300 bg-white px-3 text-base text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#176b5b] focus:ring-2 focus:ring-[#176b5b]/20"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="password"
                className="login-label mb-2 block text-sm font-semibold text-gray-700"
              >
                Mật khẩu
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={isRegistering ? "new-password" : "current-password"}
                  minLength={isRegistering ? 8 : undefined}
                  required
                  value={passwordInput}
                  onChange={(event) => {
                    setPasswordInput(event.target.value);
                    setMessage("");
                  }}
                  className="login-input h-12 w-full rounded-lg border border-gray-300 bg-white px-3 pr-16 text-base text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#176b5b] focus:ring-2 focus:ring-[#176b5b]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                  className="login-link absolute inset-y-0 right-1 grid min-h-11 min-w-11 place-items-center rounded-md px-2 text-sm font-semibold text-[#176b5b] hover:text-[#0f4e43] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/40"
                >
                  {showPassword ? "Ẩn" : "Hiện"}
                </button>
              </div>
              {isRegistering && (
                <p className="login-muted mt-2 text-sm text-gray-600">
                  Tối thiểu 8 ký tự.
                </p>
              )}
            </div>

            {isRegistering && (
              <div>
                <label
                  htmlFor="confirm-password"
                  className="login-label mb-2 block text-sm font-semibold text-gray-700"
                >
                  Xác nhận mật khẩu
                </label>
                <input
                  id="confirm-password"
                  name="confirm-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  value={confirmPassword}
                  onChange={(event) => {
                    setConfirmPassword(event.target.value);
                    setMessage("");
                  }}
                  className="login-input h-12 w-full rounded-lg border border-gray-300 bg-white px-3 text-base text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#176b5b] focus:ring-2 focus:ring-[#176b5b]/20"
                />
              </div>
            )}

            {!isRegistering && (
              <label
                htmlFor="remember-password"
                className="login-label flex min-h-11 items-center gap-3 text-sm font-medium text-gray-700"
              >
                <input
                  id="remember-password"
                  name="remember-password"
                  type="checkbox"
                  checked={rememberPassword}
                  onChange={(event) => setRememberPassword(event.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 accent-[#176b5b]"
                />
                Ghi nhớ tài khoản và mật khẩu
              </label>
            )}

            {message && (
              <p
                role={messageType === "error" ? "alert" : "status"}
                className={`login-message rounded-lg border px-3 py-2.5 text-sm font-medium ${
                  messageType === "success"
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                    : messageType === "info"
                      ? "border-teal-200 bg-teal-50 text-teal-900"
                      : "border-red-200 bg-red-50 text-red-700"
                }`}
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-[#176b5b] px-5 py-3.5 text-base font-bold text-white transition hover:bg-[#12584b] focus:outline-none focus:ring-4 focus:ring-[#176b5b]/30 disabled:cursor-wait disabled:opacity-70"
            >
              {isSubmitting
                ? "Đang xử lý..."
                : isRegistering
                  ? "Tạo tài khoản"
                  : "Đăng nhập"}
            </button>
          </form>

          {!isRegistering && (
            <a
              href="#forgot-password"
              className="login-link mx-auto mt-6 block w-fit text-sm font-semibold text-[#176b5b] underline decoration-[#176b5b]/50 underline-offset-4 hover:text-[#0f4e43]"
            >
              Quên mật khẩu?
            </a>
          )}

          <p className="login-muted mt-6 text-center text-sm text-gray-600">
            {isRegistering ? "Đã có tài khoản?" : "Chưa có tài khoản?"}{" "}
            <button
              type="button"
              onClick={() => {
                setIsRegistering((registering) => !registering);
                setMessage("");
              }}
              className="login-link font-semibold text-[#176b5b] underline underline-offset-4 hover:text-[#0f4e43]"
            >
              {isRegistering ? "Đăng nhập" : "Đăng ký"}
            </button>
          </p>
        </div>
      </section>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<LoginApp />);
