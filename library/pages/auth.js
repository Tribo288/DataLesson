const Navbar = window.DataLessonNavbar;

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
    <div>
      <Navbar rootPath="../" showDefaultLinks={false} />
      <main className="min-h-[calc(100vh-3.25rem)] bg-[#4b809c] md:flex">
      <section className="flex min-h-[250px] flex-col items-center justify-center px-6 py-10 text-center text-white md:min-h-[calc(100vh-3.25rem)] md:w-[42%] md:px-10">
        <div className="mb-6 grid h-24 w-24 place-items-center rounded-3xl border border-white/30 bg-white/10 shadow-lg shadow-slate-900/10">
          <svg
            aria-hidden="true"
            className="h-14 w-14"
            viewBox="0 0 48 48"
            fill="none"
          >
            <ellipse cx="24" cy="11" rx="14" ry="6" stroke="currentColor" strokeWidth="3" />
            <path d="M10 11v26c0 3.3 6.3 6 14 6s14-2.7 14-6V11" stroke="currentColor" strokeWidth="3" />
            <path d="M10 20c0 3.3 6.3 6 14 6s14-2.7 14-6M10 29c0 3.3 6.3 6 14 6s14-2.7 14-6" stroke="currentColor" strokeWidth="3" />
          </svg>
        </div>
        <p className="font-serif text-2xl font-bold tracking-[0.18em]">DATALESSON</p>
        <p className="mt-3 max-w-xs text-sm text-white/80 sm:text-base">
          Học cơ sở dữ liệu theo cách trực quan và tương tác
        </p>
      </section>

      <section className="-mt-7 flex flex-1 items-center justify-center rounded-t-[2rem] bg-white px-6 py-12 md:mt-0 md:rounded-l-[4rem] md:rounded-tr-none md:px-12 lg:px-20">
        <div className="w-full max-w-lg">
          <h1 className="mb-10 text-center font-serif text-3xl font-bold tracking-wide text-[#263e5e] sm:text-4xl">
            {isRegistering ? "Đăng ký tài khoản" : "Đăng nhập"}
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="account"
                className="mb-3 block font-serif text-sm font-medium uppercase tracking-wide text-gray-500"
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
                className="h-12 w-full border-b-2 border-gray-300 bg-[#e8f0fd] px-3 text-base text-gray-900 outline-none transition focus:border-[#4b809c] focus:ring-2 focus:ring-[#4b809c]/20"
              />
            </div>

            {isRegistering && (
              <div>
                <label
                  htmlFor="email"
                  className="mb-3 block font-serif text-sm font-medium uppercase tracking-wide text-gray-500"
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
                  className="h-12 w-full border-b-2 border-gray-300 bg-[#e8f0fd] px-3 text-base text-gray-900 outline-none transition focus:border-[#4b809c] focus:ring-2 focus:ring-[#4b809c]/20"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="password"
                className="mb-3 block font-serif text-sm font-medium uppercase tracking-wide text-gray-500"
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
                  className="h-12 w-full border-b-2 border-gray-300 bg-[#e8f0fd] px-3 pr-16 text-base text-gray-900 outline-none transition focus:border-[#4b809c] focus:ring-2 focus:ring-[#4b809c]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                  className="absolute inset-y-0 right-3 text-sm font-medium text-[#4b809c] hover:text-[#315d77]"
                >
                  {showPassword ? "Ẩn" : "Hiện"}
                </button>
              </div>
            </div>

            {isRegistering && (
              <div>
                <label
                  htmlFor="confirm-password"
                  className="mb-3 block font-serif text-sm font-medium uppercase tracking-wide text-gray-500"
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
                  className="h-12 w-full border-b-2 border-gray-300 bg-[#e8f0fd] px-3 text-base text-gray-900 outline-none transition focus:border-[#4b809c] focus:ring-2 focus:ring-[#4b809c]/20"
                />
              </div>
            )}

            {message && (
              <p
                role="status"
                className={`text-sm font-medium ${
                  messageType === "success"
                    ? "text-emerald-700"
                    : messageType === "info"
                      ? "text-[#4b809c]"
                      : "text-red-600"
                }`}
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-[#4b809c] px-5 py-3.5 font-serif text-lg font-bold text-white transition hover:bg-[#3d6f89] focus:outline-none focus:ring-4 focus:ring-[#4b809c]/30 disabled:cursor-wait disabled:opacity-70"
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
              className="mx-auto mt-8 block w-fit text-sm font-medium text-[#4b809c] underline decoration-[#4b809c]/50 underline-offset-4 hover:text-[#315d77]"
            >
              Quên mật khẩu?
            </a>
          )}

          <p className="mt-8 text-center text-sm text-gray-600">
            {isRegistering ? "Đã có tài khoản?" : "Chưa có tài khoản?"}{" "}
            <button
              type="button"
              onClick={() => {
                setIsRegistering((registering) => !registering);
                setMessage("");
              }}
              className="font-semibold text-[#4b809c] underline underline-offset-4 hover:text-[#315d77]"
            >
              {isRegistering ? "Đăng nhập" : "Đăng ký"}
            </button>
          </p>
        </div>
      </section>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<LoginApp />);
