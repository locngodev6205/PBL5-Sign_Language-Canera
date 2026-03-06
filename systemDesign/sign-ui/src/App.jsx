import { useState } from "react";

const colors = {
  bg: "#0a0e1a",
  surface: "#111827",
  card: "#1a2235",
  border: "#1e3a5f",
  accent1: "#00d4ff",
  accent2: "#7c3aed",
  accent3: "#10b981",
  accent4: "#f59e0b",
  accent5: "#ef4444",
  text: "#e2e8f0",
  textMuted: "#94a3b8",
};

const nodeStyle = (color, glow = true) => ({
  background: `linear-gradient(135deg, ${color}22, ${color}11)`,
  border: `1.5px solid ${color}66`,
  borderRadius: 12,
  padding: "12px 18px",
  boxShadow: glow ? `0 0 18px ${color}33` : "none",
  color: colors.text,
  fontSize: 13,
  fontFamily: "'JetBrains Mono', monospace",
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  whiteSpace: "nowrap",
});

const Arrow = ({ label, color = colors.accent1, vertical = false }) => (
  <div style={{
    display: "flex", flexDirection: vertical ? "column" : "row",
    alignItems: "center", justifyContent: "center", gap: 4,
    color: color, fontSize: 11, fontFamily: "'JetBrains Mono', monospace",
    opacity: 0.85,
  }}>
    {!vertical && <div style={{ width: 32, height: 1.5, background: `linear-gradient(90deg, ${color}44, ${color})` }} />}
    {vertical && <div style={{ width: 1.5, height: 20, background: `linear-gradient(180deg, ${color}44, ${color})` }} />}
    {label && <span style={{ fontSize: 10, color: color, opacity: 0.8 }}>{label}</span>}
    {!vertical && <span style={{ color: color }}>›</span>}
    {vertical && <span style={{ color: color, lineHeight: 0.5, marginTop: -2 }}>↓</span>}
    {!vertical && label && <div style={{ width: 32, height: 1.5, background: `linear-gradient(90deg, ${color}, ${color}44)` }} />}
  </div>
);

const SectionTitle = ({ children, color }) => (
  <div style={{
    fontSize: 11, fontFamily: "'JetBrains Mono', monospace",
    color: color, letterSpacing: "0.15em", textTransform: "uppercase",
    marginBottom: 10, borderLeft: `3px solid ${color}`, paddingLeft: 8,
  }}>{children}</div>
);

const Badge = ({ children, color }) => (
  <span style={{
    background: `${color}22`, border: `1px solid ${color}55`,
    color: color, borderRadius: 6, padding: "2px 8px",
    fontSize: 11, fontFamily: "'JetBrains Mono', monospace",
  }}>{children}</span>
);

const layers = [
  {
    id: "rpi",
    label: "🎥  RASPBERRY PI LAYER",
    color: colors.accent4,
    nodes: [
      { icon: "📷", label: "PiCamera / USB Cam", sub: "libcamera / OpenCV" },
      { icon: "🖥️", label: "Frame Capture Script", sub: "Python · 15–30 fps" },
      { icon: "📦", label: "Frame Encoder", sub: "JPEG / Base64" },
      { icon: "🔌", label: "WebSocket Client", sub: "websockets lib" },
    ],
    arrow: { label: "WS Frame Stream", color: colors.accent4 },
  },
  {
    id: "network",
    label: "🌐  NETWORK / TRANSPORT",
    color: colors.accent1,
    nodes: [
      { icon: "⚡", label: "WebSocket Protocol", sub: "ws:// · full-duplex" },
      { icon: "🔒", label: "wss:// (production)", sub: "TLS / SSL" },
    ],
    arrow: { label: "Raw frames", color: colors.accent1 },
  },
  {
    id: "django",
    label: "⚙️  DJANGO BACKEND",
    color: colors.accent2,
    nodes: [
      { icon: "🔀", label: "Django Channels", sub: "ASGI · daphne" },
      { icon: "🗂️", label: "Channel Layer", sub: "InMemory / Redis" },
      { icon: "🤖", label: "ML Inference Engine", sub: "TensorFlow / MediaPipe" },
      { icon: "📊", label: "REST API (DRF)", sub: "history, users, stats" },
      { icon: "🗄️", label: "SQLite Database", sub: "ORM · migrations" },
    ],
    arrow: { label: "WS Result Push", color: colors.accent2 },
  },
  {
    id: "react",
    label: "🖼️  REACT FRONTEND",
    color: colors.accent3,
    nodes: [
      { icon: "🔌", label: "WebSocket Hook", sub: "useWebSocket" },
      { icon: "📺", label: "Live Preview Canvas", sub: "HTML5 Canvas" },
      { icon: "🔤", label: "Sign Result Display", sub: "MUI Typography" },
      { icon: "📜", label: "History Panel", sub: "MUI DataGrid" },
      { icon: "🔑", label: "Auth (JWT)", sub: "axios · MUI Dialog" },
    ],
  },
];

