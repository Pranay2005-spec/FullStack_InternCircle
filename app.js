// Kanso pricing — billing toggle + demo trial dialog
// All prices and labels live in HTML data attributes; this file only switches them.
(() => {
  "use strict";

  // ---------------------------------------------------------------------------
  // Billing toggle
  // ---------------------------------------------------------------------------
  const billingWidget = document.querySelector("[data-billing-widget]");
  const billingSwitch = billingWidget?.querySelector("[data-billing-switch]");
  const billingButtons = Array.from(billingWidget?.querySelectorAll("[data-billing-option]") ?? []);
  const billingHint = billingWidget?.querySelector("[data-billing-hint]");
  const billingStatus = document.getElementById("billing-status");
  const plansGrid = document.getElementById("plans-grid");

  const priceNodes = Array.from(document.querySelectorAll("[data-price]"));
  const periodNodes = Array.from(document.querySelectorAll("[data-period]"));
  const noteNodes = Array.from(document.querySelectorAll("[data-billing-note]"));
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const planCards = Array.from(document.querySelectorAll(".plans > .plan"));
  const popularCard = planCards.find((card) => card.classList.contains("plan--popular"));
  const stackedLayout = window.matchMedia("(max-width: 799.98px)");

  let currentCycle = billingSwitch?.dataset.cycle || "monthly";

  const capitalise = (value) => value.charAt(0).toUpperCase() + value.slice(1);

  function swapText(node, value, animate) {
    if (value === undefined || node.textContent === value) return;
    node.textContent = value;

    if (!animate || motionQuery.matches) return;
    node.classList.remove("is-swapping");
    void node.offsetWidth; // restart the subtle price-in animation
    node.classList.add("is-swapping");
  }

  function setBilling(cycle, { animate = true, announce = true } = {}) {
    const isValid = billingButtons.some((btn) => btn.dataset.billingOption === cycle);
    if (!isValid) return;

    currentCycle = cycle;

    if (billingSwitch) billingSwitch.dataset.cycle = cycle;

    billingButtons.forEach((btn) => {
      const isActive = btn.dataset.billingOption === cycle;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    priceNodes.forEach((node) => swapText(node, node.dataset[cycle], animate));
    periodNodes.forEach((node) => swapText(node, node.dataset[cycle], animate));

    const noteKey = `note${capitalise(cycle)}`;
    noteNodes.forEach((node) => swapText(node, plansGrid?.dataset[noteKey], false));

    if (billingHint) swapText(billingHint, billingHint.dataset[cycle], false);

    if (announce && billingStatus) {
      billingStatus.textContent = billingWidget.dataset[`status${capitalise(cycle)}`] || "";
    }

    if (activeCard) updateDialogSummary();
  }

  billingButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextCycle = btn.dataset.billingOption;
      if (nextCycle === currentCycle) return;
      setBilling(nextCycle);
    });
  });

  // ---------------------------------------------------------------------------
  // Stacked layout: move Popular first in the DOM so reading and focus order
  // match the visual order. Desktop restores Starter → Pro → Team.
  // ---------------------------------------------------------------------------
  function syncPlanOrder() {
    if (!plansGrid || !popularCard || planCards.length === 0) return;

    const focused = document.activeElement;
    const isNaturalOrder =
      plansGrid.children.length === planCards.length &&
      planCards.every((card, index) => plansGrid.children[index] === card);

    if (stackedLayout.matches) {
      if (plansGrid.firstElementChild !== popularCard) plansGrid.prepend(popularCard);
    } else if (!isNaturalOrder) {
      planCards.forEach((card) => plansGrid.append(card));
    }

    if (focused instanceof HTMLElement && focused !== document.activeElement && document.contains(focused)) {
      focused.focus({ preventScroll: true });
    }
  }

  if (typeof stackedLayout.addEventListener === "function") {
    stackedLayout.addEventListener("change", syncPlanOrder);
  } else if (typeof stackedLayout.addListener === "function") {
    stackedLayout.addListener(syncPlanOrder);
  }

  // ---------------------------------------------------------------------------
  // Demo trial dialog
  // ---------------------------------------------------------------------------
  const trialDialog = document.getElementById("trial-dialog");
  const trialForm = document.getElementById("trial-form");
  const trialEmail = document.getElementById("trial-email");
  const trialError = document.getElementById("trial-error");
  const trialSuccess = document.getElementById("trial-success");
  const trialPlan = document.getElementById("trial-plan");
  const trialSummary = document.getElementById("trial-summary");
  const trialSuccessPlan = document.getElementById("trial-success-plan");
  const trialSuccessEmail = document.getElementById("trial-success-email");
  const trialOpeners = Array.from(document.querySelectorAll("[data-trial-open]"));
  const trialClosers = Array.from(document.querySelectorAll("[data-trial-close]"));

  let activeCard = null;
  let activeTrigger = null;

  function updateDialogSummary() {
    if (!trialDialog || !activeCard) return;

    const name = activeCard.dataset.plan || "";
    const amountNode = activeCard.querySelector("[data-price]");
    const periodNode = activeCard.querySelector("[data-period]");
    if (!amountNode || !periodNode) return;

    trialPlan.textContent = name;
    trialSummary.textContent = `${name} plan · $${amountNode.textContent.trim()} ${periodNode.textContent.trim()}`;
  }

  function resetDialog() {
    if (!trialForm || !trialSuccess || !trialError || !trialEmail) return;
    trialForm.reset();
    trialForm.hidden = false;
    trialSuccess.hidden = true;
    trialError.hidden = true;
    trialEmail.removeAttribute("aria-invalid");
    if (trialSuccessEmail) trialSuccessEmail.textContent = "";
  }

  function openTrial(trigger) {
    if (!trialDialog) return;

    const card = trigger.closest("[data-plan]") || document.querySelector(".plan--popular");
    if (!card) return;

    activeCard = card;
    activeTrigger = trigger;

    resetDialog();
    updateDialogSummary();
    document.documentElement.classList.add("has-dialog");

    if (typeof trialDialog.showModal === "function") {
      if (!trialDialog.open) trialDialog.showModal();
    } else {
      trialDialog.setAttribute("open", "");
    }

    window.requestAnimationFrame(() => {
      if (trialEmail && !trialForm?.hidden) trialEmail.focus({ preventScroll: true });
    });
  }

  function handleDialogClosed() {
    document.documentElement.classList.remove("has-dialog");

    if (activeTrigger && document.contains(activeTrigger)) {
      activeTrigger.focus({ preventScroll: true });
    }

    activeTrigger = null;
    activeCard = null;
  }

  function closeTrial() {
    if (!trialDialog) return;

    if (typeof trialDialog.close === "function") {
      trialDialog.close();
    } else {
      trialDialog.removeAttribute("open");
      handleDialogClosed();
    }
  }

  trialOpeners.forEach((trigger) => {
    trigger.addEventListener("click", () => openTrial(trigger));
  });

  trialClosers.forEach((closer) => {
    closer.addEventListener("click", closeTrial);
  });

  trialDialog?.addEventListener("close", handleDialogClosed);

  // Clicking the dimmed backdrop (the dialog element itself) closes the dialog.
  trialDialog?.addEventListener("click", (event) => {
    if (event.target === trialDialog) closeTrial();
  });

  trialEmail?.addEventListener("input", () => {
    trialError.hidden = true;
    trialEmail.removeAttribute("aria-invalid");
  });

  trialForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!trialEmail) return;

    const email = trialEmail.value.trim();
    trialEmail.value = email;

    if (!trialEmail.checkValidity()) {
      trialError.hidden = false;
      trialEmail.setAttribute("aria-invalid", "true");
      trialEmail.focus();
      return;
    }

    trialError.hidden = true;
    trialEmail.removeAttribute("aria-invalid");

    if (trialSuccessEmail) trialSuccessEmail.textContent = email;
    if (trialSuccessPlan) trialSuccessPlan.textContent = activeCard?.dataset.plan || "";

    trialForm.hidden = true;
    trialSuccess.hidden = false;
    trialSuccess.focus({ preventScroll: true });
  });

  // ---------------------------------------------------------------------------
  // Initialise from the markup (monthly is the default in the HTML)
  // ---------------------------------------------------------------------------
  syncPlanOrder();

  if (billingWidget) {
    setBilling(currentCycle, { animate: false, announce: false });
  }
})();
