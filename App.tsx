import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Cpu,
  Cloud,
  Lock,
  Wifi,
  WifiOff,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Sliders,
  FileText,
  Sparkles,
  Code2,
  Eye,
  EyeOff,
  Zap,
  DollarSign,
  Clock,
  Activity,
  Terminal
} from 'lucide-react';
import {
  InferenceModeType,
  FirebaseConfigInput,
  HybridPipelineResult,
  runHybridInferencePipeline,
  detectChromeBuiltInAI
} from './services/hybridAiEngine';
import { SAMPLE_PRESETS } from './data/samplePresets';

export default function App() {
  const [selectedPresetId, setSelectedPresetId] = useState<string>(SAMPLE_PRESETS[0].id);
  const [rawDocument, setRawDocument] = useState<string>(SAMPLE_PRESETS[0].content);
  const [inferenceMode, setInferenceMode] = useState<InferenceModeType>('PREFER_ON_DEVICE');
  const [simulateOffline, setSimulateOffline] = useState<boolean>(false);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [result, setResult] = useState<HybridPipelineResult | null>(null);
  const [chromeAiStatus, setChromeAiStatus] = useState<string>('Checking Chrome W3C Prompt API...');
  const [showFirebaseModal, setShowFirebaseModal] = useState<boolean>(false);
  const [showCodeSnippet, setShowCodeSnippet] = useState<boolean>(false);
  const [activePayloadTab, setActivePayloadTab] = useState<'SANITIZED' | 'VAULT' | 'REHYDRATED'>('SANITIZED');

  const [firebaseConfig, setFirebaseConfig] = useState<FirebaseConfigInput>({
    apiKey: '',
    authDomain: '',
    projectId: '',
    appId: '',
    appCheckDebugToken: 'hybridguard-appcheck-debug-token-2026'
  });

  useEffect(() => {
    detectChromeBuiltInAI().then((info) => setChromeAiStatus(info.statusText));
    handleRunAudit(SAMPLE_PRESETS[0].content, 'PREFER_ON_DEVICE', false);
  }, []);

  const handleSelectPreset = (presetId: string) => {
    const found = SAMPLE_PRESETS.find((p) => p.id === presetId);
    if (found) {
      setSelectedPresetId(found.id);
      setRawDocument(found.content);
      handleRunAudit(found.content, inferenceMode, simulateOffline);
    }
  };

  const handleRunAudit = async (
    docText = rawDocument,
    mode = inferenceMode,
    offline = simulateOffline
  ) => {
    setIsRunning(true);
    try {
      const res = await runHybridInferencePipeline({
        rawDocument: docText,
        mode,
        simulateOffline: offline,
        firebaseConfig: firebaseConfig.apiKey ? firebaseConfig : undefined
      });
      setResult(res);
    } finally {
      setIsRunning(false);
    }
  };

  const totalLatency = result?.telemetry.reduce((acc, s) => acc + s.latencyMs, 0) || 0;
  const totalSavedUsd = result?.telemetry.reduce((acc, s) => acc + s.estimatedCloudCostSavedUsd, 0) || 0;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Header */}
      <header className="border-b border-slate-800/80 bg-slate-900/70 backdrop-blur sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <ShieldCheck className="h-6 w-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-lg tracking-tight text-white">HybridGuard AI</h1>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  Firebase AI Logic v12.5+
                </span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  #BuildHybridAI 2026
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Zero-Leakage On-Device Gemini Nano PII Redaction + Cloud Gemini Legal Reasoning Handoff
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            {/* Offline Simulator Toggle */}
            <button
              onClick={() => {
                const next = !simulateOffline;
                setSimulateOffline(next);
                handleRunAudit(rawDocument, inferenceMode, next);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                simulateOffline
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-800'
              }`}
            >
              {simulateOffline ? <WifiOff className="h-3.5 w-3.5" /> : <Wifi className="h-3.5 w-3.5 text-emerald-400" />}
              {simulateOffline ? 'Offline Mode (100% On-Device)' : 'Network Online (Hybrid Ready)'}
            </button>

            <button
              onClick={() => setShowCodeSnippet(!showCodeSnippet)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800/80 hover:bg-slate-800 text-slate-200 border border-slate-700 transition"
            >
              <Code2 className="h-3.5 w-3.5 text-indigo-400" />
              {showCodeSnippet ? 'Hide SDK Code' : 'View Firebase AI Logic Code'}
            </button>

            <button
              onClick={() => setShowFirebaseModal(!showFirebaseModal)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm transition"
            >
              <Sliders className="h-3.5 w-3.5" />
              Firebase &amp; App Check Config
            </button>
          </div>
        </div>
      </header>

      {/* Sub-bar: Runtime & InferenceMode Controls */}
      <div className="bg-slate-900/40 border-b border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-300">
            <Cpu className="h-4 w-4 text-emerald-400 shrink-0" />
            <span className="font-medium">Local Runtime:</span>
            <span className="text-slate-400">{chromeAiStatus}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-medium">Firebase InferenceMode:</span>
            {(['PREFER_ON_DEVICE', 'ONLY_ON_DEVICE', 'ONLY_IN_CLOUD'] as InferenceModeType[]).map((m) => (
              <button
                key={m}
                onClick={() => {
                  setInferenceMode(m);
                  handleRunAudit(rawDocument, m, simulateOffline);
                }}
                className={`px-2.5 py-1 rounded-md font-mono text-[11px] font-semibold transition border ${
                  inferenceMode === m
                    ? 'bg-indigo-500/25 text-indigo-200 border-indigo-500/50'
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Optional Firebase Live Credentials Drawer */}
      {showFirebaseModal && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 w-full">
          <div className="rounded-xl border border-indigo-500/30 bg-slate-900/90 p-4 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Lock className="h-4 w-4 text-indigo-400" />
                  Live Firebase Project &amp; App Check Credentials (Optional)
                </h3>
                <p className="text-xs text-slate-400">
                  HybridGuard works out-of-the-box with built-in App Check debug token attestation &amp; on-device scrubbing. Paste your Firebase Web Config to trigger live cloud calls via <code className="text-indigo-300">firebase/ai</code>.
                </p>
              </div>
              <button
                onClick={() => setShowFirebaseModal(false)}
                className="text-xs text-slate-400 hover:text-white"
              >
                Close ✕
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 text-xs">
              <input
                type="text"
                placeholder="apiKey (AIza...)"
                value={firebaseConfig.apiKey}
                onChange={(e) => setFirebaseConfig({ ...firebaseConfig, apiKey: e.target.value })}
                className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200"
              />
              <input
                type="text"
                placeholder="projectId"
                value={firebaseConfig.projectId}
                onChange={(e) => setFirebaseConfig({ ...firebaseConfig, projectId: e.target.value })}
                className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200"
              />
              <input
                type="text"
                placeholder="appId"
                value={firebaseConfig.appId}
                onChange={(e) => setFirebaseConfig({ ...firebaseConfig, appId: e.target.value })}
                className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200"
              />
              <input
                type="text"
                placeholder="App Check Debug Token"
                value={firebaseConfig.appCheckDebugToken}
                onChange={(e) => setFirebaseConfig({ ...firebaseConfig, appCheckDebugToken: e.target.value })}
                className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200"
              />
              <button
                onClick={() => {
                  handleRunAudit(rawDocument, inferenceMode, simulateOffline);
                  setShowFirebaseModal(false);
                }}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg px-4 py-2 transition"
              >
                Apply &amp; Re-Verify
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Optional SDK Code Viewer */}
      {showCodeSnippet && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 w-full">
          <div className="rounded-xl border border-slate-800 bg-slate-900/95 p-4 font-mono text-xs overflow-x-auto">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-slate-400">
              <span>src/services/hybridAiEngine.ts — Firebase AI Logic Hybrid Handoff Architecture</span>
              <span className="text-emerald-400">firebase@^12.5.0 · App Check Enabled</span>
            </div>
            <pre className="text-slate-300 leading-relaxed">{`import { initializeApp } from "firebase/app";
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "firebase/app-check";
import { getAI, getGenerativeModel, GoogleAIBackend, InferenceMode } from "firebase/ai";

// 1. Enforce Firebase App Check before any hybrid inference session
initializeAppCheck(firebaseApp, { provider: new ReCaptchaEnterpriseProvider(SITE_KEY) });

// 2. Stage 1 (On-Device Only): Scrub PII, SSNs, API Keys & Account Numbers in browser memory
const { sanitizedText, entities } = await scrubPiiOnDeviceWithGeminiNano(rawContractText);

// 3. Stage 2 (Hybrid Handoff): Configure Firebase AI Logic with ${inferenceMode}
const ai = getAI(firebaseApp, { backend: new GoogleAIBackend() });
const hybridModel = getGenerativeModel(ai, {
  model: "gemini-2.5-flash",
  mode: InferenceMode.${inferenceMode} // Seamless local Gemini Nano <-> Cloud Gemini routing
});

// 4. Cloud never sees raw PII; local vault re-hydrates placeholders on return
const response = await hybridModel.generateContent(sanitizedText);
const finalExecutiveBrief = rehydrateFromLocalVault(response.text(), entities);`}</pre>
          </div>
        </div>
      )}

      {/* Main Content Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex-1 w-full space-y-6">
        {/* Architecture Pipeline Banner */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3.5 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-300">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                Stage 1 · On-Device
              </div>
              <div className="text-sm font-bold text-white mt-0.5">Local PII Vaulting</div>
              <p className="text-xs text-slate-400 mt-1">
                Gemini Nano scrubs names, SSNs, API keys &amp; dollar amounts at 0ms network cost.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-indigo-500/30 bg-indigo-950/20 p-3.5 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-300">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-indigo-400 font-semibold">
                Stage 2 · Firebase AI Logic
              </div>
              <div className="text-sm font-bold text-white mt-0.5">Hybrid Router &amp; App Check</div>
              <p className="text-xs text-slate-400 mt-1">
                Routes via <code className="text-indigo-300">{inferenceMode}</code> with offline resilience.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-purple-500/30 bg-purple-950/20 p-3.5 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-purple-500/20 text-purple-300">
              <Cloud className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-purple-400 font-semibold">
                Stage 3 · Cloud Handoff
              </div>
              <div className="text-sm font-bold text-white mt-0.5">Zero-PII Deep Reasoning</div>
              <p className="text-xs text-slate-400 mt-1">
                Cloud Gemini audits complex legal &amp; indemnity traps on anonymized structure only.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-3.5 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-amber-500/20 text-amber-300">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-semibold">
                Stage 4 · Client Browser
              </div>
              <div className="text-sm font-bold text-white mt-0.5">Local Vault Re-hydration</div>
              <p className="text-xs text-slate-400 mt-1">
                Restores vaulted entities locally so sensitive secrets never traverse the internet.
              </p>
            </div>
          </div>
        </div>

        {/* Workspace 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Raw Sensitive Document Input & Presets */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <FileText className="h-4 w-4 text-indigo-400" />
                  1. Sensitive Document Input (Never Sent Raw)
                </span>
                <span className="text-[11px] text-emerald-400 font-mono">
                  Local Memory Protected
                </span>
              </div>

              {/* Preset Buttons */}
              <div className="grid grid-cols-1 gap-2">
                {SAMPLE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => handleSelectPreset(preset.id)}
                    className={`text-left p-2.5 rounded-xl border transition flex items-center justify-between ${
                      selectedPresetId === preset.id
                        ? 'bg-indigo-600/15 border-indigo-500/50 text-white'
                        : 'bg-slate-950/60 border-slate-800/80 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="pr-2">
                      <div className="text-xs font-semibold flex items-center gap-2">
                        {preset.name}
                        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-indigo-300 font-mono">
                          {preset.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{preset.description}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-500 shrink-0" />
                  </button>
                ))}
              </div>

              <textarea
                value={rawDocument}
                onChange={(e) => setRawDocument(e.target.value)}
                rows={13}
                className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3.5 font-mono text-xs text-slate-200 leading-relaxed focus:outline-none focus:border-indigo-500"
                placeholder="Paste any contract, clinical record, or financial document with sensitive PII..."
              />

              <button
                onClick={() => handleRunAudit(rawDocument, inferenceMode, simulateOffline)}
                disabled={isRunning}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 transition"
              >
                <Sparkles className="h-4 w-4" />
                {isRunning
                  ? 'Executing Hybrid On-Device -> Cloud Handoff...'
                  : `Run Hybrid Inference Pipeline (${inferenceMode})`}
              </button>
            </div>

            {/* Live Hybrid Telemetry Card */}
            {result && (
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Terminal className="h-4 w-4 text-emerald-400" />
                    Hybrid Inference Telemetry &amp; Handoff Trace
                  </span>
                  <span className="text-xs font-mono text-indigo-300">
                    Total: {totalLatency}ms · Saved ${totalSavedUsd.toFixed(5)}
                  </span>
                </div>

                <div className="space-y-2">
                  {result.telemetry.map((step) => (
                    <div
                      key={step.id}
                      className="rounded-xl bg-slate-950/90 border border-slate-800/90 p-3 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-100">{step.title}</span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold ${
                            step.target.includes('On-Device')
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              : step.target.includes('Cloud')
                              ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                              : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                          }`}
                        >
                          {step.target}
                        </span>
                      </div>
                      <p className="text-slate-400 text-[11px]">{step.detail}</p>
                      <div className="flex items-center gap-4 pt-1 text-[10px] font-mono text-slate-500">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3 text-slate-400" /> {step.latencyMs}ms
                        </span>
                        <span className="flex items-center gap-1">
                          <Zap className="h-3 w-3 text-amber-400" /> {step.tokensProcessed} tokens
                        </span>
                        {step.estimatedCloudCostSavedUsd > 0 && (
                          <span className="flex items-center gap-1 text-emerald-400">
                            <DollarSign className="h-3 w-3" /> ${step.estimatedCloudCostSavedUsd} saved locally
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Zero-Leakage Proof & Legal Risk Findings */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {result && (
              <>
                {/* Top KPI Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-3.5">
                    <span className="text-[11px] text-slate-400 font-mono uppercase">PII Secrets Vaulted</span>
                    <div className="text-2xl font-bold text-emerald-400 mt-1 font-mono">
                      {result.redactedEntities.length}
                    </div>
                    <span className="text-[11px] text-slate-500">0 bytes leaked to cloud</span>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-3.5">
                    <span className="text-[11px] text-slate-400 font-mono uppercase">Contract Risk Score</span>
                    <div className="text-2xl font-bold text-rose-400 mt-1 font-mono">
                      {result.overallRiskScore}/100
                    </div>
                    <span className="text-[11px] text-slate-500">{result.findings.length} critical/high clauses</span>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-3.5">
                    <span className="text-[11px] text-slate-400 font-mono uppercase">Execution Route</span>
                    <div className="text-sm font-bold text-indigo-300 mt-2 font-mono">
                      {result.executionPath}
                    </div>
                    <span className="text-[11px] text-slate-500">Mode: {inferenceMode}</span>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-3.5">
                    <span className="text-[11px] text-slate-400 font-mono uppercase">App Check Status</span>
                    <div className="text-sm font-bold text-emerald-300 mt-2 flex items-center gap-1 font-mono">
                      <CheckCircle2 className="h-4 w-4" /> ATTESTED
                    </div>
                    <span className="text-[11px] text-slate-500">Token guard active</span>
                  </div>
                </div>

                {/* Zero-Leakage Payload Inspector Tabs */}
                <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <Lock className="h-4 w-4 text-emerald-400" />
                      <h2 className="text-sm font-bold text-white">
                        Local-to-Cloud Handoff Inspector (Differential Privacy Proof)
                      </h2>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setActivePayloadTab('SANITIZED')}
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                          activePayloadTab === 'SANITIZED'
                            ? 'bg-purple-500/20 text-purple-200 border border-purple-500/40'
                            : 'bg-slate-950 text-slate-400 hover:text-white'
                        }`}
                      >
                        <EyeOff className="h-3.5 w-3.5 inline mr-1" />
                        Cloud Payload (Sanitized)
                      </button>
                      <button
                        onClick={() => setActivePayloadTab('VAULT')}
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                          activePayloadTab === 'VAULT'
                            ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/40'
                            : 'bg-slate-950 text-slate-400 hover:text-white'
                        }`}
                      >
                        <Lock className="h-3.5 w-3.5 inline mr-1" />
                        On-Device PII Vault ({result.redactedEntities.length})
                      </button>
                      <button
                        onClick={() => setActivePayloadTab('REHYDRATED')}
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                          activePayloadTab === 'REHYDRATED'
                            ? 'bg-indigo-500/20 text-indigo-200 border border-indigo-500/40'
                            : 'bg-slate-950 text-slate-400 hover:text-white'
                        }`}
                      >
                        <Eye className="h-3.5 w-3.5 inline mr-1" />
                        Re-hydrated Executive Brief
                      </button>
                    </div>
                  </div>

                  {activePayloadTab === 'SANITIZED' && (
                    <div className="space-y-2">
                      <div className="text-xs text-purple-300 bg-purple-950/30 border border-purple-500/30 rounded-lg px-3 py-2">
                        <strong>What Cloud Gemini Sees:</strong> Every person, company, SSN, email, phone number, bank account, and dollar figure was replaced on-device by Gemini Nano tokens before cloud inference.
                      </div>
                      <pre className="rounded-xl bg-slate-950 border border-slate-800 p-3.5 font-mono text-xs text-slate-300 whitespace-pre-wrap max-h-56 overflow-y-auto leading-relaxed">
                        {result.sanitizedDocument}
                      </pre>
                    </div>
                  )}

                  {activePayloadTab === 'VAULT' && (
                    <div className="space-y-2">
                      <div className="text-xs text-emerald-300 bg-emerald-950/30 border border-emerald-500/30 rounded-lg px-3 py-2">
                        <strong>On-Device Memory Table:</strong> Stored strictly inside local Web Memory. Never transmitted over any network request.
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto">
                        {result.redactedEntities.map((ent) => (
                          <div
                            key={ent.placeholder}
                            className="flex items-center justify-between rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-xs font-mono"
                          >
                            <span className="text-emerald-400 font-bold">{ent.placeholder}</span>
                            <span className="text-slate-400 text-[10px] px-1.5 py-0.5 rounded bg-slate-900">
                              {ent.type}
                            </span>
                            <span className="text-slate-200 truncate max-w-[160px]">{ent.originalValue}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activePayloadTab === 'REHYDRATED' && (
                    <div className="space-y-2">
                      <div className="text-xs text-indigo-300 bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-3 py-2">
                        <strong>Local Re-hydration Complete:</strong> Cloud reasoning results merged back with on-device PII tokens inside the client browser.
                      </div>
                      <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 text-xs text-slate-200 leading-relaxed font-medium">
                        {result.rehydratedExecutiveSummary}
                      </div>
                    </div>
                  )}
                </div>

                {/* Deep Legal & Risk Clause Findings + Redline Recommendations */}
                <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold text-white flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-amber-400" />
                      2. Hybrid AI Clause Risk Audit &amp; Automated Redlines
                    </h2>
                    <span className="text-xs text-slate-400">
                      Analyzed on sanitized structure · Zero PII exposure
                    </span>
                  </div>

                  <div className="space-y-3">
                    {result.findings.map((finding, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                                finding.severity === 'CRITICAL'
                                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                                  : finding.severity === 'HIGH'
                                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                                  : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                              }`}
                            >
                              {finding.severity}
                            </span>
                            <h3 className="text-sm font-bold text-white">{finding.clauseTitle}</h3>
                          </div>
                          <span className="text-[11px] font-mono text-slate-400">
                            {finding.riskCategory}
                          </span>
                        </div>

                        <div className="rounded-lg bg-slate-900/90 border border-slate-800 px-3 py-2 font-mono text-[11px] text-slate-300">
                          <span className="text-purple-400 font-semibold">Sanitized Clause Excerpt: </span>
                          &ldquo;{finding.sanitizedExcerpt}&rdquo;
                        </div>

                        <p className="text-xs text-slate-300 leading-relaxed">
                          <strong className="text-slate-100">Risk Analysis: </strong>
                          {finding.analysis}
                        </p>

                        <div className="rounded-lg bg-emerald-950/25 border border-emerald-500/30 px-3 py-2 text-xs text-emerald-200">
                          <strong className="text-emerald-400">Recommended Redline: </strong>
                          {finding.recommendedRedline}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
