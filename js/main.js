// Syllabus: DOM Fundamentals, DOM Manipulation & Events, Arrays & Loops
// Controls theme, navigation, courses, pricing, dashboard, FAQ, and forms.

const KEYS = {
  THEME: "learnsphere_theme",
  ENROLLED: "learnsphere_enrolled",
  PLAN: "learnsphere_plan",
  PROGRESS: "learnsphere_progress",
  NOTES: "learnsphere_notes"
};

function loadData(key, defaultValue) {
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : defaultValue;
}

function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function showMessage(text) {
  alert(text);
}

/* ---------------- Theme & Navbar ---------------- */
function setupTheme() {
  const btn = document.getElementById("theme-toggle-btn");
  const savedTheme = localStorage.getItem(KEYS.THEME);

  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
  }

  if (btn) {
    btn.textContent = document.body.classList.contains("dark-theme") ? "☀" : "☾";
    btn.addEventListener("click", function () {
      document.body.classList.toggle("dark-theme");
      const isDark = document.body.classList.contains("dark-theme");
      localStorage.setItem(KEYS.THEME, isDark ? "dark" : "light");
      btn.textContent = isDark ? "☀" : "☾";
    });
  }
}

function setupNavbar() {
  const menuBtn = document.getElementById("menu-toggle-btn");
  const navLinks = document.getElementById("primary-nav-links");
  const badge = document.getElementById("nav-user-badge");
  const logoutBtn = document.getElementById("logout-btn");

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      navLinks.classList.toggle("open");
    });
  }

  if (typeof getCurrentSession === "function") {
    const session = getCurrentSession();
    if (badge && session) {
      badge.textContent = "Hi, " + session.name.split(" ")[0];
    }
  }

  if (logoutBtn && typeof logoutStudent === "function") {
    logoutBtn.addEventListener("click", function () {
      logoutStudent("logged_out");
    });
  }
}

/* ---------------- Home Page ---------------- */
function initHome() {
  const grid = document.getElementById("featured-courses-grid");
  const newsletterForm = document.getElementById("newsletter-form");

  if (grid && typeof COURSES_DATA !== "undefined") {
    const featured = COURSES_DATA.slice(0, 3);
    grid.innerHTML = featured
      .map(function (c) {
        return (
          '<article class="card course-card">' +
          "<div>" +
          '<div class="course-top">' +
          '<span class="badge badge-primary">' + c.category + "</span>" +
          '<span class="badge badge-accent">' + c.level + "</span>" +
          "</div>" +
          "<h3>" + c.title + "</h3>" +
          "<p>" + c.summary + "</p>" +
          "</div>" +
          '<div><a href="courses.html" class="btn btn-secondary btn-full" style="margin-top:1rem;">View Courses</a></div>' +
          "</article>"
        );
      })
      .join("");
  }

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("newsletter-email").value.trim();
      const msg = document.getElementById("newsletter-msg");
      if (!email.includes("@") || !email.includes(".")) {
        msg.className = "alert alert-danger";
        msg.textContent = "Please enter a valid email address.";
        return;
      }
      msg.className = "alert alert-success";
      msg.textContent = "Subscribed " + email + " for weekly study guides.";
      newsletterForm.reset();
    });
  }
}

