/* Frontend uses ONLY the Supabase publishable key. Never put a secret/service_role key here. */
const SUPABASE_URL = "https://ojiihqwfdfrjynsvbdbs.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Sbz_JWCbe_XBxLedLwNruw_IK-As2RR";
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

const $ = (id) => document.getElementById(id);
let currentUser = null;
let currentProfile = null;
let language = "hi";

function notice(message, error=false) {
  const el = $("notice");
  el.textContent = message;
  el.className = `notice ${error ? "error" : "success"}`;
}
function clearNotice() { $("notice").className = "notice hidden"; }
function show(id, yes) { $(id).classList.toggle("hidden", !yes); }
function tr(hi, en) { return language === "hi" ? hi : en; }

$("langBtn").addEventListener("click", () => {
  language = language === "hi" ? "en" : "hi";
  $("langBtn").textContent = language === "hi" ? "English" : "हिन्दी";
  document.querySelectorAll("[data-hi][data-en]").forEach(el => {
    const textNode = [...el.childNodes].find(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
    if (textNode) textNode.textContent = el.dataset[language] + " ";
    else if (!el.querySelector("input,textarea,select")) el.textContent = el.dataset[language];
  });
});

$("signupForm").addEventListener("submit", async (e) => {
  e.preventDefault(); clearNotice();
  const full_name = $("signupName").value.trim();
  const email = $("signupEmail").value.trim();
  const mobile = $("signupMobile").value.trim();
  const password = $("signupPassword").value;
  if (password.length < 8) return notice(tr("पासवर्ड कम से कम 8 अक्षर का रखें।","Password must be at least 8 characters."), true);
  const { error } = await db.auth.signUp({
    email, password,
    options: { data: { full_name, mobile } }
  });
  if (error) return notice(error.message, true);
  notice(tr("पंजीकरण अनुरोध सफल। Email confirmation चालू है तो अपना ईमेल सत्यापित करके लॉगिन करें।","Registration submitted. If email confirmation is enabled, verify your email before signing in."));
  $("signupForm").reset();
});

$("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault(); clearNotice();
  const { error } = await db.auth.signInWithPassword({
    email: $("loginEmail").value.trim(),
    password: $("loginPassword").value
  });
  if (error) return notice(error.message, true);
  await refreshSession();
});

$("logoutBtn").addEventListener("click", async () => {
  const { error } = await db.auth.signOut();
  if (error) notice(error.message, true);
  await refreshSession();
});

$("applicationForm").addEventListener("submit", async (e) => {
  e.preventDefault(); clearNotice();
  if (!currentUser) return notice(tr("पहले लॉगिन करें।","Please sign in first."), true);
  const payload = {
    user_id: currentUser.id,
    full_name: $("appName").value.trim(),
    father_name: $("fatherName").value.trim() || null,
    mobile: $("appMobile").value.trim(),
    email: $("appEmail").value.trim() || currentUser.email,
    address: $("appAddress").value.trim() || null,
    district: $("appDistrict").value.trim() || "Sultanpur",
    membership_type: $("membershipType").value,
    status: "pending"
  };
  const { error } = await db.from("membership_applications").insert(payload);
  if (error) return notice(error.message, true);
  notice(tr("आपका आवेदन जमा हो गया है।","Your application has been submitted."));
  $("applicationForm").reset();
  $("appDistrict").value = "Sultanpur";
  await loadMyApplications();
});

async function loadMyApplications() {
  const { data, error } = await db.from("membership_applications")
    .select("id, full_name, membership_type, status, submitted_at")
    .eq("user_id", currentUser.id).order("submitted_at", { ascending: false });
  if (error) { $("myApplications").textContent = error.message; return; }
  $("myApplications").innerHTML = renderTable(data || [], false);
}
function renderTable(rows, admin) {
  if (!rows.length) return `<p class="hint">${tr("अभी कोई आवेदन नहीं है।","No applications yet.")}</p>`;
  const head = `<table><thead><tr><th>${tr("नाम","Name")}</th><th>${tr("प्रकार","Type")}</th><th>${tr("स्थिति","Status")}</th><th>${tr("तिथि","Date")}</th>${admin?`<th>${tr("कार्रवाई","Action")}</th>`:""}</tr></thead><tbody>`;
  const body = rows.map(r => `<tr>
    <td>${escapeHtml(r.full_name)}</td><td>${escapeHtml(r.membership_type || "")}</td>
    <td><span class="status ${r.status}">${escapeHtml(r.status)}</span></td>
    <td>${new Date(r.submitted_at).toLocaleDateString()}</td>
    ${admin ? `<td>${r.status === "pending" ? `<button class="mini approve" data-id="${r.id}" data-status="approved">${tr("स्वीकृत","Approve")}</button> <button class="mini reject" data-id="${r.id}" data-status="rejected">${tr("अस्वीकार","Reject")}</button>` : "—"}</td>` : ""}
  </tr>`).join("");
  return head + body + "</tbody></table>";
}
function escapeHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
async function loadAdminApplications() {
  const { data, error } = await db.from("membership_applications")
    .select("id, full_name, membership_type, status, submitted_at")
    .order("submitted_at", { ascending: false });
  if (error) { $("adminApplications").textContent = error.message; return; }
  const rows = data || [];
  $("totalCount").textContent = rows.length;
  $("pendingCount").textContent = rows.filter(x => x.status === "pending").length;
  $("approvedCount").textContent = rows.filter(x => x.status === "approved").length;
  $("adminApplications").innerHTML = renderTable(rows, true);
  $("adminApplications").querySelectorAll("button[data-id]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const { error: updateError } = await db.from("membership_applications")
        .update({ status: btn.dataset.status, reviewed_at: new Date().toISOString(), reviewed_by: currentUser.id })
        .eq("id", btn.dataset.id);
      if (updateError) return notice(updateError.message, true);
      notice(tr("आवेदन की स्थिति अपडेट हुई।","Application status updated."));
      await loadAdminApplications();
    });
  });
}
async function refreshSession() {
  clearNotice();
  const { data: { user } } = await db.auth.getUser();
  currentUser = user || null;
  currentProfile = null;
  show("authView", !currentUser);
  show("memberView", false); show("adminView", false); show("logoutBtn", !!currentUser);
  if (!currentUser) return;
  const { data: profile, error } = await db.from("profiles")
    .select("id, full_name, role, status").eq("id", currentUser.id).single();
  if (error) return notice(tr("Profile नहीं पढ़ा जा सका: ","Could not load profile: ") + error.message, true);
  currentProfile = profile;
  if (profile.status !== "active") return notice(tr("आपका अकाउंट सक्रिय नहीं है।","Your account is not active."), true);
  $("roleBadge").textContent = profile.role;
  show("memberView", true);
  if (profile.role === "super_admin" || profile.role === "staff_admin") {
    show("adminView", true);
    await loadAdminApplications();
  }
  await loadMyApplications();
}
db.auth.onAuthStateChange(() => { setTimeout(refreshSession, 0); });
refreshSession();
