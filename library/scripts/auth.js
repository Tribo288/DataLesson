const SUPABASE_URL = "https://juenphnsfwoqiwsojtvd.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_e7NYmbT-_7XLaRk6q4NI6Q_voQ9Zb9q";

if (!window.supabase || typeof window.supabase.createClient !== "function") {
  throw new Error("Supabase JS SDK chưa được tải.");
}

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      persistSession: true,
      storage: window.sessionStorage,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  }
);

async function readProfile(userId) {
  const { data, error } = await supabaseClient
    .schema("public")
    .from("auth")
    .select("id, username, email, role, class, diembt, chuoi, diembg")
    .eq("auth_user_id", userId)
    .single();

  if (error) {
    throw new Error(`Không đọc được hồ sơ tài khoản: ${error.message}`);
  }

  return data;
}

window.DataLessonAuth = {
  async signUp({ username, email, password }) {
    const { data, error } = await supabaseClient.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { username: username.trim() },
        emailRedirectTo: new URL("../index.html", window.location.href).href,
      },
    });

    if (error) {
      throw new Error(error.message);
    }

    return { requiresEmailConfirmation: !data.session };
  },

  async signIn({ email, password }) {
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      throw new Error(error.message);
    }

    if (!data.user) {
      throw new Error("Đăng nhập không trả về thông tin tài khoản.");
    }

    return readProfile(data.user.id);
  },

  async getCurrentProfile() {
    const { data, error } = await supabaseClient.auth.getSession();

    if (error) {
      throw new Error(error.message);
    }

    const userId = data.session?.user.id;
    return userId ? readProfile(userId) : null;
  },

  async signOut() {
    const { error } = await supabaseClient.auth.signOut();

    if (error) {
      throw new Error(error.message);
    }
  },
};