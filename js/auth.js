// Syllabus: Scope, Functions, Conditionals, Objects & Browser Storage
// Manages student login, registration, and page protection.

const SESSION_KEY = "learnsphere_session";
const USERS_KEY = "learnsphere_users";

const DEFAULT_USERS = [
  {
    name: "Demo Student",
    email: "student@learnsphere.edu",
    password: "Learn@123",
    track: "Web Development"
  }
];

function getUsers() {
  const saved = localStorage.getItem(USERS_KEY);
  if (!saved) {
    localStorage.setItem(USERS_KEY, JSON.stringify(DEFAULT_USERS));
    return DEFAULT_USERS;
  }
  return JSON.parse(saved);
}

function registerStudent(name, email, password, track) {
  const users = getUsers();
  const cleanEmail = email.trim().toLowerCase();

  // Loop to check if email already exists
  for (let i = 0; i < users.length; i++) {
    if (users[i].email.toLowerCase() === cleanEmail) {
      return { ok: false, message: "This email is already registered." };
    }
  }

  const newUser = {
    name: name.trim(),
    email: cleanEmail,
    password: password,
    track: track
  };

  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return { ok: true, user: newUser };
}

function loginStudent(email, password) {
  const users = getUsers();
  const cleanEmail = email.trim().toLowerCase();

  const foundUser = users.find(function (u) {
    return u.email.toLowerCase() === cleanEmail && u.password === password;
  });

  if (!foundUser) {
    return { ok: false, message: "Invalid email or password." };
  }

  const sessionData = {
    name: foundUser.name,
    email: foundUser.email,
    track: foundUser.track,
    loginTime: new Date().toLocaleTimeString()
  };

  sessionStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
  return { ok: true, user: sessionData };
}

function getCurrentSession() {
  const raw = sessionStorage.getItem(SESSION_KEY);
  return raw ? JSON.parse(raw) : null;
}

function logoutStudent(reason) {
  sessionStorage.removeItem(SESSION_KEY);
  const suffix = reason ? "?reason=" + reason : "";
  window.location.replace("login.html" + suffix);
}

// Protect pages that have <script src="js/auth.js" data-protected="true"></script>
const scriptTag = document.currentScript;
const needsLogin = scriptTag && scriptTag.getAttribute("data-protected") === "true";

if (needsLogin && !getCurrentSession()) {
  window.location.replace("login.html?reason=auth_required");
}
