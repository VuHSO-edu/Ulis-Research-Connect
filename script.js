"use strict";

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initSurveyFilter();
  initPublishSurveyForm();
  initRegisterForm();
});

/**
 * Chuẩn hóa chuỗi để tìm kiếm không phân biệt hoa thường & dấu tiếng Việt
 */
function normalizeText(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .trim();
}

/**
 * Escape HTML để tránh XSS khi hiển thị nội dung người dùng nhập
 */
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

/**
 * 1. Điều hướng mobile (Hamburger Menu)
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (!toggleBtn || !mobileNav) return;

  function setMenuOpen(isOpen) {
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute("aria-label", isOpen ? "Đóng menu điều hướng" : "Mở menu điều hướng");
    mobileNav.hidden = !isOpen;
  }

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isExpanded);
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggleBtn.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      toggleBtn.focus();
    }
  });
}

/**
 * 2. Tìm kiếm và lọc khảo sát (Mục 4)
 */
function initSurveyFilter() {
  const searchInput = document.getElementById("survey-search");
  const clearBtn = document.getElementById("clear-search-btn");
  const chips = Array.from(document.querySelectorAll(".filter-chip"));
  const cards = Array.from(document.querySelectorAll(".survey-card"));
  const countEl = document.getElementById("survey-result-count");
  const emptyState = document.getElementById("survey-empty-state");
  const resetBtn = document.getElementById("reset-filters-btn");

  if (!searchInput || !cards.length) return;

  let activeTopic = "all";

  function applyFilter() {
    const rawQuery = searchInput.value;
    const normalizedQuery = normalizeText(rawQuery);

    if (clearBtn) {
      clearBtn.hidden = rawQuery.length === 0;
    }

    let visibleCount = 0;

    cards.forEach((card) => {
      const topic = card.dataset.topic || "";
      const searchable = normalizeText(card.dataset.search || card.textContent || "");

      const matchesTopic = activeTopic === "all" || topic === activeTopic;
      const matchesQuery = normalizedQuery === "" || searchable.includes(normalizedQuery);
      const isVisible = matchesTopic && matchesQuery;

      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    if (countEl) {
      countEl.innerHTML = `Hiển thị <strong>${visibleCount}</strong> khảo sát phù hợp`;
    }

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }
  }

  searchInput.addEventListener("input", applyFilter);

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      applyFilter();
      searchInput.focus();
    });
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeTopic = chip.dataset.topic || "all";
      chips.forEach((c) => c.classList.toggle("is-active", c === chip));
      applyFilter();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      searchInput.value = "";
      activeTopic = "all";
      chips.forEach((c) => c.classList.toggle("is-active", c.dataset.topic === "all"));
      applyFilter();
      searchInput.focus();
    });
  }
}

/**
 * Helper hiển thị lỗi cho từng trường trong form
 */
function setFieldError(inputEl, errorEl, message) {
  const group = inputEl.closest(".form-group");
  if (message) {
    if (group) group.classList.add("has-error");
    inputEl.setAttribute("aria-invalid", "true");
    if (errorEl) errorEl.textContent = message;
  } else {
    if (group) group.classList.remove("has-error");
    inputEl.removeAttribute("aria-invalid");
    if (errorEl) errorEl.textContent = "";
  }
}

function isValidHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * 3. Form Đăng khảo sát -> Trạng thái Chờ phê duyệt (Mục 5)
 */