const flowSteps = [
  { step: "01", actor: "RPi", icon: "📷", color: colors.accent4, title: "Capture Frame", desc: "Camera thu frame liên tục. OpenCV đọc ảnh, resize về 224×224 (hoặc độ phân giải model yêu cầu)." },
  { step: "02", actor: "RPi", icon: "📦", color: colors.accent4, title: "Encode & Send", desc: "Frame mã hóa JPEG → Base64 string. WebSocket Client gửi JSON payload: {type: 'frame', data: '<base64>'}." },
  { step: "03", actor: "Network", icon: "⚡", color: colors.accent1, title: "WebSocket Transport", desc: "Kết nối full-duplex duy trì liên tục. Django Channels nhận message qua ASGI consumer." },
  { step: "04", actor: "Backend", icon: "🔀", color: colors.accent2, title: "Consumer Routing", desc: "FrameConsumer.receive() decode Base64 → numpy array. Gọi bất đồng bộ vào inference pipeline." },
  { step: "05", actor: "Backend", icon: "🤖", color: colors.accent2, title: "ML Inference", desc: "MediaPipe trích keypoints tay. Model CNN/LSTM/Transformer dự đoán ký hiệu. Trả về {label, confidence, landmarks}." },
  { step: "06", actor: "Backend", icon: "🗄️", color: colors.accent2, title: "Persist Result", desc: "Lưu PredictionLog vào SQLite: timestamp, label, confidence, session_id. Django ORM async-safe." },
  { step: "07", actor: "Backend", icon: "📡", color: colors.accent2, title: "Broadcast Result", desc: "Consumer gửi JSON kết quả qua WebSocket: {type:'result', label, confidence, landmarks, timestamp}." },
  { step: "08", actor: "Frontend", icon: "🔌", color: colors.accent3, title: "Receive & Render", desc: "useWebSocket hook nhận message. State update trigger re-render: hiển thị ký hiệu, confidence bar, skeleton tay." },
  { step: "09", actor: "Frontend", icon: "📜", color: colors.accent3, title: "UI Update", desc: "History Panel cập nhật real-time. Nếu confidence > threshold, thêm vào câu dịch đang build. Phát âm thanh (optional)." },
];

const dbTables = [
  { name: "User", color: colors.accent3, fields: ["id", "username", "email", "created_at"] },
  { name: "Session", color: colors.accent1, fields: ["id", "user_id (FK)", "start_time", "end_time", "device_id"] },
  { name: "PredictionLog", color: colors.accent2, fields: ["id", "session_id (FK)", "label", "confidence", "timestamp", "landmarks_json"] },
  { name: "SignLabel", color: colors.accent4, fields: ["id", "code", "description_vi", "description_en", "category"] },
];

const tabs = ["Kiến trúc hệ thống", "Luồng hoạt động", "Thiết kế CSDL", "WebSocket Protocol"];

