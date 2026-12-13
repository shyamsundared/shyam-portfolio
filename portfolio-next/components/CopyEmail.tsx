"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy email");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Copied");
    } catch {
      setLabel("Copy failed, select the address");
    }
    setTimeout(() => setLabel("Copy email"), 2000);
  }

  return (
    <button className="btn p copy" type="button" onClick={copy}>
      {label}
    </button>
  );
}
