# HybridGuard AI — Zero-Leakage Hybrid Inference Contract & Document Vault

Built for **Google #BuildHybridAI 2026** (`firebase@^12.5.0` · **Firebase AI Logic** + **Gemini Nano On-Device** + **Gemini 2.5 Flash Cloud Handoff** + **Firebase App Check**).

---

## 🎯 The Problem We Solve
Enterprise teams, legal counsel, and healthcare researchers want to use large cloud LLMs to audit complex agreements and clinical documents—but they cannot upload raw documents containing **SSNs, Tax IDs, API keys, wire account numbers, patient identifiers, or confidential deal amounts** to the cloud due to strict data-privacy and compliance rules.

Meanwhile, purely on-device models (like **Gemini Nano** in Chrome) offer 100% local privacy and zero token cost, but have smaller context windows than frontier cloud models when reasoning across multi-clause statutory indemnity traps.

## 💡 Our Hybrid Inference Solution (`firebase/ai`)
**HybridGuard AI** combines the best of both worlds using **Firebase AI Logic** (`getAI`, `getGenerativeModel`, `GoogleAIBackend`, and `InferenceMode.PREFER_ON_DEVICE`):

1. **Stage 1 — Firebase App Check Attestation (`firebase/app-check`)**:
   Verifies client authenticity (`initializeAppCheck` with custom/debug token and ReCaptcha Enterprise support) before any inference session begins.
2. **Stage 2 — On-Device Zero-Leakage PII Vaulting (Gemini Nano / Local Execution)**:
   Runs 100% locally in the browser at 0ms network cost. Scrubs all names, organizations, emails, SSNs/EINs, bank accounts, cryptographic keys, and financial figures into structured placeholders (`[PARTY_1]`, `[TAX_ID_1]`, `[AMOUNT_1]`, `[SECRET_KEY_1]`) stored strictly in an on-device memory table.
3. **Stage 3 — Dynamic Local-to-Cloud Handoff (`firebase/ai` Hybrid Router)**:
   - Supports dynamic switching between `InferenceMode.PREFER_ON_DEVICE`, `InferenceMode.ONLY_ON_DEVICE`, and `InferenceMode.ONLY_IN_CLOUD`.
   - When online in hybrid mode, hands off **only the sanitized, zero-PII document structure** to Cloud Gemini (`gemini-2.5-flash`) via Firebase AI Logic for deep multi-clause risk analysis and redline generation.
   - When offline (or in `ONLY_ON_DEVICE` mode), seamlessly falls back to 100% on-device clause auditing with zero network dependency.
4. **Stage 4 — Client-Side Vault Re-hydration**:
   Merges the cloud reasoning results back with the vaulted PII tokens locally inside the user's browser so the user receives a complete, context-rich executive brief without ever leaking a single sensitive byte over the internet.

---

## 🚀 Quick Start

```bash
npm install
npm test
npm run dev
```

Build production bundle:
```bash
npm run build
```