function initPublishSurveyForm() {
  const form = document.getElementById("publish-survey-form");
  const pendingState = document.getElementById("publish-pending-state");
  const pendingSummary = document.getElementById("pending-summary");
  const submitAnotherBtn = document.getElementById("submit-another-btn");

  if (!form || !pendingState) return;

  const nameInput = document.getElementById("survey-name");
  const topicInput = document.getElementById("survey-topic");
  const descInput = document.getElementById("survey-desc");
  const urlInput = document.getElementById("survey-url");

  const nameError = document.getElementById("error-survey-name");
  const topicError = document.getElementById("error-survey-topic");
  const descError = document.getElementById("error-survey-desc");
  const urlError = document.getElementById("error-survey-url");

  function validateField(input) {
    const val = input.value.trim();

    if (input === nameInput) {
      if (!val) {
        setFieldError(nameInput, nameError, "Vui lòng nhập tên khảo sát.");
        return false;
      }
      setFieldError(nameInput, nameError, "");
      return true;
    }

    if (input === topicInput) {
      if (!val) {
        setFieldError(topicInput, topicError, "Vui lòng chọn chủ đề / lĩnh vực.");
        return false;
      }
      setFieldError(topicInput, topicError, "");
      return true;
    }

    if (input === descInput) {
      if (!val) {
        setFieldError(descInput, descError, "Vui lòng nhập mô tả khảo sát.");
        return false;
      }
      setFieldError(descInput, descError, "");
      return true;
    }

    if (input === urlInput) {
      if (!val) {
        setFieldError(urlInput, urlError, "Vui lòng nhập đường dẫn biểu mẫu.");
        return false;
      }
      if (!isValidHttpUrl(val)) {
        setFieldError(urlInput, urlError, "Đường dẫn phải bắt đầu bằng https:// hoặc http://");
        return false;
      }
      setFieldError(urlInput, urlError, "");
      return true;
    }

    return true;
  }

  [nameInput, topicInput, descInput, urlInput].forEach((el) => {
    el.addEventListener("input", () => validateField(el));
    el.addEventListener("change", () => validateField(el));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const fields = [nameInput, topicInput, descInput, urlInput];
    let firstInvalid = null;

    fields.forEach((field) => {
      const ok = validateField(field);
      if (!ok && !firstInvalid) {
        firstInvalid = field;
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const surveyName = nameInput.value.trim();
    const surveyTopic = topicInput.value.trim();
    const surveyDesc = descInput.value.trim();
    const surveyUrl = urlInput.value.trim();

    if (pendingSummary) {
      pendingSummary.innerHTML = `
        <p><strong>Tên khảo sát:</strong> ${escapeHtml(surveyName)}</p>
        <p><strong>Chủ đề / Lĩnh vực:</strong> ${escapeHtml(surveyTopic)}</p>
        <p><strong>Mô tả:</strong> ${escapeHtml(surveyDesc)}</p>
        <p><strong>Liên kết biểu mẫu:</strong> ${escapeHtml(surveyUrl)}</p>
      `;
    }

    form.hidden = true;
    pendingState.hidden = false;
    pendingState.focus();
  });

  if (submitAnotherBtn) {
    submitAnotherBtn.addEventListener("click", () => {
      form.reset();
      [nameInput, topicInput, descInput, urlInput].forEach((field) => {
        const errEl = document.getElementById(`error-${field.id}`);
        setFieldError(field, errEl, "");
      });
      pendingState.hidden = true;
      form.hidden = false;
      nameInput.focus();
    });
  }
}

/**
 * 4. Form Đăng ký sử dụng website chính thức (Mục 7)
 */
function initRegisterForm() {
  const form = document.getElementById("register-form");
  const successBox = document.getElementById("register-success");
  const successText = document.getElementById("register-success-text");
  const anotherBtn = document.getElementById("register-another-btn");

  if (!form || !successBox) return;

  const nameInput = document.getElementById("reg-name");
  const emailInput = document.getElementById("reg-email");
  const roleInput = document.getElementById("reg-role");

  const nameError = document.getElementById("error-reg-name");
  const emailError = document.getElementById("error-reg-email");
  const roleError = document.getElementById("error-reg-role");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validateField(input) {
    const val = input.value.trim();

    if (input === nameInput) {
      if (!val) {
        setFieldError(nameInput, nameError, "Vui lòng nhập họ và tên.");
        return false;
      }
      setFieldError(nameInput, nameError, "");
      return true;
    }

    if (input === emailInput) {
      if (!val) {
        setFieldError(emailInput, emailError, "Vui lòng nhập email liên hệ.");
        return false;
      }
      if (!emailRegex.test(val)) {
        setFieldError(emailInput, emailError, "Định dạng email chưa hợp lệ.");
        return false;
      }
      setFieldError(emailInput, emailError, "");
      return true;
    }

    if (input === roleInput) {
      if (!val) {
        setFieldError(roleInput, roleError, "Vui lòng chọn nhu cầu sử dụng.");
        return false;
      }
      setFieldError(roleInput, roleError, "");
      return true;
    }

    return true;
  }

  [nameInput, emailInput, roleInput].forEach((el) => {
    el.addEventListener("input", () => validateField(el));
    el.addEventListener("change", () => validateField(el));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const fields = [nameInput, emailInput, roleInput];
    let firstInvalid = null;

    fields.forEach((field) => {
      const ok = validateField(field);
      if (!ok && !firstInvalid) {
        firstInvalid = field;
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    if (successText) {
      successText.textContent = `Cảm ơn ${nameInput.value.trim()}! Chúng tôi đã ghi nhận email ${emailInput.value.trim()} và sẽ gửi thông báo ngay khi phiên bản chính thức ra mắt.`;
    }

    form.hidden = true;
    successBox.hidden = false;
    successBox.focus();
  });

  if (anotherBtn) {
    anotherBtn.addEventListener("click", () => {
      form.reset();
      [nameInput, emailInput, roleInput].forEach((field) => {
        const errEl = document.getElementById(`error-${field.id}`);
        setFieldError(field, errEl, "");
      });
      successBox.hidden = true;
      form.hidden = false;
      nameInput.focus();
    });
  }
}
