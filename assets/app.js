/* United Phone Lab — Interactive 2-Tap Repair Estimator & Walkthrough Tabs */
(function () {
  const CATALOG_EN = {
    iphone: {
      label: "iPhone",
      sub: "Screen · Battery · Port",
      turnaround: "Same-day service (most screens & batteries while you wait)",
      models: [
        "iPhone 16 Pro Max / 16 Pro",
        "iPhone 16 / 16 Plus",
        "iPhone 15 Pro Max / 15 Pro",
        "iPhone 15 / 15 Plus",
        "iPhone 14 Series",
        "iPhone 13 Series",
        "iPhone 12 / 11 / SE / Other"
      ],
      issues: [
        "Cracked / Black Screen",
        "Battery Replacement",
        "Charging Port",
        "Back Glass",
        "Front & Rear Camera",
        "Water Damage",
        "Power / Volume Buttons",
        "Full Free Diagnostic"
      ]
    },
    android: {
      label: "Samsung & Android",
      sub: "Galaxy · Pixel · Moto · LG",
      turnaround: "Same-day service on stocked OEM-grade parts",
      models: [
        "Samsung Galaxy S24 / S24 Ultra",
        "Samsung Galaxy S23 / S22 Series",
        "Samsung Galaxy A-Series",
        "Samsung Galaxy Z Fold / Flip",
        "Google Pixel Series",
        "Motorola / OnePlus / TCL / LG / Xiaomi"
      ],
      issues: [
        "Screen / OLED Replacement",
        "Battery Replacement",
        "USB-C Charging Port",
        "Back Glass",
        "Camera Lens / Module",
        "Water Damage",
        "Full Free Diagnostic"
      ]
    },
    tablet: {
      label: "iPad & Tablet",
      sub: "iPad Pro · Air · Galaxy Tab",
      turnaround: "Same-day service on most iPad screens & batteries",
      models: [
        "iPad Pro (11-inch / 12.9-inch / 13-inch)",
        "iPad Air Series",
        "iPad (9th / 10th Gen & Standard)",
        "iPad mini",
        "Samsung Galaxy Tab / Other Tablet"
      ],
      issues: [
        "Cracked Screen / Digitizer",
        "Battery Replacement",
        "Charging Port",
        "No Power / Won't Charge",
        "Full Free Diagnostic"
      ]
    },
    laptop: {
      label: "MacBook & Laptop",
      sub: "Screens · Batteries · Hinges",
      turnaround: "Free same-day hardware diagnostic & fast bench turnaround",
      models: [
        "MacBook Pro (M1 / M2 / M3 / M4 / Intel)",
        "MacBook Air (M1 / M2 / M3 / Intel)",
        "Dell / HP / Lenovo / ASUS Laptop",
        "Gaming Laptop / Other"
      ],
      issues: [
        "Cracked Display / Screen",
        "Battery Replacement",
        "Keyboard / Trackpad",
        "Broken Hinge / Frame",
        "USB-C / Charging Port",
        "Liquid Spill / No Power",
        "Full Free Diagnostic"
      ]
    },
    console: {
      label: "PS5 / Xbox / Switch",
      sub: "HDMI Port · Overheating",
      turnaround: "Precision bench HDMI & port repair — fast local turnaround",
      models: [
        "PlayStation 5 (Standard / Slim / Digital)",
        "Xbox Series X / Series S",
        "Nintendo Switch / Switch OLED",
        "PlayStation 4 / Xbox One"
      ],
      issues: [
        "HDMI Port Repair / No Signal",
        "Overheating / Loud Fan Cleaning",
        "No Power / Power Supply",
        "USB / Charging Port",
        "Disc Drive / Storage Issue",
        "Full Free Diagnostic"
      ]
    },
    microsoldering: {
      label: "Micro-Soldering",
      sub: "Logic Board · Data Recovery",
      turnaround: "Free same-day microscope board diagnostic",
      models: [
        "iPhone Logic Board",
        "MacBook Logic Board",
        "iPad Motherboard",
        "PS5 / Console Motherboard",
        "Samsung / Android Board"
      ],
      issues: [
        "No Power / Motherboard Short",
        "Water / Liquid Damage Recovery",
        "Data Recovery (Dead Device)",
        "Charging IC / Tristar / Audio IC",
        "FPC Connector / Trace Repair"
      ]
    }
  };

  const CATALOG_ES = {
    iphone: {
      label: "iPhone",
      sub: "Pantalla · Batería · Puerto",
      turnaround: "Servicio el mismo día (la mayoría mientras esperas)",
      models: [
        "iPhone 16 Pro Max / 16 Pro",
        "iPhone 16 / 16 Plus",
        "iPhone 15 Pro Max / 15 Pro",
        "iPhone 15 / 15 Plus",
        "iPhone 14 Series",
        "iPhone 13 Series",
        "iPhone 12 / 11 / SE / Otro"
      ],
      issues: [
        "Pantalla Rota / Negra",
        "Cambio de Batería",
        "Puerto de Carga",
        "Cristal Trasero",
        "Cámara Frontal / Trasera",
        "Daño por Agua",
        "Diagnóstico Gratis"
      ]
    },
    android: {
      label: "Samsung y Android",
      sub: "Galaxy · Pixel · Moto · LG",
      turnaround: "Servicio el mismo día con piezas grado OEM",
      models: [
        "Samsung Galaxy S24 / S24 Ultra",
        "Samsung Galaxy S23 / S22",
        "Samsung Galaxy Serie A",
        "Google Pixel / Motorola / LG / Xiaomi"
      ],
      issues: [
        "Cambio de Pantalla",
        "Cambio de Batería",
        "Puerto de Carga USB-C",
        "Cristal Trasero",
        "Daño por Agua",
        "Diagnóstico Gratis"
      ]
    },
    tablet: {
      label: "iPad y Tablet",
      sub: "iPad Pro · Air · Galaxy Tab",
      turnaround: "Reparación el mismo día en la mayoría de iPads",
      models: ["iPad Pro", "iPad Air", "iPad Estándar / mini", "Samsung Galaxy Tab"],
      issues: ["Pantalla Rota", "Batería", "Puerto de Carga", "No Enciende", "Diagnóstico Gratis"]
    },
    laptop: {
      label: "MacBook y Laptop",
      sub: "Pantallas · Baterías · Bisagras",
      turnaround: "Diagnóstico de hardware gratis el mismo día",
      models: ["MacBook Pro", "MacBook Air", "Dell / HP / Lenovo / ASUS", "Otra Laptop"],
      issues: ["Pantalla Rota", "Batería", "Teclado / Bisagra", "Puerto de Carga", "Líquido / No Enciende"]
    },
    console: {
      label: "PS5 / Xbox / Switch",
      sub: "Puerto HDMI · Calentamiento",
      turnaround: "Reparación de precisión en banco — entrega rápida",
      models: ["PlayStation 5 (PS5)", "Xbox Series X / S", "Nintendo Switch / OLED", "PS4 / Xbox One"],
      issues: ["Puerto HDMI / Sin Señal", "Limpieza / Sobrecalentamiento", "No Enciende", "Diagnóstico Gratis"]
    },
    microsoldering: {
      label: "Micro-Soldadura",
      sub: "Placa Base · Recuperación",
      turnaround: "Diagnóstico de placa con microscopio el mismo día",
      models: ["Placa de iPhone", "Placa de MacBook", "Placa de iPad", "Placa de PS5 / Consola"],
      issues: ["No Enciende / Corto en Placa", "Daño por Agua", "Recuperación de Datos", "Reparación de IC / Conector"]
    }
  };

  function initEstimator(root) {
    const isEs = root.dataset.lang === "es";
    const catalog = isEs ? CATALOG_ES : CATALOG_EN;
    const defaultDevice = root.dataset.defaultDevice || "iphone";

    const state = {
      device: catalog[defaultDevice] ? defaultDevice : "iphone",
      model: "",
      issue: "",
      mode: isEs ? "Visita al Laboratorio (12250 NW 7th Ave)" : "Walk-In Lab (12250 NW 7th Ave)"
    };

    const deviceGrid = root.querySelector("[data-device-grid]");
    const modelSelect = root.querySelector("[data-model-select]");
    const issueChips = root.querySelector("[data-issue-chips]");
    const modeBtns = root.querySelectorAll("[data-mode-btn]");
    const form = root.querySelector("[data-quote-form]");
    const confirmBox = root.querySelector("[data-confirm-box]");
    const stepBadges = root.querySelectorAll("[data-step-badge]");

    const sumDevice = root.querySelector("[data-sum-device]");
    const sumModel = root.querySelector("[data-sum-model]");
    const sumIssue = root.querySelector("[data-sum-issue]");
    const sumTurnaround = root.querySelector("[data-sum-turnaround]");
    const sumMode = root.querySelector("[data-sum-mode]");
    const smsBtn = root.querySelector("[data-sms-link]");

    function renderDevices() {
      deviceGrid.innerHTML = "";
      Object.entries(catalog).forEach(([key, item]) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "device-btn" + (state.device === key ? " selected" : "");
        btn.dataset.device = key;
        btn.innerHTML = "<strong>" + item.label + "</strong><span>" + item.sub + "</span>";
        btn.addEventListener("click", () => {
          state.device = key;
          renderDevices();
          renderModelsAndIssues();
          updateSummary();
        });
        deviceGrid.appendChild(btn);
      });
    }

    function renderModelsAndIssues() {
      const item = catalog[state.device];
      modelSelect.innerHTML = "";
      item.models.forEach((m, idx) => {
        const opt = document.createElement("option");
        opt.value = m;
        opt.textContent = m;
        if (idx === 0) state.model = m;
        modelSelect.appendChild(opt);
      });

      issueChips.innerHTML = "";
      state.issue = item.issues[0];
      item.issues.forEach((iss, idx) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "chip-btn" + (idx === 0 ? " selected" : "");
        chip.textContent = iss;
        chip.addEventListener("click", () => {
          state.issue = iss;
          issueChips.querySelectorAll(".chip-btn").forEach((c) => c.classList.remove("selected"));
          chip.classList.add("selected");
          updateSummary();
        });
        issueChips.appendChild(chip);
      });
    }

    function updateSummary() {
      const item = catalog[state.device];
      if (sumDevice) sumDevice.textContent = item.label;
      if (sumModel) sumModel.textContent = state.model;
      if (sumIssue) sumIssue.textContent = state.issue;
      if (sumTurnaround) sumTurnaround.textContent = item.turnaround;
      if (sumMode) sumMode.textContent = state.mode;

      if (smsBtn) {
        const msg = isEs
          ? "Hola United Phone Lab, necesito cotización gratis: " + state.model + " - " + state.issue + " (" + state.mode + ")"
          : "Hi United Phone Lab, I need a free repair quote: " + state.model + " - " + state.issue + " (" + state.mode + ")";
        smsBtn.href = "sms:+17865752629?&body=" + encodeURIComponent(msg);
      }

      if (stepBadges.length >= 2) {
        stepBadges[0].classList.add("is-done");
        stepBadges[1].classList.add("is-active");
      }
    }

    modelSelect.addEventListener("change", () => {
      state.model = modelSelect.value;
      updateSummary();
    });

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        modeBtns.forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        state.mode = btn.dataset.modeValue || btn.textContent.trim();
        updateSummary();
      });
    });

    if (form && confirmBox) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const nameInput = form.querySelector('input[name="name"]');
        const phoneInput = form.querySelector('input[name="phone"]');
        const name = (nameInput?.value || "").trim() || (isEs ? "Cliente" : "Guest");
        const phone = (phoneInput?.value || "").trim();
        const refId = "UPL-" + Math.floor(100000 + Math.random() * 900000);

        const refEl = confirmBox.querySelector("[data-confirm-ref]");
        const detailEl = confirmBox.querySelector("[data-confirm-detail]");
        if (refEl) refEl.textContent = refId;
        if (detailEl) {
          detailEl.textContent = isEs
            ? name + " (" + phone + ") · " + state.model + " — " + state.issue + " · " + state.mode
            : name + " (" + phone + ") · " + state.model + " — " + state.issue + " · " + state.mode;
        }
        confirmBox.classList.add("is-visible");
        if (stepBadges.length >= 3) {
          stepBadges[1].classList.remove("is-active");
          stepBadges[1].classList.add("is-done");
          stepBadges[2].classList.add("is-active");
        }
        confirmBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }

    renderDevices();
    renderModelsAndIssues();
    updateSummary();
  }

  function initTabs() {
    document.querySelectorAll("[data-tabs]").forEach((group) => {
      const btns = group.querySelectorAll("[data-tab-target]");
      const panels = group.querySelectorAll("[data-tab-panel]");
      btns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.dataset.tabTarget;
          btns.forEach((b) => {
            b.classList.toggle("is-active", b === btn);
            b.setAttribute("aria-selected", b === btn ? "true" : "false");
          });
          panels.forEach((p) => {
            p.classList.toggle("is-active", p.dataset.tabPanel === target);
          });
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-estimator]").forEach(initEstimator);
    initTabs();
  });
})();
