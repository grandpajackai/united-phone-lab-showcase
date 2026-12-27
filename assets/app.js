/* United Phone Lab — tracking helpers, attribution, and quote-form delivery */
(function () {
  var cfg = window.UPL_CONFIG || {};
  var PHONE_DISPLAY = cfg.phoneDisplay || "(786) 575-2629";
  var PHONE_TEL = cfg.phoneTel || "+17865752629";
  var ATTR_KEY = "upl_attribution";
  var ATTR_PARAMS = [
    "gclid",
    "gbraid",
    "wbraid",
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content"
  ];
  var formConversionFired = false;

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function $all(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function digitsOnly(value) {
    return String(value || "").replace(/\D/g, "");
  }

  function normalizePhone(value) {
    var digits = digitsOnly(value);
    if (digits.length === 11 && digits.charAt(0) === "1") digits = digits.slice(1);
    if (digits.length !== 10) return null;
    if (digits.charAt(0) === "0" || digits.charAt(0) === "1") return null;
    return {
      e164: "+1" + digits,
      national: digits,
      display: "(" + digits.slice(0, 3) + ") " + digits.slice(3, 6) + "-" + digits.slice(6)
    };
  }

  function applyPhoneSwap(formatted, mobile) {
    var display = formatted || PHONE_DISPLAY;
    var tel = mobile || PHONE_TEL;
    if (tel && tel.indexOf("+") !== 0 && digitsOnly(tel).length === 10) {
      tel = "+1" + digitsOnly(tel);
    } else if (tel && tel.indexOf("+") !== 0 && digitsOnly(tel).length === 11) {
      tel = "+" + digitsOnly(tel);
    }
    $all("[data-phone-display]").forEach(function (el) {
      el.textContent = display;
    });
    $all('a[href^="tel:"]').forEach(function (el) {
      el.setAttribute("href", "tel:" + tel);
    });
    window.UPL_ACTIVE_PHONE = { display: display, tel: tel };
  }

  window.UPL_APPLY_PHONE = applyPhoneSwap;
  if (window.UPL_PHONE_SWAP) {
    applyPhoneSwap(window.UPL_PHONE_SWAP.formatted, window.UPL_PHONE_SWAP.mobile);
  }

  function captureAttribution() {
    var existing = {};
    try {
      existing = JSON.parse(window.sessionStorage.getItem(ATTR_KEY) || "{}") || {};
    } catch (_) {
      existing = {};
    }

    var params = new URLSearchParams(window.location.search || "");
    var incoming = {};
    var hasNew = false;
    ATTR_PARAMS.forEach(function (key) {
      var val = params.get(key);
      if (val && String(val).trim()) {
        incoming[key] = String(val).trim().slice(0, 180);
        hasNew = true;
      }
    });

    var record = {};
    Object.keys(existing).forEach(function (k) {
      record[k] = existing[k];
    });
    Object.keys(incoming).forEach(function (k) {
      record[k] = incoming[k];
    });

    if (!record.landing_page || hasNew) {
      record.landing_page = window.location.pathname || "/";
    }
    if (!record.captured_at || hasNew) {
      record.captured_at = new Date().toISOString();
    }

    try {
      window.sessionStorage.setItem(ATTR_KEY, JSON.stringify(record));
    } catch (_) {}

    window.UPL_ATTRIBUTION = record;
    return record;
  }

  function currentPagePath() {
    return window.location.pathname || "/";
  }

  function smsHref(body) {
    var tel = (window.UPL_ACTIVE_PHONE && window.UPL_ACTIVE_PHONE.tel) || PHONE_TEL;
    var smsNumber = tel.replace(/[^\d+]/g, "");
    return "sms:" + smsNumber + "?&body=" + encodeURIComponent(body || "");
  }

  function fireFormConversion(phoneE164) {
    if (formConversionFired) return;
    formConversionFired = true;
    if (typeof window.gtag !== "function") return;
    window.gtag("set", "user_data", { phone_number: phoneE164 });
    window.gtag("event", "conversion", {
      send_to: cfg.formConversionId || "AW-18084423908/ByqUCKX3yuccEOTRqa9D",
      user_data: { phone_number: phoneE164 }
    });
  }

  function setStatus(box, kind, html) {
    if (!box) return;
    box.className = "form-status is-visible is-" + kind;
    box.innerHTML = html;
  }

  function fallbackMessage(isEs, smsBody) {
    var callLabel = isEs ? "Llamar " : "Call ";
    var textLabel = isEs ? "Enviar SMS" : "Send a text";
    var lead = isEs
      ? "No pudimos enviar tu solicitud en este momento. Llama o envía un mensaje de texto y te ayudamos."
      : "We could not send your request right now. Please call or text and we will help you.";
    return (
      "<p>" +
      lead +
      "</p>" +
      '<div class="form-status-actions">' +
      '<a class="btn btn-primary btn-sm" href="tel:' +
      ((window.UPL_ACTIVE_PHONE && window.UPL_ACTIVE_PHONE.tel) || PHONE_TEL) +
      '">' +
      callLabel +
      ((window.UPL_ACTIVE_PHONE && window.UPL_ACTIVE_PHONE.display) || PHONE_DISPLAY) +
      "</a>" +
      '<a class="btn btn-dark btn-sm" data-fallback-sms href="' +
      smsHref(smsBody) +
      '">' +
      textLabel +
      "</a>" +
      "</div>"
    );
  }

  function successMessage(isEs, name) {
    if (isEs) {
      return (
        "<p>Gracias" +
        (name ? ", " + name : "") +
        ". Recibimos tu solicitud. Te contactaremos al número que enviaste. Si necesitas ayuda ahora, llama al <a href=\"tel:" +
        PHONE_TEL +
        '"><span data-phone-display>' +
        PHONE_DISPLAY +
        "</span></a>.</p>"
      );
    }
    return (
      "<p>Thanks" +
      (name ? ", " + name : "") +
      ". We received your request and will contact you at the number you sent. If you need help now, call <a href=\"tel:" +
      PHONE_TEL +
      '"><span data-phone-display>' +
      PHONE_DISPLAY +
      "</span></a>.</p>"
    );
  }

  function buildSmsBody(isEs, data) {
    if (isEs) {
      return (
        "Hola United Phone Lab, soy " +
        (data.name || "") +
        ". Necesito cotización: " +
        (data.device || "") +
        " " +
        (data.model || "") +
        " — " +
        (data.issue || "") +
        ". Tel: " +
        (data.phone || "")
      );
    }
    return (
      "Hi United Phone Lab, this is " +
      (data.name || "") +
      ". I need a quote: " +
      (data.device || "") +
      " " +
      (data.model || "") +
      " — " +
      (data.issue || "") +
      ". Phone: " +
      (data.phone || "")
    );
  }

  async function postLead(endpoint, payload) {
    var body = JSON.stringify(payload);
    var attempts = [
      { headers: { "Content-Type": "application/json" } },
      { headers: { "Content-Type": "text/plain;charset=utf-8" } }
    ];
    var lastError = null;
    for (var i = 0; i < attempts.length; i++) {
      try {
        var res = await fetch(endpoint, {
          method: "POST",
          headers: attempts[i].headers,
          body: body,
          mode: "cors",
          credentials: "omit"
        });
        if (!res.ok) {
          lastError = new Error("bad_status");
          continue;
        }
        var text = await res.text();
        if (!text) return true;
        try {
          var json = JSON.parse(text);
          if (json && (json.ok === false || json.success === false)) {
            lastError = new Error("rejected");
            continue;
          }
        } catch (_) {}
        return true;
      } catch (err) {
        lastError = err;
      }
    }
    throw lastError || new Error("delivery_failed");
  }

  function readForm(form) {
    var data = {};
    $all("input, select, textarea", form).forEach(function (el) {
      if (!el.name) return;
      if (el.type === "checkbox") data[el.name] = el.checked;
      else data[el.name] = (el.value || "").trim();
    });
    return data;
  }

  function initQuoteForm(form, attr) {
    var isEs = form.getAttribute("data-lang") === "es" || document.documentElement.lang === "es";
    var status = form.parentNode.querySelector("[data-form-status]") || $( "[data-form-status]", form.parentNode);
    var submitBtn = form.querySelector('[type="submit"]');
    var smsLink = form.querySelector("[data-sms-link]");

    function currentDraft() {
      var raw = readForm(form);
      return {
        name: raw.name || "",
        phone: raw.phone || "",
        device: raw.device || form.getAttribute("data-default-device") || "",
        model: raw.model || "",
        issue: raw.issue || "",
        service_option: raw.service_option || ""
      };
    }

    function refreshSms() {
      if (!smsLink) return;
      smsLink.setAttribute("href", smsHref(buildSmsBody(isEs, currentDraft())));
    }

    form.addEventListener("input", refreshSms);
    form.addEventListener("change", refreshSms);
    refreshSms();

    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      var raw = readForm(form);
      var phone = normalizePhone(raw.phone);
      var draft = currentDraft();
      var smsBody = buildSmsBody(isEs, {
        name: draft.name,
        phone: phone ? phone.display : draft.phone,
        device: draft.device,
        model: draft.model,
        issue: draft.issue
      });

      if (raw.company_website) {
        setStatus(status, "error", fallbackMessage(isEs, smsBody));
        return;
      }

      if (!draft.name) {
        setStatus(
          status,
          "error",
          "<p>" + (isEs ? "Escribe tu nombre." : "Please enter your name.") + "</p>"
        );
        return;
      }

      if (!phone) {
        setStatus(
          status,
          "error",
          "<p>" +
            (isEs
              ? "Escribe un número de teléfono válido de 10 dígitos."
              : "Please enter a valid 10-digit phone number.") +
            "</p>"
        );
        return;
      }

      if (!draft.device || !draft.model || !draft.issue) {
        setStatus(
          status,
          "error",
          "<p>" +
            (isEs
              ? "Completa el dispositivo, modelo y problema."
              : "Please complete the device, model, and issue.") +
            "</p>"
        );
        return;
      }

      var payload = {
        name: draft.name,
        phone: phone.e164,
        phone_display: phone.display,
        device: draft.device,
        model: draft.model,
        issue: draft.issue,
        service_option: draft.service_option || "",
        page: currentPagePath(),
        landing_page: attr.landing_page || currentPagePath(),
        gclid: attr.gclid || "",
        gbraid: attr.gbraid || "",
        wbraid: attr.wbraid || "",
        utm_source: attr.utm_source || "",
        utm_medium: attr.utm_medium || "",
        utm_campaign: attr.utm_campaign || "",
        utm_term: attr.utm_term || "",
        utm_content: attr.utm_content || "",
        submitted_at: new Date().toISOString(),
        language: isEs ? "es" : "en"
      };

      var endpoint = String(cfg.leadEndpoint || "").trim();
      if (!endpoint) {
        setStatus(status, "error", fallbackMessage(isEs, smsBody));
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.dataset.originalLabel = submitBtn.textContent;
        submitBtn.textContent = isEs ? "Enviando…" : "Sending…";
      }
      setStatus(status, "pending", "<p>" + (isEs ? "Enviando tu solicitud…" : "Sending your request…") + "</p>");

      try {
        await postLead(endpoint, payload);
        fireFormConversion(phone.e164);
        setStatus(status, "success", successMessage(isEs, draft.name));
        form.reset();
        var deviceField = form.querySelector('[name="device"]');
        if (deviceField && form.getAttribute("data-default-device")) {
          deviceField.value = form.getAttribute("data-default-device");
        }
        refreshSms();
      } catch (_) {
        setStatus(status, "error", fallbackMessage(isEs, smsBody));
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = submitBtn.dataset.originalLabel || submitBtn.textContent;
        }
      }
    });
  }

  function maybeLoadGa4() {
    var id = String(cfg.ga4MeasurementId || "").trim();
    if (!id || id.indexOf("G-") !== 0) return;
    if (typeof window.gtag === "function") {
      window.gtag("config", id);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    maybeLoadGa4();
    var attr = captureAttribution();
    $all("[data-quote-form]").forEach(function (form) {
      initQuoteForm(form, attr);
    });
    $all("[data-year]").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  });
})();
