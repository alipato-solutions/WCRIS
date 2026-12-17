(() => {
  const root = document.querySelector(".luntian");
  if (!root) return;
  const one = (selector) => root.querySelector(selector);
  const all = (selector) => [...root.querySelectorAll(selector)];

  const slidesEl = one("#luntian-slides");
  const fleetEl = one("#luntian-fleet");
  const slides = slidesEl ? JSON.parse(slidesEl.textContent || "[]") : [];
  const fleetMap = fleetEl ? JSON.parse(fleetEl.textContent || "{}") : {};

  // Hero carousel
  const heroPhoto = one(".hero-photo");
  const imageBase = heroPhoto ? new URL(".", heroPhoto.src) : new URL("/images/", window.location.origin);
  let current = 0;

  function renderSlide(index) {
    const slide = slides[index];
    if (!slide) return;
    one(".hero").dataset.slide = String(index);
    heroPhoto.src = new URL(slide.photo, imageBase).href;
    heroPhoto.alt = slide.alt;
    const kickerText = one(".kicker-text");
    if (kickerText && slide.kicker) kickerText.textContent = slide.kicker;
    one("h1 span").textContent = slide.title;
    one("h1 em").textContent = slide.accent;
    const [first, second] = slide.description.split("\n");
    const br = document.createElement("br");
    br.className = "desktop-br";
    one(".hero-copy p").replaceChildren(first, br, " " + (second || ""));
    one(".place span").textContent = slide.place;
    one("#slide-num").textContent = String(index + 1).padStart(2, "0");
    one(".progress i").style.width = ((index + 1) / slides.length) * 100 + "%";
  }

  all("[data-step]").forEach((button) =>
    button.addEventListener("click", () => {
      if (!slides.length) return;
      current = (current + Number(button.dataset.step) + slides.length) % slides.length;
      renderSlide(current);
    }),
  );

  // Mobile navigation & section tracking
  const nav = one("#primary-nav");
  const menu = one(".menu-toggle");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      menu.focus();
    }
  });
  all('a[href^="#"]').forEach((link) =>
    link.addEventListener("click", () => setMenu(false)),
  );

  const links = [...nav.querySelectorAll("a")];
  const sections = links
    .map((link) => document.querySelector(link.hash))
    .filter(Boolean);

  function markSection() {
    if (!sections.length) return;
    const active =
      sections
        .filter((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.42)
        .pop() || sections[0];
    links.forEach((link) => {
      const selected = link.hash === "#" + active.id;
      link.classList.toggle("active", selected);
      if (selected) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  const observer = new IntersectionObserver(markSection, {
    rootMargin: "-39% 0px -59% 0px",
  });
  sections.forEach((section) => observer.observe(section));
  window.addEventListener("scroll", markSection, { passive: true });
  markSection();

  // Interactive TCO Savings Calculator
  const unitsInput = one("#calc-units");
  const kmInput = one("#calc-km");
  const kwhInput = one("#calc-kwh");
  const calcInquireBtn = one("#calc-inquire-btn");

  const formatPhp = (amount) =>
    "₱" + Math.round(amount).toLocaleString("en-PH");

  function updateCalculator() {
    if (!unitsInput || !kmInput || !kwhInput) return;
    const units = Number(unitsInput.value);
    const dailyKm = Number(kmInput.value);
    const kwhRate = Number(kwhInput.value);
    const operatingDays = 300;
    const annualKmPerUnit = dailyKm * operatingDays;
    const totalAnnualKm = annualKmPerUnit * units;

    // Diesel coaster baseline: 5.2 km/L at ₱62/L + ₱145,000/yr routine PMS
    const dieselLiters = totalAnnualKm / 5.2;
    const annualDieselCost = dieselLiters * 62;
    const annualDieselMaint = units * 145000;

    // EV shuttle: 0.52 kWh/km at depot rate + ₱78,000/yr routine PMS
    const annualEvEnergy = totalAnnualKm * 0.52 * kwhRate;
    const annualEvMaint = units * 78000;

    const annualSavings = Math.max(
      0,
      annualDieselCost + annualDieselMaint - (annualEvEnergy + annualEvMaint),
    );
    const fiveYearSavings = annualSavings * 5;
    // 2.68 kg CO2 per liter of diesel combusted
    const annualCo2Tonnes = (dieselLiters * 2.68) / 1000;

    one("#out-units").textContent = `${units} ${units === 1 ? "unit" : "units"}`;
    one("#out-km").textContent = `${dailyKm} km / day`;
    one("#out-kwh").textContent = `₱${kwhRate.toFixed(2)} / kWh`;

    one("#res-annual").textContent = formatPhp(annualSavings);
    one("#res-five-year").textContent =
      fiveYearSavings >= 1_000_000
        ? `₱${(fiveYearSavings / 1_000_000).toFixed(2)}M`
        : formatPhp(fiveYearSavings);
    one("#res-diesel").textContent = `${Math.round(dieselLiters).toLocaleString("en-PH")} L`;
    one("#res-co2").textContent = `${annualCo2Tonnes.toFixed(1)} tonnes`;

    if (calcInquireBtn) {
      calcInquireBtn.dataset.prefill = `Custom TCO enquiry: ${units} electric shuttles running ~${dailyKm} km/day at ₱${kwhRate.toFixed(2)}/kWh (est. ${formatPhp(annualSavings)}/yr savings).`;
      calcInquireBtn.dataset.fleetBucket =
        units <= 2 ? "1–2 units" : units <= 5 ? "3–5 units" : units <= 15 ? "6–15 units" : "16+ units";
    }
  }

  [unitsInput, kmInput, kwhInput].forEach((input) => {
    if (input) input.addEventListener("input", updateCalculator);
  });
  updateCalculator();

  // Vehicle Detail Dialog
  const detail = one("#detail-dialog");
  const enquiry = one("#enquiry");
  const detailSpecs = one("#detail-specs");
  const detailHighlights = one("#detail-highlights");
  const detailInquireBtn = one("#detail-inquire-btn");

  all("[data-detail]").forEach((button) =>
    button.addEventListener("click", () => {
      const model = fleetMap[button.dataset.detail];
      if (!model) return;
      one("#detail-badge").textContent = `${model.code} · ${model.badge.toUpperCase()}`;
      one("#detail-price").textContent = `${model.price} · ${model.leaseFrom}`;
      one("#detail-title").textContent = model.name;
      one("#detail-copy").textContent = model.summary;
      const photo = one(".detail-photo");
      photo.src = new URL(model.photo, imageBase).href;
      photo.alt = model.alt;

      const specs = [
        ["Capacity", model.seats],
        ["Battery", model.battery],
        ["Range", model.range],
        ["Fast Charge", model.fastCharge],
        ["Peak Motor", model.motor],
        ["Warranty", model.warranty],
      ];
      detailSpecs.replaceChildren(
        ...specs.map(([label, val]) => {
          const item = document.createElement("div");
          const sLabel = document.createElement("small");
          sLabel.textContent = label;
          const sVal = document.createElement("strong");
          sVal.textContent = val;
          item.append(sLabel, sVal);
          return item;
        }),
      );

      detailHighlights.replaceChildren(
        ...model.highlights.map((text) => {
          const li = document.createElement("li");
          li.textContent = text;
          return li;
        }),
      );

      if (detailInquireBtn) {
        detailInquireBtn.dataset.prefill = `Interested in ${model.code} — ${model.name} (${model.price}). Please send full spec sheet and quotation for our route: `;
      }
      const detailTestDriveBtn = one("#detail-testdrive-btn");
      if (detailTestDriveBtn) {
        detailTestDriveBtn.dataset.modelValue = `${model.code} — ${model.name}`;
      }
      detail.showModal();
    }),
  );

  // Lightbox viewer for client builds & charging ecosystem diagram
  const lightbox = one("#lightbox-dialog");
  const lightboxImg = one("#lightbox-img");
  const lightboxTitle = one("#lightbox-title");
  const lightboxCaption = one("#lightbox-caption");

  all("[data-lightbox]").forEach((trigger) =>
    trigger.addEventListener("click", () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = trigger.dataset.lightbox;
      lightboxImg.alt = trigger.dataset.lightboxTitle || "";
      lightboxImg.classList.toggle("is-dark", trigger.classList.contains("studio-dark"));
      if (lightboxTitle) lightboxTitle.textContent = trigger.dataset.lightboxTitle || "";
      if (lightboxCaption) lightboxCaption.textContent = trigger.dataset.lightboxCaption || "";
      lightbox.showModal();
    }),
  );

  // Close dialogs
  all(".dialog-close").forEach((button) =>
    button.addEventListener("click", () => button.closest("dialog").close()),
  );
  all("dialog").forEach((dialog) =>
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (
        event.clientX < r.left ||
        event.clientX > r.right ||
        event.clientY < r.top ||
        event.clientY > r.bottom
      ) {
        dialog.close();
      }
    }),
  );

  // Enquiry dialog & form submission
  const form = one("#enquiry-form");
  const status = one("#form-status");
  all("[data-inquire]").forEach((button) =>
    button.addEventListener("click", () => {
      setMenu(false);
      if (detail.open) detail.close();
      if (form.hidden) form.reset();
      form.hidden = false;
      status.textContent = "";

      const requestedService = button.dataset.service;
      if (requestedService) {
        const select = form.elements.namedItem("service");
        if (select) {
          const match = [...select.options].find((o) => o.value === requestedService);
          if (match) select.value = requestedService;
        }
      }
      if (button.dataset.fleetBucket) {
        const sizeSelect = form.elements.namedItem("fleet_size");
        if (sizeSelect) sizeSelect.value = button.dataset.fleetBucket;
      }
      if (button.dataset.prefill) {
        const routeField = form.elements.namedItem("route");
        if (routeField) routeField.value = button.dataset.prefill;
      }
      enquiry.showModal();
    }),
  );

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const submit = form.querySelector('[type="submit"]');
    if (submit.disabled) return;
    submit.disabled = true;
    status.textContent = "";
    try {
      const response = await fetch(form.action, { method: "POST", body: data });
      const result = await response.json();
      if (!response.ok)
        throw new Error(result.message || "Please try again in a moment.");
      status.textContent =
        "Thank you. Our fleet advisory team has received your enquiry and will respond within 1 business day.";
      form.hidden = true;
    } catch (error) {
      status.textContent =
        error.message || "Could not send your enquiry. Please try again.";
    } finally {
      submit.disabled = false;
    }
  });

  // Dedicated Test Drive & Unit Inspection Form + Live Automotive Preview
  const tdForm = one("#test-drive-form");
  const tdStatus = one("#test-drive-status");
  const tdDate = one("#td-date");
  const tdModel = one("#td-model");
  const tdPreviewImg = one("#td-preview-img");
  const tdPreviewCode = one("#td-preview-code");
  const tdPreviewName = one("#td-preview-name");
  const tdSpecSeats = one("#td-spec-seats");
  const tdSpecRange = one("#td-spec-range");
  const tdSpecBattery = one("#td-spec-battery");
  const detailTestDriveBtn = one("#detail-testdrive-btn");

  function updateTestDrivePreview() {
    if (!tdModel || !tdPreviewImg) return;
    const selectedOption = tdModel.options[tdModel.selectedIndex];
    const key = selectedOption?.dataset?.key;
    if (key === "walkthrough") {
      tdPreviewImg.src = new URL("client-cabin.jpg", imageBase).href;
      tdPreviewImg.alt = "Live cabin walkthrough and fleet yard inspection";
      if (tdPreviewCode) tdPreviewCode.textContent = "COMMISSIONING YARD · FULL WALKTHROUGH";
      if (tdPreviewName) tdPreviewName.textContent = "Multi-Model Yard Inspection";
      if (tdSpecSeats) tdSpecSeats.textContent = "12–22 seats";
      if (tdSpecRange) tdSpecRange.textContent = "135–210 km";
      if (tdSpecBattery) tdSpecBattery.textContent = "48–105 kWh LFP";
      return;
    }
    const model = key ? fleetMap[key] : null;
    if (!model) return;
    tdPreviewImg.src = new URL(model.photo, imageBase).href;
    tdPreviewImg.alt = model.alt;
    if (tdPreviewCode) tdPreviewCode.textContent = `${model.code} · ${model.badge.toUpperCase()}`;
    if (tdPreviewName) tdPreviewName.textContent = model.name;
    if (tdSpecSeats) tdSpecSeats.textContent = model.seats.split(" (")[0];
    if (tdSpecRange) tdSpecRange.textContent = model.range.replace(" (A/C on)", "");
    if (tdSpecBattery) tdSpecBattery.textContent = model.battery.split(" (")[0];
  }

  if (tdModel) {
    tdModel.addEventListener("change", updateTestDrivePreview);
    updateTestDrivePreview();
  }

  if (tdDate) {
    const today = new Date().toISOString().split("T")[0];
    tdDate.min = today;
  }

  if (detailTestDriveBtn) {
    detailTestDriveBtn.addEventListener("click", () => {
      if (detail.open) detail.close();
      if (tdModel && detailTestDriveBtn.dataset.modelValue) {
        const match = [...tdModel.options].find(
          (opt) => opt.value === detailTestDriveBtn.dataset.modelValue,
        );
        if (match) {
          tdModel.value = match.value;
          updateTestDrivePreview();
        }
      }
      const section = one("#test-drive");
      if (section) section.scrollIntoView({ behavior: "smooth" });
    });
  }

  if (tdForm && tdStatus) {
    tdForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const data = new FormData(tdForm);
      const submit = tdForm.querySelector('[type="submit"]');
      if (submit.disabled) return;
      submit.disabled = true;
      tdStatus.classList.remove("is-error");
      tdStatus.textContent = "";

      const selectedPurpose = data.get("service") || "Test drive / unit inspection";
      const selectedModel = data.get("model") || "selected unit";
      const selectedDate = data.get("preferred_date") || "your preferred date";
      const selectedVenue = data.get("visit_location") || "our showroom";

      try {
        const response = await fetch(tdForm.action, { method: "POST", body: data });
        const result = await response.json();
        if (!response.ok)
          throw new Error(result.message || "Please check your booking details and try again.");

        tdForm.hidden = true;
        const msg = document.createElement("div");
        const strong = document.createElement("strong");
        strong.textContent = "Booking Request Received — ";
        const text = document.createTextNode(
          `Your request for "${selectedPurpose}" (${selectedModel}) on ${selectedDate} at ${selectedVenue} has been logged. Our fleet engineer will confirm within 4 business hours.`,
        );
        const br = document.createElement("br");
        const resetBtn = document.createElement("button");
        resetBtn.type = "button";
        resetBtn.textContent = "Schedule another test drive or unit inspection";
        resetBtn.addEventListener("click", () => {
          tdForm.reset();
          tdForm.hidden = false;
          tdStatus.textContent = "";
        });
        msg.append(strong, text, br, resetBtn);
        tdStatus.replaceChildren(msg);
      } catch (error) {
        tdStatus.classList.add("is-error");
        tdStatus.textContent =
          error.message || "Could not submit your booking request. Please try again.";
      } finally {
        submit.disabled = false;
      }
    });
  }
})();