/* ---------------- Courses Page ---------------- */
function initCourses() {
  const grid = document.getElementById("courses-catalog-grid");
  if (!grid || typeof COURSES_DATA === "undefined") return;

  const searchInput = document.getElementById("course-search");
  const levelSelect = document.getElementById("level-filter");
  const categoryBtns = document.querySelectorAll(".filter-btn[data-category]");
  const emptyBox = document.getElementById("courses-empty");
  const modal = document.getElementById("course-modal");
  const modalTitle = document.getElementById("modal-course-title");
  const modalBody = document.getElementById("modal-course-body");
  const closeModalBtn = document.getElementById("close-course-modal");

  let selectedCategory = "All";

  function render() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const level = levelSelect ? levelSelect.value : "All";
    const enrolled = loadData(KEYS.ENROLLED, []);

    const list = COURSES_DATA.filter(function (course) {
      const catOk = selectedCategory === "All" || course.category === selectedCategory;
      const lvlOk = level === "All" || course.level === level;
      const searchOk =
        course.title.toLowerCase().includes(query) ||
        course.instructor.toLowerCase().includes(query);
      return catOk && lvlOk && searchOk;
    });

    if (list.length === 0) {
      grid.innerHTML = "";
      if (emptyBox) emptyBox.style.display = "block";
      return;
    }

    if (emptyBox) emptyBox.style.display = "none";

    grid.innerHTML = list
      .map(function (course) {
        const isEnrolled = enrolled.includes(course.id);
        return (
          '<article class="card course-card">' +
          "<div>" +
          '<div class="course-top">' +
          '<span class="badge badge-primary">' + course.category + "</span>" +
          '<span class="badge badge-warning">' + course.level + "</span>" +
          "</div>" +
          "<h3>" + course.title + "</h3>" +
          "<p>" + course.summary + "</p>" +
          "</div>" +
          "<div>" +
          '<div class="course-meta">' +
          "<span>Instructor: " + course.instructor + "</span>" +
          "<span>" + course.duration + "</span>" +
          "</div>" +
          '<div class="course-actions">' +
          '<button type="button" class="btn btn-secondary btn-sm syllabus-btn" data-id="' + course.id + '">Syllabus</button>' +
          '<button type="button" class="btn ' + (isEnrolled ? "btn-accent" : "btn-primary") + ' btn-sm enroll-btn" data-id="' + course.id + '" style="flex:1;">' +
          (isEnrolled ? "Enrolled" : "Enroll Now") +
          "</button>" +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  categoryBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      categoryBtns.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      selectedCategory = btn.getAttribute("data-category");
      render();
    });
  });

  if (searchInput) searchInput.addEventListener("input", render);
  if (levelSelect) levelSelect.addEventListener("change", render);

  grid.addEventListener("click", function (e) {
    const syllabusBtn = e.target.closest(".syllabus-btn");
    const enrollBtn = e.target.closest(".enroll-btn");

    if (syllabusBtn) {
      const id = syllabusBtn.getAttribute("data-id");
      const course = COURSES_DATA.find(function (c) {
        return c.id === id;
      });
      if (course && modal) {
        modalTitle.textContent = course.title;
        modalBody.innerHTML =
          "<p style='margin-bottom:0.75rem;'>" + course.summary + "</p>" +
          "<ul style='padding-left:1.25rem;'>" +
          course.modules.map(function (m) { return "<li>" + m + "</li>"; }).join("") +
          "</ul>";
        modal.classList.add("show");
      }
    }

    if (enrollBtn) {
      const id = enrollBtn.getAttribute("data-id");
      const enrolled = loadData(KEYS.ENROLLED, []);
      const index = enrolled.indexOf(id);
      if (index === -1) {
        enrolled.push(id);
        showMessage("Course added to My Learning.");
      } else {
        enrolled.splice(index, 1);
        showMessage("Course removed from My Learning.");
      }
      saveData(KEYS.ENROLLED, enrolled);
      render();
    }
  });

  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener("click", function () {
      modal.classList.remove("show");
    });
  }

  render();
}

