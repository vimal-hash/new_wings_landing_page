/**
 * The enquiry ticket. It sends JSON to the main site's /api/enquiry, the same endpoint the 3D site's enquiry
 * popup uses. On the main domain that is the same origin (this page is shown there through a rewrite), so the
 * main site needs no change.
 *
 * The rules match validateEnquiry in the main site's components/corridor/enquiry.ts. Keep the two in step.
 * The server checks again; this copy only lets the visitor see a mistake before anything is sent.
 *
 * Without JavaScript the send button is hidden and the page points to WhatsApp, phone and email
 * (the <noscript> parts in services.astro), because the endpoint only reads JSON.
 */
type Key = "name" | "email" | "phone" | "product" | "message";

const LIMITS: Record<Key, number> = { name: 80, email: 120, phone: 24, product: 120, message: 2000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const KEYS = Object.keys(LIMITS) as Key[];

export function checkEnquiry(values: Record<Key, string>) {
  const errors: Partial<Record<Key, string>> = {};
  if (!values.name) errors.name = "Please enter your name.";
  if (!EMAIL.test(values.email)) errors.email = "Please enter a valid email address.";
  const digits = values.phone.replace(/\D/g, "");
  if (!/^[+\d\s()-]*$/.test(values.phone) || digits.length < 7 || digits.length > 15)
    errors.phone = "Please enter a valid mobile number.";
  if (!values.product) errors.product = "Please choose what you need.";
  for (const key of KEYS) if (values[key].length > LIMITS[key]) errors[key] = "This is too long.";
  return errors;
}

function setUp(form: HTMLFormElement) {
  const field = (key: Key) => form.elements.namedItem(key) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
  const trap = form.elements.namedItem("website") as HTMLInputElement;
  const body = form.querySelector<HTMLElement>(".ticket-body")!;
  const sent = form.querySelector<HTMLElement>(".ticket-sent")!;
  const sentTitle = sent.querySelector<HTMLElement>("h3")!;
  const sentName = sent.querySelector<HTMLElement>("[data-sent-name]")!;
  const label = form.querySelector<HTMLElement>("[data-ticket-label]")!;
  const send = form.querySelector<HTMLButtonElement>("button[type=submit]")!;
  const again = form.querySelector<HTMLButtonElement>("[data-again]")!;
  const note = form.querySelector<HTMLElement>(".stub-note")!;
  const status = form.querySelector<HTMLElement>(".form-status")!;
  const sendText = send.textContent;
  let tried = false;
  let busy = false;

  // Our messages replace the browser's own bubbles. The required attributes stay for screen readers.
  form.noValidate = true;

  const read = () =>
    Object.fromEntries(KEYS.map((key) => [key, field(key).value.trim()])) as Record<Key, string>;

  const showError = (key: Key, message: string | undefined) => {
    const control = field(key);
    const id = `${control.id}-error`;
    let line = document.getElementById(id);
    if (!message) {
      line?.remove();
      control.removeAttribute("aria-invalid");
      control.removeAttribute("aria-describedby");
      return;
    }
    if (!line) {
      line = document.createElement("p");
      line.className = "field-error";
      line.id = id;
      control.after(line);
    }
    line.textContent = message;
    control.setAttribute("aria-invalid", "true");
    control.setAttribute("aria-describedby", id);
  };

  const showErrors = (errors: Partial<Record<Key, string>>) => {
    for (const key of KEYS) showError(key, errors[key]);
    // The first wrong field in the order they appear on the ticket.
    const first = [...form.elements].find((el) => KEYS.includes((el as HTMLInputElement).name as Key) && errors[(el as HTMLInputElement).name as Key]);
    (first as HTMLElement | undefined)?.focus();
  };

  const say = (parts: (string | Node)[], kind: "" | "error" = "") => {
    status.replaceChildren(...parts);
    status.dataset.kind = kind;
  };

  const link = (href: string, text: string) => {
    const a = document.createElement("a");
    a.href = href;
    a.textContent = text;
    if (href.startsWith("http")) a.rel = "noopener";
    return a;
  };

  const failed = () =>
    say(
      [
        "This didn’t send. Please try again, or ",
        link(form.dataset.whatsapp!, "send us a WhatsApp message"),
        " or an email to ",
        link(`mailto:${form.dataset.email}`, form.dataset.email!),
        ".",
      ],
      "error",
    );

  const showSent = (name: string) => {
    sentName.textContent = name.split(/\s+/)[0];
    body.hidden = true;
    sent.hidden = false;
    send.hidden = true;
    note.hidden = true;
    again.hidden = false;
    label.textContent = label.dataset.sent!;
    say([]);
    sentTitle.focus();
  };

  // Once a send was tried, a field's message clears (or updates) as soon as it is put right.
  form.addEventListener("input", (event) => {
    const key = (event.target as HTMLInputElement).name as Key;
    if (!tried || !KEYS.includes(key)) return;
    const errors = checkEnquiry(read());
    if (document.getElementById(`${field(key).id}-error`)) showError(key, errors[key]);
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (busy) return;
    tried = true;
    const values = read();
    const errors = checkEnquiry(values);
    if (Object.keys(errors).length) {
      say([]);
      showErrors(errors);
      return;
    }

    busy = true;
    send.disabled = true;
    send.textContent = "Sending…";
    say(["Sending your enquiry…"]);
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: trap.value }),
        signal: "timeout" in AbortSignal ? AbortSignal.timeout(20000) : undefined,
      });
      const data = (await response.json().catch(() => null)) as { ok?: boolean; errors?: Partial<Record<Key, string>> } | null;
      if (response.ok && data?.ok) showSent(values.name);
      else if (response.status === 400 && data?.errors) {
        say([]);
        showErrors(data.errors);
      } else failed();
    } catch {
      failed();
    } finally {
      busy = false;
      send.disabled = false;
      send.textContent = sendText;
    }
  });

  again.addEventListener("click", () => {
    form.reset();
    tried = false;
    for (const key of KEYS) showError(key, undefined);
    sent.hidden = true;
    body.hidden = false;
    again.hidden = true;
    send.hidden = false;
    note.hidden = false;
    label.textContent = label.dataset.label!;
    field("name").focus();
  });
}

for (const form of document.querySelectorAll<HTMLFormElement>("form[data-enquiry]")) setUp(form);
