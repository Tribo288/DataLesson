const DATALESSON_API_URL =
  "https://script.google.com/macros/s/AKfycbzWhYdUbAJbSSCgf3EQLQjFOyT7uU5kGhg_nzyQfT2yyID39n3R7DoWJavH6ZH9p9Ez5A/exec";
const DATALESSON_SESSION_KEY = "datalesson.session";

async function requestDataLessonApi(payload) {
  let response;
  try {
    response = await fetch(DATALESSON_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Lỗi kết nối API"
      );
    }
    throw error;
  }

  return parseDataLessonResponse(response);
}

async function requestUsernameAvailability(username) {
  const url = `${DATALESSON_API_URL}?username=${encodeURIComponent(username)}`;
  let response;
  try {
    response = await fetch(url);
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Không thể gọi GET Apps Script. Kiểm tra quyền Web App và CORS."
      );
    }
    throw error;
  }

  const result = await parseDataLessonResponse(response);
  if (typeof result.exists !== "boolean") {
    throw new Error("API GET không trả về trạng thái username hợp lệ.");
  }
  return result.exists;
}

async function parseDataLessonResponse(response) {
  const responseText = await response.text();
  let result;
  try {
    result = JSON.parse(responseText);
  } catch (_error) {
    throw new Error(
      "Apps Script không trả về JSON. Kiểm tra URL và triển khai Web App công khai."
    );
  }

  if (Array.isArray(result)) {
    throw new Error(
      "Apps Script đang trả về danh sách thay vì { status: \"success\", exists: boolean }. Hãy triển khai Code.gs mới; không trả toàn bộ sheet vì có cột password."
    );
  }
  if (!result || typeof result !== "object") {
    throw new Error("Apps Script trả về dữ liệu không đúng định dạng.");
  }

  if (!response.ok || result.status !== "success") {
    const error = new Error(
      result.message ||
        result.error ||
        "Apps Script trả lỗi hoặc contract chưa được triển khai."
    );
    error.code = result.code || "API_ERROR";
    throw error;
  }
  return result;
}

function saveSession(result) {
  if (typeof result.sessionToken !== "string" || !result.sessionToken) {
    throw new Error("API không trả về phiên đăng nhập hợp lệ.");
  }
  window.sessionStorage.setItem(DATALESSON_SESSION_KEY, result.sessionToken);
}

function getSessionToken() {
  return window.sessionStorage.getItem(DATALESSON_SESSION_KEY);
}

function toClientProfile(profile) {
  if (!profile || typeof profile !== "object") {
    throw new Error("API không trả về hồ sơ tài khoản hợp lệ.");
  }

  return {
    ...profile,
    class: profile.lop || "",
    diembt: Number(profile.diem1) || 0,
    diembg: profile.diem2 == null ? "" : String(profile.diem2),
  };
}

window.DataLessonAuth = {
  async signUp({ username, email, password }) {
    const cleanUsername = username.trim();
    if (await requestUsernameAvailability(cleanUsername)) {
      throw new Error("Tên tài khoản đã được sử dụng.");
    }

    const result = await requestDataLessonApi({
      action: "register",
      username: cleanUsername,
      email: email.trim(),
      password,
    });
    saveSession(result);
    return {
      requiresEmailConfirmation: false,
      profile: toClientProfile(result.profile),
    };
  },

  async signIn({ username, password }) {
    const result = await requestDataLessonApi({
      action: "login",
      username: username.trim(),
      password,
    });
    saveSession(result);
    return toClientProfile(result.profile);
  },

  async getCurrentProfile() {
    const sessionToken = getSessionToken();
    if (!sessionToken) return null;

    try {
      const result = await requestDataLessonApi({
        action: "profile",
        sessionToken,
      });
      return toClientProfile(result.profile);
    } catch (error) {
      if (error.code === "SESSION_EXPIRED") {
        window.sessionStorage.removeItem(DATALESSON_SESSION_KEY);
        return null;
      }
      throw error;
    }
  },

  async signOut() {
    const sessionToken = getSessionToken();
    if (!sessionToken) return;

    try {
      await requestDataLessonApi({
        action: "logout",
        sessionToken,
      });
    } finally {
      window.sessionStorage.removeItem(DATALESSON_SESSION_KEY);
    }
  },
};