/* ---------------- Pricing Page ---------------- */
function initPricing() {
  const grid = document.getElementById("pricing-cards-grid");
  if (!grid || typeof PLANS_DATA === "undefined") return;

  const toggleBtn = document.getElementById("billing-toggle-btn");
  const promoInput = document.getElementById("promo-code-input");
  const applyPromoBtn = document.getElementById("apply-promo-btn");
  const promoStatus = document.getElementById("promo-status");
  const modal = document.getElementById("checkout-modal");
  const closeBtn = document.getElementById("close-checkout-modal");
  const form = document.getElementById("checkout-form");
  const summary = document.getElementById("selected-plan-summary");

  let annual = false;
  let discount = 0;
  let chosenPlan = null;

  function calcPrice(price) {
    return discount > 0 ? Math.round(price * (1 - discount / 100)) : price;
  }

  function renderPlans() {
    const activePlan = loadData(KEYS.PLAN, null);

    grid.innerHTML = PLANS_DATA.map(function (plan) {
      const base = annual ? plan.annualPrice : plan.monthlyPrice;
      const finalPrice = calcPrice(base);
      const isCurrent = activePlan && activePlan.id === plan.id;

      return (
        '<article class="card pricing-card' + (plan.featured ? " featured" : "") + '">' +
        (plan.featured ? '<span class="popular-ribbon">Popular</span>' : "") +
        "<div>" +
        "<h3>" + plan.name + "</h3>" +
        "<p>" + plan.description + "</p>" +
        '<div class="price-amount">$' + finalPrice + "<span> / mo</span></div>" +
        '<ul class="plan-features">' +
        plan.features.map(function (f) { return "<li>✓ " + f + "</li>"; }).join("") +
        "</ul>" +
        "</div>" +
        '<button type="button" class="btn ' + (isCurrent ? "btn-accent" : "btn-primary") + ' btn-full choose-plan-btn" data-id="' + plan.id + '">' +
        (isCurrent ? "Active Plan" : "Choose Plan") +
        "</button>" +
        "</article>"
      );
    }).join("");
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      annual = !annual;
      toggleBtn.classList.toggle("annual", annual);
      renderPlans();
    });
  }

  if (applyPromoBtn && promoInput) {
    applyPromoBtn.addEventListener("click", function () {
      const code = promoInput.value.trim().toUpperCase();
      if (code === "LEARN20") {
        discount = 20;
        promoStatus.className = "alert alert-success";
        promoStatus.textContent = "Promo code LEARN20 applied (20% off).";
      } else {
        discount = 0;
        promoStatus.className = "alert alert-danger";
        promoStatus.textContent = "Invalid code. Use LEARN20.";
      }
      renderPlans();
    });
  }

  grid.addEventListener("click", function (e) {
    const btn = e.target.closest(".choose-plan-btn");
    if (!btn) return;
    chosenPlan = PLANS_DATA.find(function (p) {
      return p.id === btn.getAttribute("data-id");
    });
    if (chosenPlan && modal) {
      const price = calcPrice(annual ? chosenPlan.annualPrice : chosenPlan.monthlyPrice);
      summary.textContent = chosenPlan.name + " - $" + price + "/month";
      modal.classList.add("show");
    }
  });

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", function () {
      modal.classList.remove("show");
    });
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("sub-name").value.trim();
      const email = document.getElementById("sub-email").value.trim();
      if (name.length < 2 || !email.includes("@")) {
        showMessage("Please enter a valid name and email.");
        return;
      }
      const price = calcPrice(annual ? chosenPlan.annualPrice : chosenPlan.monthlyPrice);
      saveData(KEYS.PLAN, {
        id: chosenPlan.id,
        name: chosenPlan.name,
        billing: annual ? "Annual" : "Monthly",
        price: price,
        subscriber: name,
        email: email
      });
      modal.classList.remove("show");
      form.reset();
      renderPlans();
      showMessage("Subscription activated!");
    });
  }

  renderPlans();
}

