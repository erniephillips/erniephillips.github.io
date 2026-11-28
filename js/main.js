"use strict";

document.documentElement.classList.add("js");

const menuToggle = document.querySelector(".menu-toggle");
const siteLinks = document.querySelector(".site-links");

if (menuToggle && siteLinks) {
    menuToggle.hidden = false;

    function setMenuOpen(open) {
        menuToggle.setAttribute("aria-expanded", String(open));
        siteLinks.classList.toggle("is-open", open);
    }

    function menuIsOpen() {
        return menuToggle.getAttribute("aria-expanded") === "true";
    }

    menuToggle.addEventListener("click", () => setMenuOpen(!menuIsOpen()));
    siteLinks.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
            setMenuOpen(false);
        }
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuIsOpen()) {
            setMenuOpen(false);
            menuToggle.focus();
        }
    });
    document.addEventListener("click", (event) => {
        if (menuIsOpen() && !event.target.closest(".site-nav")) {
            setMenuOpen(false);
        }
    });
    window.matchMedia("(min-width: 951px)").addEventListener("change", () => setMenuOpen(false));
}

const quoteForm = document.querySelector("#quote-form");

if (quoteForm) {
    const email = quoteForm.elements.namedItem("email");
    const project = quoteForm.elements.namedItem("project");
    const phone = quoteForm.elements.namedItem("phone");
    const callback = phone.closest("details");
    const submit = quoteForm.querySelector('button[type="submit"]');
    const draft = document.querySelector("#email-draft");
    const draftLink = document.querySelector("#draft-link");
    const copyDraft = document.querySelector("#copy-draft");
    const draftText = document.querySelector("#draft-text");
    const draftTextLabel = document.querySelector("#draft-text-label");
    const status = document.querySelector("#quote-status");
    const isWeb = new URLSearchParams(window.location.search).get("project") === "web";
    const subject = isWeb ? "EPATA website or automation inquiry" : "EPATA 3D printing or CAD quote";

    if (isWeb) {
        document.querySelector("#quote-kind").textContent = "Website or automation";
    }

    function clearDraft() {
        if (draft.hidden) {
            return;
        }

        draft.hidden = true;
        submit.hidden = false;
        draftLink.removeAttribute("href");
        draftText.value = "";
        draftText.hidden = true;
        draftTextLabel.hidden = true;
        status.textContent = "";
    }

    quoteForm.addEventListener("input", () => {
        project.setCustomValidity("");
        clearDraft();
    });
    callback.addEventListener("toggle", clearDraft);

    quoteForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const description = project.value.trim();
        if (!description) {
            project.setCustomValidity("Enter a short description of your project.");
            project.reportValidity();
            return;
        }

        const address = "ernie.phillips@epatallc.com";
        const replyTo = email.value.trim();
        const callbackNumber = callback.open ? phone.value.trim() : "";
        const lines = [description, "", "Reply to: " + replyTo];
        if (callbackNumber) {
            lines.push("Callback number: " + callbackNumber);
        }

        const body = lines.join("\r\n");
        draftLink.href = "mailto:" + address + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        draftText.value = "To: " + address + "\r\nSubject: " + subject + "\r\n\r\n" + body;
        submit.hidden = true;
        draft.hidden = false;
        status.textContent = "Draft ready. Open your email app to send it.";
        draftLink.focus();
    });

    copyDraft.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(draftText.value);
            status.textContent = "Inquiry copied.";
        } catch {
            draftText.hidden = false;
            draftTextLabel.hidden = false;
            draftText.focus();
            draftText.select();
            status.textContent = "Inquiry selected for copying.";
        }
    });

    quoteForm.hidden = false;
}
