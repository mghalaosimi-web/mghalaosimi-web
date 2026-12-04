"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyCredentialId({ value, en }: { value: string; en: boolean }) {
  const [copied, setCopied] = useState(false);
  async function copyValue() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }
  return (
    <button type="button" className="certificate-copy-id" onClick={copyValue}>
      {copied ? <Check size={15} /> : <Copy size={15} />}
      {copied ? (en ? "Copied" : "تم النسخ") : (en ? "Copy ID" : "نسخ المعرّف")}
    </button>
  );
}