/* ---------------- Dashboard Page ---------------- */
function initDashboard() {
  const userCard = document.getElementById("dashboard-user-card");
  const planBox = document.getElementById("dashboard-plan-box");
  const enrolledBox = document.getElementById("dashboard-enrolled-list");
  const checklistBox = document.getElementById("dashboard-checklist");
  const progressBar = document.getElementById("overall-progress-fill");
  const progressLabel = document.getElementById("overall-progress-text");
  const notesArea = document.getElementById("study-notes-input");
  const saveNotesBtn = document.getElementById("save-notes-btn");
  const resetBtn = document.getElementById("reset-demo-btn");

  if (!planBox || !enrolledBox) return;

  if (userCard && typeof getCurrentSession === "function") {
    const session = getCurrentSession();
    if (session) {
      userCard.innerHTML =
        "<h3>Welcome, " + session.name + "</h3>" +
        "<p>Email: " + session.email + " | Track: " + session.track + "</p>";
    }
  }

  function renderPlan() {
    const plan = loadData(KEYS.PLAN, null);
    if (!plan) {
      planBox.innerHTML =
        "<h3>No Active Plan</h3>" +
        "<p style='margin:0.5rem 0 1rem;'>Select a subscription plan on the Plans page.</p>" +
        '<a href="pricing.html" class="btn btn-primary btn-sm">Choose Plan</a>';
    } else {
      planBox.innerHTML =
        "<h3>Active Plan: " + plan.name + " (" + plan.billing + ")</h3>" +
        "<p>Subscriber: " + plan.subscriber + " | $" + plan.price + "/mo</p>";
    }
  }

  function renderEnrolled() {
    const ids = loadData(KEYS.ENROLLED, []);
    if (ids.length === 0) {
      enrolledBox.innerHTML = "<p>No courses enrolled yet.</p>";
      return;
    }
    const items = COURSES_DATA.filter(function (c) {
      return ids.includes(c.id);
    });
    enrolledBox.innerHTML = items
      .map(function (c) {
        return (
          '<div class="track-preview-item" style="margin-bottom:0.6rem;">' +
          "<div><h4>" + c.title + "</h4><p>" + c.duration + "</p></div>" +
          '<button type="button" class="btn btn-secondary btn-sm remove-btn" data-id="' + c.id + '">Remove</button>' +
          "</div>"
        );
      })
      .join("");
  }

  const milestones = [
    { id: "m1", text: "Practice HTML tags, lists, tables, and forms" },
    { id: "m2", text: "Practice CSS Box Model, Flexbox, and Grid" },
    { id: "m3", text: "Practice JS loops, functions, arrays, and DOM events" }
  ];

  function renderChecklist() {
    const saved = loadData(KEYS.PROGRESS, {});
    let done = 0;

    checklistBox.innerHTML = milestones
      .map(function (m) {
        const checked = Boolean(saved[m.id]);
        if (checked) done++;
        return (
          '<label class="checklist-item' + (checked ? " completed" : "") + '">' +
          '<input type="checkbox" data-id="' + m.id + '" ' + (checked ? "checked" : "") + " />" +
          "<span>" + m.text + "</span>" +
          "</label>"
        );
      })
      .join("");

    const pct = Math.round((done / milestones.length) * 100);
    if (progressBar) progressBar.style.width = pct + "%";
    if (progressLabel) progressLabel.textContent = pct + "% Complete (" + done + "/" + milestones.length + ")";
  }

  enrolledBox.addEventListener("click", function (e) {
    const btn = e.target.closest(".remove-btn");
    if (!btn) return;
    const id = btn.getAttribute("data-id");
    const updated = loadData(KEYS.ENROLLED, []).filter(function (x) {
      return x !== id;
    });
    saveData(KEYS.ENROLLED, updated);
    renderEnrolled();
  });

  if (checklistBox) {
    checklistBox.addEventListener("change", function (e) {
      if (e.target.type !== "checkbox") return;
      const saved = loadData(KEYS.PROGRESS, {});
      saved[e.target.getAttribute("data-id")] = e.target.checked;
      saveData(KEYS.PROGRESS, saved);
      renderChecklist();
    });
  }

  if (notesArea) {
    notesArea.value = loadData(KEYS.NOTES, "");
  }

  if (saveNotesBtn && notesArea) {
    saveNotesBtn.addEventListener("click", function () {
      saveData(KEYS.NOTES, notesArea.value);
      showMessage("Notes saved!");
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      localStorage.removeItem(KEYS.ENROLLED);
      localStorage.removeItem(KEYS.PLAN);
      localStorage.removeItem(KEYS.PROGRESS);
      localStorage.removeItem(KEYS.NOTES);
      if (notesArea) notesArea.value = "";
      renderPlan();
      renderEnrolled();
      renderChecklist();
    });
  }

  renderPlan();
  renderEnrolled();
  renderChecklist();
}

/* ---------------- Contact & FAQ Page ---------------- */
function initContact() {
  const faqList = document.getElementById("faq-accordion-list");
  const form = document.getElementById("contact-support-form");

  if (faqList && typeof FAQ_DATA !== "undefined") {
    faqList.innerHTML = FAQ_DATA.map(function (item, idx) {
      return (
        '<div class="faq-item' + (idx === 0 ? " open" : "") + '">' +
        '<button type="button" class="faq-question">' +
        "<span>" + item.question + "</span>" +
        "<span>" + (idx === 0 ? "−" : "+") + "</span>" +
        "</button>" +
        '<div class="faq-answer"><p>' + item.answer + "</p></div>" +
        "</div>"
      );
    }).join("");

    faqList.addEventListener("click", function (e) {
      const btn = e.target.closest(".faq-question");
      if (!btn) return;
      const item = btn.parentElement;
      const open = item.classList.toggle("open");
      btn.lastElementChild.textContent = open ? "−" : "+";
    });
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const msg = document.getElementById("contact-message").value.trim();
      const errName = document.getElementById("err-contact-name");
      const errEmail = document.getElementById("err-contact-email");
      const errMsg = document.getElementById("err-contact-message");
      const result = document.getElementById("contact-form-result");

      errName.textContent = "";
      errEmail.textContent = "";
      errMsg.textContent = "";
      result.innerHTML = "";

      let ok = true;
      if (name.length < 2) {
        errName.textContent = "Enter at least 2 characters.";
        ok = false;
      }
      if (!email.includes("@") || !email.includes(".")) {
        errEmail.textContent = "Enter a valid email.";
        ok = false;
      }
      if (msg.length < 10) {
        errMsg.textContent = "Enter at least 10 characters.";
        ok = false;
      }
      if (!ok) return;

      result.innerHTML = '<div class="alert alert-success">Message submitted by ' + name + ".</div>";
      form.reset();
    });
  }
}

