const SHEET_NAME = "MockAPI";
const PASSWORD_ITERATIONS = 1;
const LEGACY_PASSWORD_ITERATIONS = 20000;
const SESSION_TTL_SECONDS = 21600;
const REQUIRED_COLUMNS = [
  "id",
  "username",
  "email",
  "password",
  "role",
  "chuoi",
  "lop",
  "diem1",
  "diem2",
];

function doGet(event) {
  try {
    const username =
      event && event.parameter ? String(event.parameter.username || "").trim() : "";
    if (!username) {
      throw apiError("INVALID_INPUT", "Thiếu tham số username.");
    }

    const table = readUserTable();
    const exists = table.users.some(
      (user) => normalizeUsername(user.username) === normalizeUsername(username)
    );
    return jsonResponse({ status: "success", exists: exists });
  } catch (error) {
    return jsonResponse({
      status: "error",
      code: error.code || "SERVER_ERROR",
      message: error.message || "Đã xảy ra lỗi trên máy chủ.",
    });
  }
}

function doPost(event) {
  let request;
  try {
    request = JSON.parse(event.postData.contents);
  } catch (_error) {
    return jsonResponse({
      status: "error",
      code: "INVALID_JSON",
      message: "Nội dung gửi lên không phải JSON hợp lệ.",
    });
  }

  try {
    switch (request.action) {
      case "register":
        return handleRegister(request);
      case "login":
        return handleLogin(request);
      case "profile":
        return handleProfile(request);
      case "logout":
        return handleLogout(request);
      default:
        throw apiError("UNKNOWN_ACTION", "Action không được hỗ trợ.");
    }
  } catch (error) {
    return jsonResponse({
      status: "error",
      code: error.code || "SERVER_ERROR",
      message: error.message || "Đã xảy ra lỗi trên máy chủ.",
    });
  }
}

function handleRegister(request) {
  const username = requiredText(request.username, "username");
  const email = normalizeEmail(request.email);
  const password = requiredPassword(request.password);
  if (password.length < 8) {
    throw apiError("INVALID_PASSWORD", "Mật khẩu phải có ít nhất 8 ký tự.");
  }
  const passwordRecord = createPasswordRecord(password);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  let user;
  try {
    const table = readUserTable();
    const normalizedUsername = normalizeUsername(username);
    if (
      table.users.some(
        (existing) =>
          normalizeUsername(existing.username) === normalizedUsername
      )
    ) {
      throw apiError("USERNAME_EXISTS", "Tên tài khoản đã được sử dụng.");
    }
    if (
      table.users.some(
        (existing) => normalizeEmailValue(existing.email) === email
      )
    ) {
      throw apiError("EMAIL_EXISTS", "Email đã được sử dụng.");
    }

    user = {
      id: Utilities.getUuid(),
      username: username,
      email: email,
      password: passwordRecord,
      role: "hs",
      chuoi: 0,
      lop: "",
      diem1: 0,
      diem2: "",
    };
    table.sheet.appendRow(
      table.headers.map((header) =>
        Object.prototype.hasOwnProperty.call(user, header) ? user[header] : ""
      )
    );
  } finally {
    lock.releaseLock();
  }

  return jsonResponse({
    status: "success",
    profile: publicProfile(user),
    sessionToken: createSession(user.id),
  });
}

function handleLogin(request) {
  const username = requiredText(request.username, "username");
  const password = requiredPassword(request.password);
  const table = readUserTable();
  const user = table.users.find(
    (record) => normalizeUsername(record.username) === normalizeUsername(username)
  );

  if (!user || !verifyAndMigratePassword(password, user, table)) {
    throw apiError(
      "INVALID_CREDENTIALS",
      "Tên tài khoản hoặc mật khẩu không đúng."
    );
  }

  return jsonResponse({
    status: "success",
    profile: publicProfile(user),
    sessionToken: createSession(user.id),
  });
}

function handleProfile(request) {
  const userId = getSessionUserId(request.sessionToken);
  const table = readUserTable();
  const user = table.users.find(
    (record) => String(record.id) === String(userId)
  );
  if (!user) {
    throw apiError("SESSION_EXPIRED", "Phiên đăng nhập đã hết hạn.");
  }

  return jsonResponse({
    status: "success",
    profile: publicProfile(user),
  });
}

function handleLogout(request) {
  const token = requiredText(request.sessionToken, "sessionToken");
  CacheService.getScriptCache().remove(sessionKey(token));
  return jsonResponse({ status: "success" });
}

function getTargetSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) {
    throw apiError("SHEET_NOT_FOUND", "Không tìm thấy Google Sheet liên kết.");
  }

  const sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    throw apiError("SHEET_NOT_FOUND", 'Không tìm thấy tab "MockAPI".');
  }
  return sheet;
}

function readUserTable() {
  const sheet = getTargetSheet();
  const values = sheet.getDataRange().getValues();
  if (values.length === 0) {
    throw apiError("INVALID_SHEET", "Tab MockAPI chưa có hàng tiêu đề.");
  }

  const headers = values[0].map((header) => String(header).trim());
  const missingColumns = REQUIRED_COLUMNS.filter(
    (column) => !headers.includes(column)
  );
  if (missingColumns.length > 0) {
    throw apiError(
      "INVALID_SHEET",
      `Thiếu cột trong tab MockAPI: ${missingColumns.join(", ")}.`
    );
  }

  const users = values.slice(1).map((row, rowIndex) => {
    const user = {};
    headers.forEach((header, index) => {
      user[header] = row[index];
    });
    user.__rowNumber = rowIndex + 2;
    return user;
  });

  return { sheet: sheet, headers: headers, users: users };
}

