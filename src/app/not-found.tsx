"use client";

import { useState, useEffect, useRef, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedButton } from "@/components/ui/animated-button";
import {
  ArrowLeft,
  Terminal,
  RefreshCw,
  Search,
  AlertTriangle,
  Cpu,
  Layers,
  Sparkles,
  HelpCircle,
  CornerDownLeft
} from "lucide-react";

// ==========================================
// Packet Interface for Interactive Nodes
// ==========================================
interface DataPacket {
  id: string;
  name: string;
  size: string;
  color: string;
  status: string;
  x: number;
  y: number;
}

const initialPackets: DataPacket[] = [
  { id: "pkt-1", name: "route_buffer.bin", size: "4.2 KB", color: "bg-accent", status: "Corrupt", x: 40, y: 30 },
  { id: "pkt-2", name: "auth_token.jwt", size: "1.8 KB", color: "bg-gold", status: "Expired", x: 180, y: 70 },
  { id: "pkt-3", name: "user_session.db", size: "124 KB", color: "bg-red-500", status: "Orphaned", x: 90, y: 120 },
  { id: "pkt-4", name: "caffeine_level.sys", size: "0.1 KB", color: "bg-emerald-500", status: "Critical Low", x: 220, y: 140 },
];

export default function NotFound() {
  const router = useRouter();
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Interactive Packet states
  const [packets, setPackets] = useState<DataPacket[]>(initialPackets);
  const [selectedPacket, setSelectedPacket] = useState<DataPacket | null>(null);

  // Terminal states
  const [commandHistory, setCommandHistory] = useState<{ text: string; type: "input" | "system" | "error" | "success" | "info" }[]>([
    { text: "Tech Field Solution OS [Version 16.1.1]", type: "info" },
    { text: "(c) 2026 TFS Corporation. All paths reserved.", type: "info" },
    { text: " ", type: "system" },
    { text: "System warning: Routing request returned 404.", type: "error" },
    { text: "Type 'help' to view available operations or 'scan' to run diagnostics.", type: "system" },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [redirectCountdown, setRedirectCountdown] = useState<number | null>(null);

  // Auto-scroll terminal to bottom
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [commandHistory, isScanning, scanStep]);

  // Handle countdown redirects
  useEffect(() => {
    if (redirectCountdown === null) return;
    if (redirectCountdown === 0) {
      router.push("/");
      return;
    }
    const timer = setTimeout(() => {
      setRedirectCountdown(prev => (prev !== null ? prev - 1 : null));
    }, 1000);
    return () => clearTimeout(timer);
  }, [redirectCountdown, router]);

  // Terminal commands handling
  const runDiagnostics = async () => {
    if (isScanning) return;
    setIsScanning(true);
    setScanStep(1);

    const steps = [
      { text: "> Initiating system core diagnostics...", type: "info" as const, delay: 600 },
      { text: "> Checking socket connection... OK [Ping: 14ms]", type: "success" as const, delay: 1200 },
      { text: "> Inspecting network configuration...", type: "info" as const, delay: 1800 },
      { text: "> Checking route mapping table... EXCEPTION FOUND", type: "error" as const, delay: 2400 },
      { text: "  [ERROR] Path resolved to null interface.", type: "error" as const, delay: 2800 },
      { text: "> Scanning floating database fragments...", type: "info" as const, delay: 3500 },
      { text: `  [WARN] Found ${packets.length} unmapped/corrupted data packets.`, type: "error" as const, delay: 3900 },
      { text: "> Recovering failover routing points...", type: "info" as const, delay: 4600 },
      { text: "> Core recovery completed. Safe pathways discovered.", type: "success" as const, delay: 5200 },
      { text: "=== RECOVERY OPTIONS AVAILABLE ===", type: "info" as const, delay: 5300 },
      { text: "• Type 'home'    --> Escape to safety dashboard", type: "system" as const, delay: 5400 },
      { text: "• Type 'services'--> View enterprise software solutions", type: "system" as const, delay: 5500 },
      { text: "• Type 'projects'--> Browse our digital portfolio", type: "system" as const, delay: 5600 },
      { text: "• Type 'contact' --> Dispatch SOS to engineers", type: "system" as const, delay: 5700 },
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, steps[i].delay - (i === 0 ? 0 : steps[i - 1].delay)));
      setCommandHistory(prev => [...prev, { text: steps[i].text, type: steps[i].type }]);
      setScanStep(i + 1);
    }

    setIsScanning(false);
  };

  const handleCommand = (e: FormEvent) => {
    e.preventDefault();
    const cmd = inputValue.trim().toLowerCase();
    if (!cmd) return;

    const newHistory = [...commandHistory, { text: `tfs-admin@node-rescue ~ % ${inputValue}`, type: "input" as const }];
    setCommandHistory(newHistory);
    setInputValue("");

    if (isScanning) {
      setCommandHistory(prev => [...prev, { text: "Terminal busy: Diagnostic sweep in progress.", type: "error" as const }]);
      return;
    }

    setTimeout(() => {
      switch (cmd) {
        case "help":
          setCommandHistory(prev => [
            ...prev,
            { text: "Available commands:", type: "info" },
            { text: "  scan       - Run diagnostics to trace path errors", type: "system" },
            { text: "  home       - Portal back to homepage", type: "system" },
            { text: "  services   - Navigate to Services page", type: "system" },
            { text: "  projects   - Navigate to Projects page", type: "system" },
            { text: "  contact    - Navigate to Contact support page", type: "system" },
            { text: "  clear      - Clear diagnostic logs", type: "system" },
            { text: "  self-destruct - [CAUTION] Simulate system purge", type: "error" },
          ]);
          break;
        case "scan":
          runDiagnostics();
          break;
        case "home":
          setCommandHistory(prev => [...prev, { text: "Initiating recall sequence. Redirecting in 3 seconds...", type: "success" }]);
          setRedirectCountdown(3);
          break;
        case "services":
          setCommandHistory(prev => [...prev, { text: "Redirecting to Services list...", type: "success" }]);
          setTimeout(() => router.push("/services"), 800);
          break;
        case "projects":
          setCommandHistory(prev => [...prev, { text: "Redirecting to Case Studies...", type: "success" }]);
          setTimeout(() => router.push("/projects"), 800);
          break;
        case "contact":
          setCommandHistory(prev => [...prev, { text: "Opening support portal connection...", type: "success" }]);
          setTimeout(() => router.push("/contact"), 800);
          break;
        case "clear":
          setCommandHistory([]);
          break;
        case "self-destruct":
          setCommandHistory(prev => [
            ...prev,
            { text: "!!! WARNING WARNING WARNING !!!", type: "error" },
            { text: "Purge protocol authorized. Rebuilding firewall nodes...", type: "error" },
            { text: "Wait, coffee maker is overheating. Cancelling.", type: "info" },
          ]);
          break;
        default:
          setCommandHistory(prev => [
            ...prev,
            { text: `Command not found: '${cmd}'. Type 'help' for available actions.`, type: "error" }
          ]);
      }
    }, 150);
  };

  const inspectPacket = (packet: DataPacket) => {
    setSelectedPacket(packet);
    setCommandHistory(prev => [
      ...prev,
      { text: `> Querying lost packet: ${packet.name}`, type: "info" },
      { text: `  [File ID]   ${packet.id}`, type: "system" },
      { text: `  [Size]      ${packet.size}`, type: "system" },
      { text: `  [Status]    ${packet.status} / Core Unstable`, type: "error" },
      { text: `  [Location]  Node_${Math.floor(packet.x)}, Coordinates (${Math.floor(packet.x)}, ${Math.floor(packet.y)})`, type: "system" }
    ]);
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] w-full overflow-hidden bg-background pt-28 pb-20 md:pt-36 flex items-center">
      {/* Background Grids */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.5) 1px, transparent 0)`,
          backgroundSize: "24px 24px",
        }}
      />

      {/* Floating Neon Orbs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-accent/5 blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-gold/5 blur-3xl pointer-events-none animate-pulse-slow" />

      {/* Main Container */}
      <div className="w-full max-w-1320 mx-auto px-6 md:px-12 xl:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-center">

          {/* Left Side: Info & Interactive Game */}
          <div className="lg:col-span-5 flex flex-col space-y-8">
            <div className="space-y-4">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                <AlertTriangle className="w-4 h-4 text-accent animate-bounce" />
                <span className="text-xs font-mono text-accent tracking-widest uppercase">
                  ERROR_CODE: 404_ROUTE_LOST
                </span>
              </div>

              {/* Heading */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-black text-foreground leading-[1.1] tracking-tight">
                Lost in the <br />
                <span className="text-accent">Digital Void</span>.
              </h1>

              <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-md">
                The requested node or page has collapsed into a black hole or never existed on this network cluster.
              </p>
            </div>

            {/* Drag Containment Field Panel */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 md:p-6 space-y-4 relative overflow-hidden group shadow-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-gold" />
                  <h3 className="text-sm font-heading font-bold text-foreground">
                    Lost Packets Field
                  </h3>
                </div>
                <span className="text-2xs font-mono text-muted-foreground">
                  CONTAINMENT_ACTIVE
                </span>
              </div>

              {/* Sandbox Field Area */}
              <div className="relative h-44 bg-black/40 border border-white/5 rounded-xl overflow-hidden cursor-grab active:cursor-grabbing">
                {/* Visual Radar Lines */}
                <div className="absolute inset-0 opacity-[0.05] pointer-events-none"
                  style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: "20px 20px"
                  }}
                />

                {/* Floating coordinate helper */}
                <div className="absolute bottom-2 left-3 text-[10px] font-mono text-muted-foreground/60 select-none">
                  {selectedPacket ? `selected: ${selectedPacket.name} (${selectedPacket.status})` : "Click packet to inspect"}
                </div>

                {/* Packet Items */}
                {packets.map((pkt) => (
                  <motion.div
                    key={pkt.id}
                    drag
                    dragElastic={0.4}
                    dragConstraints={{ left: 5, right: 290, top: 5, bottom: 120 }}
                    style={{ left: pkt.x, top: pkt.y }}
                    onDragStart={() => setSelectedPacket(pkt)}
                    onDragEnd={(event, info) => {
                      // Update its position state so we can display it
                      setPackets(prev => prev.map(p => p.id === pkt.id ? { ...p, x: p.x + info.offset.x, y: p.y + info.offset.y } : p));
                    }}
                    onClick={() => inspectPacket(pkt)}
                    className={`absolute flex items-center justify-center p-2 rounded-full cursor-pointer transition-all duration-300 ${selectedPacket?.id === pkt.id
                        ? "ring-2 ring-white scale-110 shadow-lg shadow-white/10"
                        : "hover:scale-105"
                      }`}
                  >
                    <span className={`w-3 h-3 rounded-full ${pkt.color}`} />
                    <span className="ml-1.5 text-[10px] font-mono text-foreground font-medium select-none bg-black/50 px-1.5 py-0.5 rounded border border-white/10 backdrop-blur-xs">
                      {pkt.name.split('.')[0]}
                    </span>
                  </motion.div>
                ))}
              </div>

              <p className="text-2xs text-muted-foreground leading-relaxed">
                * Drag data packets inside the field to trace connection vectors, or click any packet to load its logs in the console terminal.
              </p>
            </div>

            {/* Direct recovery CTA */}
            <div>
              <AnimatedButton href="/" size="md" variant="primary" icon={<ArrowLeft className="w-4 h-4" />} iconPosition="left">
                Secure Return Home
              </AnimatedButton>
            </div>
          </div>

          {/* Right Side: Interactive Shell Console */}
          <div className="lg:col-span-7">
            <div className="w-full bg-[#0a0c10]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl flex flex-col h-[480px] overflow-hidden">

              {/* Terminal Title Bar */}
              <div className="bg-white/5 px-4 py-3 border-b border-white/5 flex items-center justify-between select-none">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground font-medium flex items-center gap-1 ml-2">
                    <Terminal className="w-3 h-3 text-accent" />
                    tfs_node_rescue.sh
                  </span>
                </div>

                {/* Active scan status */}
                <div className="flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${isScanning ? "bg-accent animate-ping" : "bg-red-500"}`} />
                  <span className="text-[10px] font-mono text-muted-foreground uppercase">
                    {isScanning ? "scanning" : "standby"}
                  </span>
                </div>
              </div>

              {/* Terminal Screen Console */}
              <div className="flex-1 p-5 md:p-6 overflow-y-auto font-mono text-xs md:text-sm space-y-2.5 custom-scrollbar bg-black/30">

                {/* Print command logs */}
                {commandHistory.map((item, idx) => (
                  <div
                    key={idx}
                    className={`leading-relaxed whitespace-pre-wrap ${item.type === "input" ? "text-foreground font-semibold" :
                        item.type === "error" ? "text-accent font-medium" :
                          item.type === "success" ? "text-gold font-medium" :
                            item.type === "info" ? "text-muted-foreground/90" :
                              "text-muted-foreground"
                      }`}
                  >
                    {item.text}
                  </div>
                ))}

                {/* Simulated diagnostic scan in progress */}
                {isScanning && (
                  <div className="flex items-center gap-2 text-accent mt-2 animate-pulse">
                    <RefreshCw className="w-4 h-4 animate-spin text-accent" />
                    <span>Executing diagnostic check, please wait... [Step {scanStep}/13]</span>
                  </div>
                )}

                {/* Redirect countdown visualizer */}
                {redirectCountdown !== null && (
                  <div className="p-3 bg-accent/10 border border-accent/30 rounded-lg text-accent text-xs flex items-center justify-between animate-pulse">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-4 h-4 animate-spin" />
                      <span>Warning: Teleport pod scheduled.</span>
                    </div>
                    <span className="font-bold">Redirecting in {redirectCountdown}s</span>
                  </div>
                )}

                <div ref={terminalEndRef} />
              </div>

              {/* Command Input Area */}
              <form onSubmit={handleCommand} className="bg-black/50 border-t border-white/5 px-4 py-3 flex items-center gap-2">
                <span className="text-accent font-mono text-xs select-none">tfs-admin@node-rescue ~ %</span>

                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  disabled={isScanning || redirectCountdown !== null}
                  placeholder={isScanning ? "Diagnostic running..." : "Type 'scan', 'home', or 'help'..."}
                  className="flex-1 bg-transparent text-foreground border-0 focus:ring-0 outline-none text-xs md:text-sm font-mono p-0 h-6 selection:bg-accent/40 selection:text-white"
                  autoFocus
                />

                <button
                  type="submit"
                  disabled={isScanning || redirectCountdown !== null || !inputValue.trim()}
                  className="p-1 rounded text-muted-foreground hover:text-accent transition-colors disabled:opacity-30 disabled:hover:text-muted-foreground"
                  title="Run command"
                >
                  <CornerDownLeft className="w-4 h-4" />
                </button>
              </form>

              {/* Terminal Quick Button Bar */}
              <div className="bg-white/5 border-t border-white/5 px-4 py-3 flex flex-wrap gap-2 items-center text-[10px] font-mono text-muted-foreground">
                <span className="mr-1 select-none">Actions:</span>
                <button
                  type="button"
                  onClick={runDiagnostics}
                  disabled={isScanning}
                  className="px-2.5 py-1 bg-white/5 border border-white/10 hover:border-accent hover:text-accent rounded transition-all flex items-center gap-1 select-none cursor-pointer disabled:opacity-40"
                >
                  <RefreshCw className={`w-3 h-3 ${isScanning ? "animate-spin" : ""}`} />
                  Run Diagnostic Scan
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setInputValue("help");
                    // Trigger input via a mock form event or just write directly
                    setCommandHistory(prev => [...prev, { text: "tfs-admin@node-rescue ~ % help", type: "input" }]);
                    setTimeout(() => {
                      setCommandHistory(prev => [
                        ...prev,
                        { text: "Available commands:", type: "info" },
                        { text: "  scan       - Run diagnostics to trace path errors", type: "system" },
                        { text: "  home       - Portal back to homepage", type: "system" },
                        { text: "  services   - Navigate to Services page", type: "system" },
                        { text: "  projects   - Navigate to Projects page", type: "system" },
                        { text: "  contact    - Navigate to Contact support page", type: "system" },
                        { text: "  clear      - Clear diagnostic logs", type: "system" },
                        { text: "  self-destruct - Simulate system purge", type: "error" },
                      ]);
                    }, 50);
                  }}
                  className="px-2.5 py-1 bg-white/5 border border-white/10 hover:border-gold hover:text-gold rounded transition-all flex items-center gap-1 select-none cursor-pointer"
                >
                  <HelpCircle className="w-3 h-3" />
                  View Help Guide
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