/* ---------------- Login Page ---------------- */
function initLogin() {
  const tabBtns = document.querySelectorAll(".auth-tab-btn[data-auth-tab]");
  const loginPanel = document.getElementById("panel-login");
  const regPanel = document.getElementById("panel-register");
  const loginForm = document.getElementById("login-form");
  const regForm = document.getElementById("register-form");
  const demoBtn = document.getElementById("fill-demo-btn");
  const banner = document.getElementById("auth-reason-banner");

  const reason = new URLSearchParams(window.location.search).get("reason");
  if (banner && reason === "auth_required") {
    banner.className = "alert alert-danger";
    banner.textContent = "Please sign in first to view that page.";
  } else if (banner && reason === "logged_out") {
    banner.className = "alert alert-success";
    banner.textContent = "You have logged out.";
  }

  function showTab(tab) {
    tabBtns.forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-auth-tab") === tab);
    });
    if (loginPanel) loginPanel.classList.toggle("active", tab === "login");
    if (regPanel) regPanel.classList.toggle("active", tab === "register");
  }

  tabBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      showTab(b.getAttribute("data-auth-tab"));
    });
  });

  document.querySelectorAll(".password-toggle[data-toggle-target]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const input = document.getElementById(btn.getAttribute("data-toggle-target"));
      if (!input) return;
      const isPass = input.type === "password";
      input.type = isPass ? "text" : "password";
      btn.textContent = isPass ? "Hide" : "Show";
    });
  });

  if (demoBtn) {
    demoBtn.addEventListener("click", function () {
      showTab("login");
      document.getElementById("login-email").value = "student@learnsphere.edu";
      document.getElementById("login-password").value = "Learn@123";
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("login-email").value.trim();
      const pass = document.getElementById("login-password").value;
      const status = document.getElementById("login-form-status");
      const res = loginStudent(email, pass);

      if (!res.ok) {
        status.className = "alert alert-danger";
        status.textContent = res.message;
        return;
      }
      window.location.href = "index.html";
    });
  }

  if (regForm) {
    regForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("reg-name").value.trim();
      const email = document.getElementById("reg-email").value.trim();
      const track = document.getElementById("reg-track").value;
      const pass = document.getElementById("reg-password").value;
      const confirm = document.getElementById("reg-confirm-password").value;
      const agreed = document.getElementById("reg-terms").checked;
      const status = document.getElementById("register-form-status");

      if (name.length < 2 || !email.includes("@") || pass.length < 6 || pass !== confirm || !agreed) {
        status.className = "alert alert-danger";
        status.textContent = "Check all fields: valid email, 6+ char password, matching passwords, and terms.";
        return;
      }

      const res = registerStudent(name, email, pass, track);
      if (!res.ok) {
        status.className = "alert alert-danger";
        status.textContent = res.message;
        return;
      }

      regForm.reset();
      showTab("login");
      showMessage("Registered! Now sign in with your new account.");
    });
  }
}

/* ---------------- Start App ---------------- */
document.addEventListener("DOMContentLoaded", function () {
  setupTheme();
  setupNavbar();

  const page = document.body.getAttribute("data-page");
  if (page === "login") initLogin();
  if (page === "home") initHome();
  if (page === "courses") initCourses();
  if (page === "pricing") initPricing();
  if (page === "dashboard") initDashboard();
  if (page === "contact") initContact();
});