function publicProfile(user) {
  return {
    id: String(user.id || ""),
    username: String(user.username || ""),
    email: String(user.email || ""),
    role: String(user.role || ""),
    chuoi: Number(user.chuoi) || 0,
    lop: String(user.lop || ""),
    diem1: Number(user.diem1) || 0,
    diem2: user.diem2 == null ? "" : String(user.diem2),
  };
}

function createSession(userId) {
  const token = Utilities.getUuid().replace(/-/g, "") +
    Utilities.getUuid().replace(/-/g, "");
  CacheService.getScriptCache().put(
    sessionKey(token),
    String(userId),
    SESSION_TTL_SECONDS
  );
  return token;
}

function getSessionUserId(token) {
  const sessionToken = requiredText(token, "sessionToken");
  const userId = CacheService.getScriptCache().get(sessionKey(sessionToken));
  if (!userId) {
    throw apiError("SESSION_EXPIRED", "Phiên đăng nhập đã hết hạn.");
  }
  return userId;
}

function sessionKey(token) {
  return `datalesson-session:${token}`;
}

function createPasswordRecord(password) {
  const salt = Utilities.getUuid() + Utilities.getUuid();
  const hash = derivePassword(password, salt);
  return `sha256$${PASSWORD_ITERATIONS}$${salt}$${hash}`;
}

function verifyPassword(password, storedRecord) {
  const parts = storedRecord.split("$");
  if (parts.length === 4 && parts[0] === "sha256") {
    if (Number(parts[1]) !== PASSWORD_ITERATIONS) return false;
    return constantTimeEqual(parts[3], derivePassword(password, parts[2]));
  }
  if (
    parts.length === 4 &&
    parts[0] === "pbkdf2_sha256" &&
    Number(parts[1]) === LEGACY_PASSWORD_ITERATIONS
  ) {
    return constantTimeEqual(
      parts[3],
      deriveLegacyPassword(password, parts[2])
    );
  }
  return false;
}

function verifyAndMigratePassword(password, user, table) {
  const storedPassword = String(user.password || "");
  if (storedPassword.startsWith("sha256$")) {
    return verifyPassword(password, storedPassword);
  }

  const legacyMatch =
    storedPassword.startsWith("pbkdf2_sha256$")
      ? verifyPassword(password, storedPassword)
      : storedPassword === password;
  if (!legacyMatch) return false;

  const upgradedPassword = createPasswordRecord(password);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const passwordColumn = table.headers.indexOf("password") + 1;
    const passwordCell = table.sheet.getRange(
      user.__rowNumber,
      passwordColumn
    );
    const currentPassword = String(passwordCell.getValue() || "");
    if (
      currentPassword === password ||
      currentPassword.startsWith("pbkdf2_sha256$")
    ) {
      passwordCell.setValue(upgradedPassword);
      return verifyPassword(password, upgradedPassword);
    }
    return verifyPassword(password, currentPassword);
  } finally {
    lock.releaseLock();
  }
}

function migrateExistingPasswords() {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const table = readUserTable();
    const passwordColumn = table.headers.indexOf("password") + 1;
    let migratedCount = 0;
    table.users.forEach((user) => {
      const password = String(user.password || "");
      if (
        password &&
        !password.startsWith("sha256$") &&
        !password.startsWith("pbkdf2_sha256$")
      ) {
        table.sheet
          .getRange(user.__rowNumber, passwordColumn)
          .setValue(createPasswordRecord(password));
        migratedCount += 1;
      }
    });
    Logger.log(`Migrated ${migratedCount} password record(s).`);
    return migratedCount;
  } finally {
    lock.releaseLock();
  }
}

function derivePassword(password, salt) {
  const passwordBytes = Utilities.newBlob(password).getBytes();
  const saltBytes = Utilities.newBlob(salt).getBytes();
  const digest = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    saltBytes.concat(passwordBytes)
  );
  return Utilities.base64Encode(digest.map((byte) => byte & 255));
}

function deriveLegacyPassword(password, salt) {
  const passwordBytes = Utilities.newBlob(password).getBytes();
  const saltBytes = Utilities.newBlob(salt).getBytes();
  let block = Utilities.computeHmacSha256Signature(
    saltBytes.concat([0, 0, 0, 1]),
    passwordBytes
  );
  const derived = block.map((byte) => byte & 255);

  for (
    let iteration = 1;
    iteration < LEGACY_PASSWORD_ITERATIONS;
    iteration += 1
  ) {
    block = Utilities.computeHmacSha256Signature(block, passwordBytes);
    for (let index = 0; index < derived.length; index += 1) {
      derived[index] ^= block[index] & 255;
    }
  }

  return Utilities.base64Encode(
    derived.map((byte) => (byte > 127 ? byte - 256 : byte))
  );
}

function constantTimeEqual(left, right) {
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) {
    difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }
  return difference === 0;
}

function normalizeUsername(value) {
  return String(value || "").trim().toLocaleLowerCase();
}

function normalizeEmail(value) {
  const email = normalizeEmailValue(value);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw apiError("INVALID_EMAIL", "Email không hợp lệ.");
  }
  return email;
}

function normalizeEmailValue(value) {
  return String(value || "").trim().toLocaleLowerCase();
}

function requiredText(value, field) {
  if (typeof value !== "string" || value.trim() === "") {
    throw apiError("INVALID_INPUT", `Thiếu trường ${field}.`);
  }
  return value.trim();
}

function requiredPassword(value) {
  if (typeof value !== "string" || value.length === 0) {
    throw apiError("INVALID_PASSWORD", "Mật khẩu không được để trống.");
  }
  return value;
}

function apiError(code, message) {
  const error = new Error(message);
  error.code = code;
  return error;
}

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
