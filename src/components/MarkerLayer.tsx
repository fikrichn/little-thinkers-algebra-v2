import { useCallback, useEffect, useRef, useState } from "react";
import { onValue, push, ref, remove, set } from "firebase/database";
import { SHARED_DRAWING_PATH, firebaseEnabled, getSharedDb } from "../firebase";

type Tool = "pen" | "highlighter" | "eraser";
type Point = { x: number; y: number };
type Stroke = {
  color: string;
  size: number;
  tool: Tool;
  points: Point[];
};

const COLORS = [
  { name: "Merah", value: "#ef4444" },
  { name: "Oranye", value: "#f97316" },
  { name: "Kuning", value: "#eab308" },
  { name: "Hijau", value: "#22c55e" },
  { name: "Biru", value: "#3b82f6" },
  { name: "Pink", value: "#ec4899" },
  { name: "Ungu", value: "#8b5cf6" },
  { name: "Hitam", value: "#1e293b" },
];

const LOCAL_KEY = "little-thinkers-marker-v2";
type SyncStatus = "local" | "online" | "offline";

const SIZES = [
  { label: "Tipis", value: 3 },
  { label: "Sedang", value: 6 },
  { label: "Tebal", value: 12 },
  { label: "Stabilo", value: 20 },
];

export default function MarkerLayer({
  active,
  onClose,
  lang,
}: {
  active: boolean;
  onClose: () => void;
  lang: "en" | "id";
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strokesRef = useRef<Stroke[]>([]);
  const currentRef = useRef<Stroke | null>(null);
  const drawingRef = useRef(false);
  const [color, setColor] = useState("#ef4444");
  const [size, setSize] = useState(6);
  const [tool, setTool] = useState<Tool>("pen");
  const [strokeCount, setStrokeCount] = useState(0);
  const [showDrawings, setShowDrawings] = useState(true);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(firebaseEnabled ? "offline" : "local");
  const strokeKeysRef = useRef<string[]>([]);
  const applyingRemoteRef = useRef(false);

  const t =
    lang === "id"
      ? {
          hint: "Mode Marker aktif — gambar di mana saja! Coret apelnya, lingkari kotaknya, bebas!",
          pen: "Pen",
          highlighter: "Stabilo",
          eraser: "Hapus",
          undo: "Urungkan",
          clear: "Hapus semua",
          save: "Simpan",
          hide: "Sembunyikan",
          show: "Tampilkan",
          close: "Selesai",
          colorLabel: "Warna",
          sizeLabel: "Ukuran",
          empty: "Belum ada coretan",
          statusOnline: "Online — coretan ini dilihat semua orang",
          statusLocal: "Lokal — belum dishare. Isi Firebase config di src/firebase.ts",
          statusOffline: "Offline — mencoba tersambung ke Firebase…",
          clearSharedWarn: "Hapus semua coretan? Ini akan terhapus untuk SEMUA orang yang sedang membuka web ini.",
        }
      : {
          hint: "Marker mode ON — draw anywhere! Circle the box, scribble the apples, go wild!",
          pen: "Pen",
          highlighter: "Highlighter",
          eraser: "Eraser",
          undo: "Undo",
          clear: "Clear all",
          save: "Save",
          hide: "Hide",
          show: "Show",
          close: "Done",
          colorLabel: "Color",
          sizeLabel: "Size",
          empty: "No drawings yet",
          statusOnline: "Online — everyone can see these drawings",
          statusLocal: "Local only — not shared yet. Fill in Firebase config in src/firebase.ts",
          statusOffline: "Offline — trying to connect to Firebase…",
          clearSharedWarn: "Clear all drawings? This will clear them for EVERYONE viewing this site.",
        };

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!showDrawings) return;
    for (const s of strokesRef.current) {
      if (s.points.length === 0) continue;
      ctx.save();
      if (s.tool === "eraser") {
        ctx.globalCompositeOperation = "destination-out";
      } else if (s.tool === "highlighter") {
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = 0.35;
      } else {
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = 1;
      }
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.size;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(s.points[0].x, s.points[0].y);
      for (let i = 1; i < s.points.length; i++) {
        const midX = (s.points[i - 1].x + s.points[i].x) / 2;
        const midY = (s.points[i - 1].y + s.points[i].y) / 2;
        ctx.quadraticCurveTo(s.points[i - 1].x, s.points[i - 1].y, midX, midY);
      }
      ctx.lineTo(
        s.points[s.points.length - 1].x,
        s.points[s.points.length - 1].y
      );
      ctx.stroke();
      ctx.restore();
    }
    // draw current stroke live
    const cur = currentRef.current;
    if (cur && cur.points.length > 0) {
      ctx.save();
      if (cur.tool === "eraser") ctx.globalCompositeOperation = "destination-out";
      else if (cur.tool === "highlighter") ctx.globalAlpha = 0.35;
      ctx.strokeStyle = cur.color;
      ctx.lineWidth = cur.size;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(cur.points[0].x, cur.points[0].y);
      for (let i = 1; i < cur.points.length; i++) {
        ctx.lineTo(cur.points[i].x, cur.points[i].y);
      }
      ctx.stroke();
      ctx.restore();
    }
  }, [showDrawings]);

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const w = document.documentElement.scrollWidth;
    const h = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight,
      window.innerHeight
    );
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // points are stored in CSS pixels, so scale drawing by dpr via transform
    // redraw needs to use CSS-pixel coords — we stored them that way,
    // but canvas width is in device pixels, so draw with transform applied.
    // To keep it simple, redraw uses ctx transform already set.
    redraw();
  }, [redraw]);

  const saveLocal = useCallback(() => {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(strokesRef.current));
    } catch { /* storage penuh / private mode — abaikan */ }
  }, []);

  // Shared online: dengarkan Firebase; kalau tidak ada config, pakai localStorage
  useEffect(() => {
    const db = getSharedDb();
    if (!db) {
      try {
        const raw = localStorage.getItem(LOCAL_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Stroke[];
          if (Array.isArray(parsed)) {
            strokesRef.current = parsed;
            strokeKeysRef.current = parsed.map(() => "");
            setStrokeCount(parsed.length);
          }
        }
      } catch { /* abaikan */ }
      setSyncStatus("local");
      return;
    }
    const strokesRefDb = ref(db, SHARED_DRAWING_PATH);
    const unsub = onValue(
      strokesRefDb,
      (snap) => {
        const val = snap.val() as Record<string, Stroke & { createdAt?: number }> | null;
        applyingRemoteRef.current = true;
        if (!val) {
          strokesRef.current = [];
          strokeKeysRef.current = [];
        } else {
          const entries = Object.entries(val).sort(
            (a, b) => (a[1].createdAt ?? 0) - (b[1].createdAt ?? 0)
          );
          strokeKeysRef.current = entries.map(([k]) => k);
          strokesRef.current = entries.map(([, v]) => ({
            color: v.color, size: v.size, tool: v.tool, points: v.points ?? [],
          }));
        }
        setStrokeCount(strokesRef.current.length);
        setSyncStatus("online");
        applyingRemoteRef.current = false;
        redraw();
      },
      () => setSyncStatus("offline")
    );
    return () => unsub();
  }, [redraw]);

  // Keep canvas sized to the full page, even after scroll / resize
  useEffect(() => {
    resize();
    const onResize = () => resize();
    window.addEventListener("resize", onResize);
    // page height can change when images/fonts load
    const t1 = window.setTimeout(resize, 500);
    const t2 = window.setTimeout(resize, 1500);
    const ro = new ResizeObserver(() => resize());
    ro.observe(document.documentElement);
    return () => {
      window.removeEventListener("resize", onResize);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      ro.disconnect();
    };
  }, [resize, showDrawings]);

  // Redraw when visibility toggles
  useEffect(() => {
    redraw();
  }, [redraw]);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const rect = canvasRef.current!.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!active) return;
    e.preventDefault();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const p = getPoint(e);
    currentRef.current = { color, size, tool, points: [p] };
    redraw();
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !currentRef.current) return;
    e.preventDefault();
    currentRef.current.points.push(getPoint(e));
    redraw();
  };

  const endStroke = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    if (currentRef.current && currentRef.current.points.length > 0) {
      const stroke = currentRef.current;
      const db = getSharedDb();
      if (db) {
        // Shared: kirim ke Firebase, onValue akan mengirimkannya balik
        // ke semua orang (termasuk kita) — jadi jangan push lokal 2x.
        // Tambah optimistis dulu supaya tidak terasa delay, onValue
        // nanti mengganti seluruh list dengan versi server (key sama).
        try {
          const newRef = push(ref(db, SHARED_DRAWING_PATH));
          const key = newRef.key ?? "";
          strokesRef.current.push(stroke);
          strokeKeysRef.current.push(key);
          setStrokeCount(strokesRef.current.length);
          void set(newRef, { ...stroke, createdAt: Date.now() });
        } catch {
          strokesRef.current.push(stroke);
          strokeKeysRef.current.push("");
          setStrokeCount(strokesRef.current.length);
        }
      } else {
        strokesRef.current.push(stroke);
        strokeKeysRef.current.push("");
        setStrokeCount(strokesRef.current.length);
        saveLocal();
      }
    }
    currentRef.current = null;
    redraw();
  };

  const undo = () => {
    const db = getSharedDb();
    const lastKey = strokeKeysRef.current[strokeKeysRef.current.length - 1];
    if (db && lastKey) {
      void remove(ref(db, `${SHARED_DRAWING_PATH}/${lastKey}`));
      return; // onValue akan update list untuk semua orang
    }
    strokesRef.current.pop();
    strokeKeysRef.current.pop();
    setStrokeCount(strokesRef.current.length);
    if (!db) saveLocal();
    redraw();
  };

  const clearAll = () => {
    if (strokesRef.current.length === 0) return;
    const msg = getSharedDb() ? t.clearSharedWarn : lang === "id" ? "Hapus semua coretan?" : "Clear all drawings?";
    if (!window.confirm(msg)) return;
    const db = getSharedDb();
    if (db) {
      void remove(ref(db, SHARED_DRAWING_PATH));
      return; // onValue akan mengosongkan untuk semua orang
    }
    strokesRef.current = [];
    strokeKeysRef.current = [];
    setStrokeCount(0);
    saveLocal();
    redraw();
  };

  const savePng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const out = document.createElement("canvas");
    out.width = canvas.width;
    out.height = canvas.height;
    const ctx = out.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#fffaf1";
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(canvas, 0, 0);
    const a = document.createElement("a");
    a.download = "coretan-aljabar.png";
    a.href = out.toDataURL("image/png");
    a.click();
  };

  return (
    <>
      {/* Drawing canvas — always mounted so drawings survive toggling, pointer events only when active */}
      <canvas
        ref={canvasRef}
        className="marker-canvas"
        style={{
          pointerEvents: active ? "auto" : "none",
          touchAction: active ? "none" : "auto",
          cursor: active ? "crosshair" : "default",
          opacity: showDrawings ? 1 : 0,
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endStroke}
        onPointerLeave={endStroke}
        onPointerCancel={endStroke}
        aria-hidden={!active}
      />

      {active && (
        <>
          <div className="marker-hint">
            <span aria-hidden>🖍️</span>
            <span>{t.hint}</span>
          </div>
          <div className={`marker-sync ${syncStatus}`}>
            {syncStatus === "online"
              ? `🟢 ${t.statusOnline} • ${strokeCount} coretan`
              : syncStatus === "offline"
                ? `🔴 ${t.statusOffline}`
                : `⚪ ${t.statusLocal} • ${strokeCount} coretan`}
          </div>

          <div className="marker-toolbar" role="toolbar" aria-label="Marker tools">
            <div className="marker-group">
              <span className="marker-label">{t.colorLabel}</span>
              <div className="marker-colors">
                {COLORS.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    title={c.name}
                    aria-label={c.name}
                    aria-pressed={color === c.value && tool !== "eraser"}
                    className={`marker-color ${color === c.value && tool !== "eraser" ? "selected" : ""}`}
                    style={{ background: c.value }}
                    onClick={() => {
                      setColor(c.value);
                      setTool("pen");
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="marker-group">
              <span className="marker-label">{t.sizeLabel}</span>
              <div className="marker-sizes">
                {SIZES.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    className={`marker-size ${size === s.value ? "selected" : ""}`}
                    onClick={() => setSize(s.value)}
                    title={s.label}
                  >
                    <span style={{ width: Math.min(s.value, 18), height: Math.min(s.value, 18) }} />
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="marker-group marker-tools">
              <button
                type="button"
                className={tool === "pen" ? "active" : ""}
                onClick={() => setTool("pen")}
              >
                ✏️ {t.pen}
              </button>
              <button
                type="button"
                className={tool === "highlighter" ? "active" : ""}
                onClick={() => setTool("highlighter")}
              >
                🖍️ {t.highlighter}
              </button>
              <button
                type="button"
                className={tool === "eraser" ? "active" : ""}
                onClick={() => setTool("eraser")}
              >
                🧽 {t.eraser}
              </button>
            </div>

            <div className="marker-group marker-actions">
              <button type="button" onClick={undo} disabled={strokeCount === 0} title={t.undo}>
                ↩️ {t.undo}
              </button>
              <button type="button" onClick={clearAll} disabled={strokeCount === 0} title={t.clear}>
                🗑️ {t.clear}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowDrawings((v) => !v);
                }}
                title={showDrawings ? t.hide : t.show}
              >
                {showDrawings ? "👁️" : "🙈"} {showDrawings ? t.hide : t.show}
              </button>
              <button type="button" onClick={savePng} disabled={strokeCount === 0} title={t.save}>
                💾 {t.save} PNG
              </button>
              <button type="button" className="marker-done" onClick={onClose}>
                ✅ {t.close}
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