export default function App() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div style={{
      minHeight: "100vh", background: colors.bg, color: colors.text,
      fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
      padding: "0 0 40px",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;600;700&family=Sora:wght@400;600;700;800&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{
        background: `linear-gradient(135deg, #0d1b2e 0%, #0a0e1a 60%)`,
        borderBottom: `1px solid ${colors.border}`,
        padding: "28px 32px 20px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 6 }}>
          <div style={{
            width: 42, height: 42, borderRadius: 10,
            background: `linear-gradient(135deg, ${colors.accent1}, ${colors.accent2})`,
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
            boxShadow: `0 0 20px ${colors.accent1}44`,
          }}>🤟</div>
          <div>
            <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 20, fontWeight: 800, letterSpacing: "-0.02em" }}>
              Sign Language Interpreter
            </div>
            <div style={{ color: colors.textMuted, fontSize: 12 }}>PBL · Kỹ thuật máy tính · System Design</div>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["Raspberry Pi", "Django", "ReactJS", "WebSocket", "SQLite", "ML Model"].map(t => (
              <Badge key={t} color={colors.accent1}>{t}</Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        display: "flex", gap: 0, borderBottom: `1px solid ${colors.border}`,
        paddingLeft: 32, background: colors.surface,
      }}>
        {tabs.map((t, i) => (
          <button key={t} onClick={() => setActiveTab(i)} style={{
            background: "none", border: "none", cursor: "pointer",
            padding: "14px 20px", fontSize: 12, fontFamily: "'JetBrains Mono', monospace",
            color: activeTab === i ? colors.accent1 : colors.textMuted,
            borderBottom: activeTab === i ? `2px solid ${colors.accent1}` : "2px solid transparent",
            transition: "all 0.2s",
          }}>{t}</button>
        ))}
      </div>

      <div style={{ padding: "28px 32px" }}>

        {/* TAB 0: Architecture */}
        {activeTab === 0 && (
          <div>
            <div style={{ color: colors.textMuted, fontSize: 12, marginBottom: 24 }}>
              Tổng quan kiến trúc 3-tier: Edge Device → ASGI Backend → SPA Frontend
            </div>

            {/* Main architecture flow */}
            <div style={{ display: "flex", alignItems: "center", gap: 0, overflowX: "auto", paddingBottom: 16 }}>
              {layers.map((layer, li) => (
                <div key={layer.id} style={{ display: "flex", alignItems: "center", gap: 0 }}>
                  {/* Layer box */}
                  <div style={{
                    background: `linear-gradient(160deg, ${layer.color}0d, ${colors.card})`,
                    border: `1.5px solid ${layer.color}44`,
                    borderRadius: 14,
                    padding: "16px 18px",
                    minWidth: 200,
                    boxShadow: `0 4px 24px ${layer.color}22`,
                  }}>
                    <SectionTitle color={layer.color}>{layer.label}</SectionTitle>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {layer.nodes.map(node => (
                        <div key={node.label} style={{
                          display: "flex", alignItems: "center", gap: 8,
                          background: `${layer.color}0a`, borderRadius: 8,
                          padding: "8px 10px", border: `1px solid ${layer.color}22`,
                        }}>
                          <span style={{ fontSize: 16 }}>{node.icon}</span>
                          <div>
                            <div style={{ fontSize: 12, color: colors.text, fontWeight: 600 }}>{node.label}</div>
                            <div style={{ fontSize: 10, color: colors.textMuted }}>{node.sub}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Arrow between layers */}
                  {layer.arrow && (
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "0 10px", minWidth: 90 }}>
                      <div style={{ fontSize: 10, color: layer.arrow.color, marginBottom: 4, textAlign: "center" }}>{layer.arrow.label}</div>
                      <div style={{ display: "flex", alignItems: "center" }}>
                        <div style={{ width: 50, height: 2, background: `linear-gradient(90deg, ${layer.arrow.color}44, ${layer.arrow.color})` }} />
                        <span style={{ color: layer.arrow.color, fontSize: 16 }}>›</span>
                      </div>
                      {li < 2 && (
                        <>
                          <div style={{ fontSize: 10, color: layer.arrow.color, marginTop: 6, opacity: 0.6 }}>◄ ACK / Result</div>
                          <div style={{ display: "flex", alignItems: "center" }}>
                            <span style={{ color: layer.arrow.color, fontSize: 16 }}>‹</span>
                            <div style={{ width: 50, height: 2, background: `linear-gradient(270deg, ${layer.arrow.color}44, ${layer.arrow.color})` }} />
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Tech stack breakdown */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 24 }}>
              {[
                {
                  title: "Backend Stack", color: colors.accent2, items: [
                    ["Django 4.x + Channels", "ASGI, WebSocket consumers"],
                    ["Daphne", "ASGI server"],
                    ["Django REST Framework", "REST API cho history, auth"],
                    ["TensorFlow Lite / PyTorch", "Model inference"],
                    ["MediaPipe Hands", "Hand landmark extraction"],
                    ["SQLite + Django ORM", "Persistent storage"],
                  ]
                },
                {
                  title: "Frontend Stack", color: colors.accent3, items: [
                    ["React 18 + Vite", "SPA framework"],
                    ["Material UI v5", "Component library"],
                    ["WebSocket API / useWebSocket", "Real-time connection"],
                    ["HTML5 Canvas", "Live frame preview"],
                    ["Axios", "REST API calls"],
                    ["React Router v6", "Client-side routing"],
                  ]
                },
              ].map(group => (
                <div key={group.title} style={{
                  background: colors.card, borderRadius: 12,
                  border: `1px solid ${group.color}33`, padding: 18,
                }}>
                  <SectionTitle color={group.color}>{group.title}</SectionTitle>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <tbody>
                      {group.items.map(([name, desc]) => (
                        <tr key={name}>
                          <td style={{ padding: "5px 0", fontSize: 12, color: group.color, fontWeight: 600, paddingRight: 12 }}>{name}</td>
                          <td style={{ padding: "5px 0", fontSize: 11, color: colors.textMuted }}>{desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>

            {/* Django project structure */}
            <div style={{ marginTop: 24, background: colors.card, borderRadius: 12, border: `1px solid ${colors.accent2}33`, padding: 18 }}>
              <SectionTitle color={colors.accent2}>Cấu trúc thư mục Django</SectionTitle>
              <pre style={{ fontSize: 11, color: colors.textMuted, margin: 0, lineHeight: 1.8 }}>
{`sign_language_project/
├── backend/
│   ├── manage.py
│   ├── config/
│   │   ├── settings.py          # Django settings + Channels
│   │   ├── asgi.py              # ASGI routing
│   │   └── urls.py
│   ├── interpreter/             # Main app
│   │   ├── consumers.py         # WebSocket consumer
│   │   ├── routing.py           # WS URL routing
│   │   ├── models.py            # PredictionLog, Session
│   │   ├── serializers.py       # DRF serializers
│   │   ├── views.py             # REST API views
│   │   └── ml/
│   │       ├── inference.py     # Model loader + predict()
│   │       └── model.tflite     # Trained model
│   └── db.sqlite3
├── frontend/                    # React app
│   ├── src/
│   │   ├── components/
│   │   │   ├── LiveFeed.jsx
│   │   │   ├── ResultDisplay.jsx
│   │   │   └── HistoryPanel.jsx
│   │   ├── hooks/
│   │   │   └── useSignWebSocket.js
│   │   └── pages/
│   │       └── Dashboard.jsx
└── raspberry_pi/
    └── capture_client.py        # Frame capture + WS client`}
              </pre>
            </div>
          </div>
        )}

        {/* TAB 1: Workflow */}
        {activeTab === 1 && (
          <div>
            <div style={{ color: colors.textMuted, fontSize: 12, marginBottom: 24 }}>
              Luồng xử lý từng frame: Capture → Encode → Transport → Inference → Render
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
              {flowSteps.map(s => (
                <div key={s.step} style={{
                  background: `linear-gradient(135deg, ${s.color}0d, ${colors.card})`,
                  border: `1.5px solid ${s.color}44`,
                  borderRadius: 12, padding: 16,
                  boxShadow: `0 2px 16px ${s.color}18`,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: 8,
                      background: `${s.color}22`, border: `1px solid ${s.color}66`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 14,
                    }}>{s.icon}</div>
                    <div>
                      <div style={{ fontSize: 10, color: s.color, letterSpacing: "0.1em" }}>STEP {s.step} · {s.actor}</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: colors.text }}>{s.title}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 11, color: colors.textMuted, lineHeight: 1.7 }}>{s.desc}</div>
                </div>
              ))}
            </div>

            {/* Sequence diagram text */}
            <div style={{ marginTop: 24, background: colors.card, borderRadius: 12, border: `1px solid ${colors.accent1}33`, padding: 18 }}>
              <SectionTitle color={colors.accent1}>Sequence Diagram (simplified)</SectionTitle>
              <pre style={{ fontSize: 11, color: colors.textMuted, margin: 0, lineHeight: 2 }}>
{`RPi Client          Django Channels        ML Engine           React Frontend
    │                      │                    │                    │
    │──WS Connect──────────►│                    │                    │
    │◄─── WS Accepted ──────│                    │                    │
    │                      │                    │                    │
    │──{frame: base64}─────►│                    │                    │
    │                      │──decode + preprocess►                   │
    │                      │                    │──model.predict()──►│
    │                      │                    │◄──{label, conf}────│
    │                      │◄──inference result──│                    │
    │                      │──save PredictionLog─►SQLite             │
    │                      │──{result: label}───────────────────────►│
    │                      │                    │                    │─ render label
    │──{frame: base64}─────►│  (next frame)      │                    │`}
              </pre>
            </div>
          </div>
        )}

        {/* TAB 2: Database */}
        {activeTab === 2 && (
          <div>
            <div style={{ color: colors.textMuted, fontSize: 12, marginBottom: 24 }}>
              Schema SQLite · Django ORM · 4 bảng chính
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {dbTables.map(table => (
                <div key={table.name} style={{
                  background: colors.card, borderRadius: 12,
                  border: `1.5px solid ${table.color}55`, overflow: "hidden",
                }}>
                  <div style={{
                    background: `${table.color}22`, padding: "10px 16px",
                    borderBottom: `1px solid ${table.color}44`,
                    fontWeight: 700, fontSize: 14, color: table.color,
                    display: "flex", alignItems: "center", gap: 8,
                  }}>
                    🗄️ {table.name}
                  </div>
                  <div style={{ padding: 12 }}>
                    {table.fields.map(f => (
                      <div key={f} style={{
                        display: "flex", alignItems: "center", gap: 8,
                        padding: "5px 8px", borderRadius: 6,
                        background: f.includes("FK") ? `${table.color}0a` : "transparent",
                        fontSize: 12, color: f.includes("FK") ? table.color : colors.textMuted,
                      }}>
                        <span style={{ color: f === "id" ? colors.accent4 : f.includes("FK") ? table.color : colors.textMuted }}>
                          {f === "id" ? "🔑" : f.includes("FK") ? "🔗" : "·"}
                        </span>
                        {f}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Django models code */}
            <div style={{ marginTop: 20, background: colors.card, borderRadius: 12, border: `1px solid ${colors.accent2}33`, padding: 18 }}>
              <SectionTitle color={colors.accent2}>models.py</SectionTitle>
              <pre style={{ fontSize: 11, color: "#a5b4fc", margin: 0, lineHeight: 1.9 }}>
{`from django.db import models
from django.contrib.auth.models import User

class Session(models.Model):
    user       = models.ForeignKey(User, on_delete=models.CASCADE)
    device_id  = models.CharField(max_length=64)
    start_time = models.DateTimeField(auto_now_add=True)
    end_time   = models.DateTimeField(null=True, blank=True)

class PredictionLog(models.Model):
    session    = models.ForeignKey(Session, on_delete=models.CASCADE,
                                   related_name='predictions')
    label      = models.CharField(max_length=64)
    confidence = models.FloatField()
    landmarks  = models.JSONField(null=True, blank=True)
    timestamp  = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-timestamp']

class SignLabel(models.Model):
    code           = models.CharField(max_length=16, unique=True)
    description_vi = models.TextField()
    category       = models.CharField(max_length=32)`}
              </pre>
            </div>
          </div>
        )}

        {/* TAB 3: WebSocket Protocol */}
        {activeTab === 3 && (
          <div>
            <div style={{ color: colors.textMuted, fontSize: 12, marginBottom: 24 }}>
              Message format, Django Channels consumer, React hook
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {/* Message formats */}
              <div>
                <div style={{ background: colors.card, borderRadius: 12, border: `1px solid ${colors.accent4}33`, padding: 18, marginBottom: 16 }}>
                  <SectionTitle color={colors.accent4}>RPi → Server (Frame)</SectionTitle>
                  <pre style={{ fontSize: 11, color: "#fcd34d", margin: 0, lineHeight: 1.8 }}>
{`{
  "type":      "frame",
  "session_id": "rpi-001-abc",
  "timestamp":  1709123456.789,
  "data":       "<base64-encoded-jpeg>",
  "resolution": [224, 224]
}`}
                  </pre>
                </div>
                <div style={{ background: colors.card, borderRadius: 12, border: `1px solid ${colors.accent2}33`, padding: 18 }}>
                  <SectionTitle color={colors.accent2}>Server → All clients (Result)</SectionTitle>
                  <pre style={{ fontSize: 11, color: "#c4b5fd", margin: 0, lineHeight: 1.8 }}>
{`{
  "type":       "result",
  "label":      "xin chào",
  "confidence": 0.94,
  "landmarks":  [[x,y,z], ...],
  "timestamp":  1709123456.812,
  "frame_id":   42
}`}
                  </pre>
                </div>
              </div>

              <div>
                <div style={{ background: colors.card, borderRadius: 12, border: `1px solid ${colors.accent2}33`, padding: 18, marginBottom: 16 }}>
                  <SectionTitle color={colors.accent2}>consumers.py</SectionTitle>
                  <pre style={{ fontSize: 11, color: "#a5b4fc", margin: 0, lineHeight: 1.8 }}>
{`class FrameConsumer(AsyncWebsocketConsumer):
  async def connect(self):
      self.session_id = self.scope['url_route']
                              ['kwargs']['session_id']
      await self.channel_layer.group_add(
          "stream", self.channel_name)
      await self.accept()

  async def receive(self, text_data):
      data = json.loads(text_data)
      if data['type'] == 'frame':
          result = await run_inference(data['data'])
          await self.save_log(result)
          await self.channel_layer.group_send(
              "stream", {
                  "type": "broadcast_result",
                  **result
              })

  async def broadcast_result(self, event):
      await self.send(json.dumps(event))`}
                  </pre>
                </div>
                <div style={{ background: colors.card, borderRadius: 12, border: `1px solid ${colors.accent3}33`, padding: 18 }}>
                  <SectionTitle color={colors.accent3}>useSignWebSocket.js</SectionTitle>
                  <pre style={{ fontSize: 11, color: "#6ee7b7", margin: 0, lineHeight: 1.8 }}>
{`export function useSignWebSocket(sessionId) {
  const [result, setResult] = useState(null);
  const ws = useRef(null);

  useEffect(() => {
    ws.current = new WebSocket(
      \`ws://localhost:8000/ws/stream/\${sessionId}/\`
    );
    ws.current.onmessage = (e) => {
      const msg = JSON.parse(e.data);
      if (msg.type === 'result') setResult(msg);
    };
    return () => ws.current.close();
  }, [sessionId]);

  const sendFrame = (base64) => {
    ws.current?.send(JSON.stringify({
      type: 'frame', data: base64,
      timestamp: Date.now() / 1000
    }));
  };
  return { result, sendFrame };
}`}
                  </pre>
                </div>
              </div>
            </div>

            {/* routing.py */}
            <div style={{ marginTop: 16, background: colors.card, borderRadius: 12, border: `1px solid ${colors.accent1}33`, padding: 18 }}>
              <SectionTitle color={colors.accent1}>routing.py + asgi.py</SectionTitle>
              <pre style={{ fontSize: 11, color: "#7dd3fc", margin: 0, lineHeight: 1.8 }}>
{`# routing.py
websocket_urlpatterns = [
    re_path(r'ws/stream/(?P<session_id>[\\w-]+)/$',
            consumers.FrameConsumer.as_asgi()),
]

# asgi.py
application = ProtocolTypeRouter({
    "http":      get_asgi_application(),
    "websocket": AuthMiddlewareStack(
                     URLRouter(websocket_urlpatterns)
                 ),
})`}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
