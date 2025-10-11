const e = React.createElement;

function ContactCard() {
  const [form, setForm] = React.useState({ name: "", email: "", message: "" });
  const [status, setStatus] = React.useState({ type: "", msg: "" });
  const [submitting, setSubmitting] = React.useState(false);

  const onChange = (ev) =>
    setForm({ ...form, [ev.target.name]: ev.target.value });

  async function onSubmit(ev) {
    ev.preventDefault();
    setStatus({ type: "", msg: "" });

    if (!form.name || !form.email || !form.message)
      return setStatus({ type: "error", msg: "Please fill all fields." });
    if (!/.+@.+\..+/.test(form.email))
      return setStatus({ type: "error", msg: "Please use a valid email." });

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus({ type: "success", msg: "✅ Message sent successfully!" });
        setForm({ name: "", email: "", message: "" });
      } else {
        const err = await res.json();
        setStatus({
          type: "error",
          msg: err.message || "Failed to send message.",
        });
      }
    } catch {
      setStatus({ type: "error", msg: "Network error. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return e(
    "div",
    null,
    e("h2", null, "Contact Me"),
    e(
      "p",
      { className: "muted" },
      "I'd love to hear from you. Fill out the form below."
    ),
    e(
      "form",
      { onSubmit },
      e("label", { htmlFor: "name" }, "Your Name"),
      e("input", {
        name: "name",
        id: "name",
        value: form.name,
        onChange,
        placeholder: "Your full name",
      }),

      e("label", { htmlFor: "email" }, "Email Address"),
      e("input", {
        type: "email",
        name: "email",
        id: "email",
        value: form.email,
        onChange,
        placeholder: "you@example.com",
      }),

      e("label", { htmlFor: "message" }, "Message"),
      e("textarea", {
        name: "message",
        id: "message",
        value: form.message,
        onChange,
        placeholder: "Type your message here...",
      }),

      e(
        "button",
        { className: "btn", disabled: submitting },
        submitting ? "Sending..." : "Send Message"
      ),
      e(
        "a",
        { href: "mailto:anwarjimale58@gmail.com", className: "btn secondary" },
        "Email Directly"
      )
    ),
    status.msg &&
      e(
        "p",
        {
          style: {
            color: status.type === "success" ? "#34d399" : "#f87171",
            fontWeight: 600,
          },
        },
        status.msg
      )
  );
}

const root = ReactDOM.createRoot(document.getElementById("contact-root"));
root.render(e(ContactCard));
