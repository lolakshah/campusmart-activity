"use client";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";

// Runs when the form is submitted. What it returns becomes "message"
async function subscribe(_previous: string, formData: FormData) {
  await new Promise((resolve) => setTimeout(resolve, 1000)); // pretend network
  const email = String(formData.get("email"));
  return email.endsWith(".edu.pk") ? "Subscribed!" : "Please use your .edu.pk email.";
}

function SubmitButton() {
  const { pending } = useFormStatus(); // is the form submitting?
  return <button disabled={pending}>{pending ? "Subscribing…" : "Subscribe"}</button>;
}

export function NewsletterForm() {
  const [message, formAction] = useActionState(subscribe, "");

  return (
    <form action={formAction}>
      <input name="email" type="email" aria-label="Email" placeholder="you@umt.edu.pk" required />{" "}
      <SubmitButton />
      <p>{message}</p>
    </form>
  );
}
