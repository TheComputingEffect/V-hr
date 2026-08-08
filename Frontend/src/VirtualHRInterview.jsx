import { useState, useEffect, useRef, useCallback } from "react";

// ─── Design tokens ────────────────────────────────────────────
const T = {
  bg: "#F7F4EE",
  surface: "#EEEAE1",
  border: "#E5E1D8",
  text: "#171717",
  muted: "#6F6F6F",
  pending: "#B0A898",
  accent: "#E8622A",      // warm orange
  accentLight: "#FDE8DC",
  dark: "#171717",
  white: "#FFFFFF",
  charHead: "#3D2B1F",
  charBody: "#4A3728",
  charAccent: "#E8622A",
  charEye: "#F7F4EE",
  charPupil: "#1A0F0A",
};

// ─── Mock interview data ───────────────────────────────────────
const QUESTIONS = [
  "Tell me about yourself and your professional background.",
  "What made you interested in this role?",
  "Describe a challenging project you've led and how you handled it.",
  "How do you handle feedback and criticism at work?",
  "Where do you see yourself professionally in five years?",
];

const MOCK_PARTIALS = [
  "I am currently working as a",
  "I am currently working as a frontend developer",
  "I am currently working as a frontend developer and I have",
  "I am currently working as a frontend developer and I have experience with React",
];

const MOCK_FINALS = [
  "I am currently working as a frontend developer and I have experience with React, TypeScript, and modern build tooling.",
  "I started my career in web development about four years ago and have since worked across several product companies.",
];

// ─── HR Mascot SVG ────────────────────────────────────────────
function HRCharacter({ state }) {
  const isListening = state === "listening";
  const isSpeaking = state === "speaking";
  const isThinking = state === "thinking";
  const isComplete = state === "complete";
  const isLoading = state === "loading";

  return (
    <div style={{ position: "relative", width: 200, height: 240, margin: "0 auto" }}>
      <svg
        viewBox="0 0 200 240"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: "100%",
          height: "100%",
          overflow: "visible",
          animation: isSpeaking
            ? "charSpeak 0.5s ease-in-out infinite alternate"
            : isListening
            ? "charLean 1s ease-in-out infinite alternate"
            : isLoading || isThinking
            ? "charThink 2s ease-in-out infinite"
            : "charFloat 3s ease-in-out infinite",
        }}
      >
        {/* Body */}
        <ellipse
          cx="100" cy="195"
          rx="52" ry="38"
          fill={T.charBody}
          style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.15))" }}
        />
        {/* Collar / shirt detail */}
        <ellipse cx="100" cy="174" rx="28" ry="12" fill="#2A1A12" />
        <ellipse cx="100" cy="172" rx="18" ry="8" fill="#5A3E2E" />

        {/* Neck */}
        <rect x="88" y="148" width="24" height="22" rx="10" fill={T.charHead} />

        {/* Head */}
        <ellipse
          cx="100" cy="112"
          rx="58" ry="62"
          fill={T.charHead}
          style={{ filter: "drop-shadow(0 6px 20px rgba(0,0,0,0.18))" }}
        />

        {/* Ears */}
        <ellipse cx="42" cy="115" rx="10" ry="14" fill={T.charHead} />
        <ellipse cx="42" cy="115" rx="5" ry="8" fill="#5A3E2E" />
        <ellipse cx="158" cy="115" rx="10" ry="14" fill={T.charHead} />
        <ellipse cx="158" cy="115" rx="5" ry="8" fill="#5A3E2E" />

        {/* Eyes whites */}
        <ellipse cx="82" cy="102" rx="14" ry="16" fill={T.charEye} />
        <ellipse cx="118" cy="102" rx="14" ry="16" fill={T.charEye} />

        {/* Pupils */}
        <ellipse
          cx={isListening ? "84" : isThinking ? "80" : "82"}
          cy={isListening ? "100" : isThinking ? "96" : "102"}
          rx="8" ry="9"
          fill={T.charPupil}
          style={{ transition: "cx 0.3s ease, cy 0.3s ease" }}
        />
        <ellipse
          cx={isListening ? "120" : isThinking ? "116" : "118"}
          cy={isListening ? "100" : isThinking ? "96" : "102"}
          rx="8" ry="9"
          fill={T.charPupil}
          style={{ transition: "cx 0.3s ease, cy 0.3s ease" }}
        />

        {/* Eye shine */}
        <circle cx="78" cy="97" r="3" fill="rgba(255,255,255,0.8)" />
        <circle cx="114" cy="97" r="3" fill="rgba(255,255,255,0.8)" />

        {/* Blink overlay - animated */}
        <ellipse
          cx="82" cy="102" rx="14" ry="16" fill={T.charHead}
          style={{ animation: "blink 5s ease-in-out infinite" }}
        />
        <ellipse
          cx="118" cy="102" rx="14" ry="16" fill={T.charHead}
          style={{ animation: "blink 5s ease-in-out infinite" }}
        />

        {/* Eyebrows */}
        <path
          d={isListening ? "M70 82 Q82 76 94 82" : isThinking ? "M70 84 Q82 80 94 86" : "M70 84 Q82 80 94 84"}
          stroke="#2A1A12" strokeWidth="3" fill="none" strokeLinecap="round"
          style={{ transition: "d 0.3s ease" }}
        />
        <path
          d={isListening ? "M106 82 Q118 76 130 82" : isThinking ? "M106 84 Q118 80 130 86" : "M106 84 Q118 80 130 84"}
          stroke="#2A1A12" strokeWidth="3" fill="none" strokeLinecap="round"
          style={{ transition: "d 0.3s ease" }}
        />

        {/* Mouth */}
        {isSpeaking ? (
          <ellipse cx="100" cy="132" rx="14" ry="8" fill="#1A0F0A"
            style={{ animation: "mouthTalk 0.25s ease-in-out infinite alternate" }} />
        ) : isComplete ? (
          <path d="M82 128 Q100 142 118 128" stroke={T.charAccent} strokeWidth="3.5" fill="none" strokeLinecap="round" />
        ) : isListening ? (
          <path d="M86 130 Q100 136 114 130" stroke={T.charAccent} strokeWidth="3" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M85 130 Q100 138 115 130" stroke="#5A3E2E" strokeWidth="3" fill="none" strokeLinecap="round" />
        )}

        {/* Cheek blush */}
        <ellipse cx="68" cy="118" rx="10" ry="6" fill="rgba(232,98,42,0.18)" />
        <ellipse cx="132" cy="118" rx="10" ry="6" fill="rgba(232,98,42,0.18)" />

        {/* Arms */}
        <ellipse cx="55" cy="190" rx="12" ry="22" rx="10" ry="20" fill={T.charBody}
          style={{ transform: "rotate(-20deg)", transformOrigin: "55px 175px",
            animation: isComplete ? "wave 0.5s ease-in-out infinite alternate" : "none" }} />
        <ellipse cx="145" cy="190" rx="10" ry="20" fill={T.charBody}
          style={{ transform: "rotate(20deg)", transformOrigin: "145px 175px" }} />

        {/* Thinking dots */}
        {(isThinking || isLoading) && (
          <g>
            <circle cx="84" cy="56" r="5" fill={T.accentLight}
              style={{ animation: "thinkDot 1.2s ease-in-out infinite" }} />
            <circle cx="100" cy="48" r="5" fill={T.accent}
              style={{ animation: "thinkDot 1.2s ease-in-out infinite 0.2s" }} />
            <circle cx="116" cy="56" r="5" fill={T.charAccent}
              style={{ animation: "thinkDot 1.2s ease-in-out infinite 0.4s" }} />
          </g>
        )}

        {/* Listening ring */}
        {isListening && (
          <>
            <circle cx="100" cy="112" r="76" fill="none" stroke={T.accent} strokeWidth="2"
              style={{ opacity: 0.4, animation: "listenRing 1.5s ease-out infinite" }} />
            <circle cx="100" cy="112" r="88" fill="none" stroke={T.accent} strokeWidth="1.5"
              style={{ opacity: 0.2, animation: "listenRing 1.5s ease-out infinite 0.5s" }} />
          </>
        )}

        {/* Speaking sound waves */}
        {isSpeaking && (
          <g>
            <path d="M164 95 Q172 112 164 129" stroke={T.accent} strokeWidth="2.5" fill="none" strokeLinecap="round"
              style={{ animation: "soundWave 0.8s ease-in-out infinite alternate" }} />
            <path d="M172 85 Q184 112 172 139" stroke={T.accent} strokeWidth="2" fill="none" strokeLinecap="round"
              style={{ animation: "soundWave 0.8s ease-in-out infinite alternate 0.2s" }} />
          </g>
        )}
      </svg>

      <style>{`
        @keyframes charFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes charSpeak {
          0% { transform: translateY(0px) rotate(-1deg); }
          100% { transform: translateY(-4px) rotate(1deg); }
        }
        @keyframes charLean {
          0% { transform: translateX(0) rotate(0deg); }
          100% { transform: translateX(4px) rotate(2deg); }
        }
        @keyframes charThink {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          25% { transform: translateY(-6px) rotate(-2deg); }
          75% { transform: translateY(-4px) rotate(2deg); }
        }
        @keyframes blink {
          0%, 90%, 100% { transform: scaleY(0); }
          93% { transform: scaleY(1); }
        }
        @keyframes mouthTalk {
          0% { ry: 4; }
          100% { ry: 10; }
        }
        @keyframes thinkDot {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        @keyframes listenRing {
          0% { transform: scale(1); opacity: 0.4; }
          100% { transform: scale(1.15); opacity: 0; }
        }
        @keyframes soundWave {
          0% { opacity: 0.3; }
          100% { opacity: 1; }
        }
        @keyframes wave {
          0% { transform: rotate(-20deg); }
          100% { transform: rotate(-35deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; transition: none !important; }
        }
      `}</style>
    </div>
  );
}

// ─── Audio visualizer bars ────────────────────────────────────
function AudioVisualizer({ active }) {
  const bars = 9;
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: 4,
      height: 32,
      justifyContent: "center",
      opacity: active ? 1 : 0,
      transition: "opacity 0.3s ease",
    }}>
      {Array.from({ length: bars }).map((_, i) => (
        <div key={i} style={{
          width: 4,
          borderRadius: 2,
          background: T.accent,
          animation: active ? `vizBar 0.6s ease-in-out infinite alternate` : "none",
          animationDelay: `${i * 0.08}s`,
          height: `${14 + Math.sin(i * 0.9) * 10}px`,
        }} />
      ))}
      <style>{`
        @keyframes vizBar {
          0% { transform: scaleY(0.3); }
          100% { transform: scaleY(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; }
        }
      `}</style>
    </div>
  );
}

// ─── Timer hook ───────────────────────────────────────────────
function useTimer(running) {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setElapsed(s => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  const m = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const s = String(elapsed % 60).padStart(2, "0");
  return `${m}:${s}`;
}

// ─── Main App ─────────────────────────────────────────────────
export default function VirtualHRInterview() {
  const [phase, setPhase] = useState("loading"); // loading | interview | complete
  const [charState, setCharState] = useState("loading"); // loading | idle | speaking | listening | thinking | complete
  const [questionIndex, setQuestionIndex] = useState(0);
  const [showQuestion, setShowQuestion] = useState(true);
  const [confirmedText, setConfirmedText] = useState("");
  const [pendingText, setPendingText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [connStatus, setConnStatus] = useState("connecting"); // connecting | connected | error
  const [showEndDialog, setShowEndDialog] = useState(false);
  const [fullTranscript, setFullTranscript] = useState("");

  const timerStr = useTimer(phase === "interview");
  const mockTimerRef = useRef(null);
  const transcriptRef = useRef(null);

  // ── Simulate loading → speaking on mount
  useEffect(() => {
    const t1 = setTimeout(() => setConnStatus("connected"), 1200);
    const t2 = setTimeout(() => {
      setPhase("interview");
      setCharState("speaking");
    }, 2200);
    const t3 = setTimeout(() => {
  setCharState("idle");
}, 5000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3);};
  }, []);

  // ── Auto-scroll transcript
  useEffect(() => {
    if (transcriptRef.current) {
      transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight;
    }
  }, [confirmedText, pendingText]);

  // ── Mock transcription flow when recording
  const runMockTranscription = useCallback(() => {
    let pi = 0;
    const sendPartial = () => {
      if (pi < MOCK_PARTIALS.length) {
        setPendingText(MOCK_PARTIALS[pi]);
        pi++;
        mockTimerRef.current = setTimeout(sendPartial, 600);
      } else {
        // send a final
        const finalText = MOCK_FINALS[Math.floor(Math.random() * MOCK_FINALS.length)];
        setConfirmedText(prev => prev ? prev + " " + finalText : finalText);
        setPendingText("");
        // after a pause, go thinking then next question
        mockTimerRef.current = setTimeout(() => {
          setCharState("thinking");
          setIsRecording(false);
          mockTimerRef.current = setTimeout(() => {
            if (questionIndex < QUESTIONS.length - 1) {
              setShowQuestion(false);
              mockTimerRef.current = setTimeout(() => {
                setQuestionIndex(qi => qi + 1);
                setConfirmedText("");
                setPendingText("");
                setShowQuestion(true);
                setCharState("speaking");
              }, 500);
            } else {
              // done
              setPhase("complete");
              setCharState("complete");
              setFullTranscript(confirmedText);
            }
          }, 2000);
        }, 800);
      }
    };
    sendPartial();
  }, [questionIndex, confirmedText]);

  const handleMicClick = () => {
    if (!isRecording && charState !== "thinking") {
      setIsRecording(true);
      setCharState("listening");
      runMockTranscription();
    }
  };

  const handleStopRecording = () => {
    if (mockTimerRef.current) clearTimeout(mockTimerRef.current);
    setIsRecording(false);
    if (charState === "listening") setCharState("thinking");
  };

  const handleEndInterview = () => {
    if (mockTimerRef.current) clearTimeout(mockTimerRef.current);
    setShowEndDialog(false);
    setPhase("complete");
    setCharState("complete");
    setFullTranscript(confirmedText);
  };

  // ── Status pill color
  const statusColor = connStatus === "connected" ? "#22C55E" : connStatus === "connecting" ? T.accent : "#EF4444";
  const statusLabel = connStatus === "connected" ? "Connected" : connStatus === "connecting" ? "Connecting…" : "Connection error";

  // ─────────────────────────────────────────────────────────────
  return (
    <div style={{
      minHeight: "100dvh",
      background: T.bg,
      fontFamily: "'DM Sans', 'Inter', system-ui, sans-serif",
      display: "flex",
      flexDirection: "column",
      position: "relative",
      overflow: "hidden",
    }}>

      {/* Subtle noise texture overlay */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.025'/%3E%3C/svg%3E")`,
      }} />

      {/* ── TOP NAV ── */}
      <header style={{
        position: "sticky", top: 0, zIndex: 10,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "14px 28px",
        borderBottom: `1px solid ${T.border}`,
        background: T.bg,
      }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.3px", color: T.text }}>
            Virtual HR
          </div>
          <div style={{ fontSize: 11, color: T.muted, letterSpacing: "0.04em", textTransform: "uppercase", marginTop: 1 }}>
            AI Interviewer
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {phase === "interview" && (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{
                  width: 8, height: 8, borderRadius: "50%",
                  background: T.accent,
                  display: "inline-block",
                  animation: "statusPulse 2s ease-in-out infinite",
                }} />
                <span style={{ fontSize: 13, color: T.muted }}>Interview in progress</span>
              </div>
              <div style={{
                fontVariantNumeric: "tabular-nums",
                fontSize: 14, fontWeight: 600, color: T.text,
                background: T.surface, borderRadius: 8,
                padding: "4px 12px",
                letterSpacing: "0.04em",
              }}>
                {timerStr}
              </div>
            </>
          )}
          {/* Conn status */}
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: statusColor, display: "inline-block" }} />
            <span style={{ fontSize: 12, color: T.muted }}>{statusLabel}</span>
          </div>

          <button
            onClick={() => setShowEndDialog(true)}
            style={{
              fontSize: 13, color: T.muted, background: "none",
              border: `1px solid ${T.border}`, borderRadius: 8,
              padding: "5px 14px", cursor: "pointer",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={e => { e.target.style.color = T.text; e.target.style.borderColor = T.text; }}
            onMouseLeave={e => { e.target.style.color = T.muted; e.target.style.borderColor = T.border; }}
          >
            Exit
          </button>
        </div>
      </header>

      {/* ── LOADING STATE ── */}
      {phase === "loading" && (
        <main style={{
          flex: 1, display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          gap: 16, padding: 32,
        }}>
          <HRCharacter state="loading" />
          <p style={{ color: T.muted, fontSize: 15, marginTop: 8 }}>Preparing your interview…</p>
        </main>
      )}

      {/* ── INTERVIEW STATE ── */}
      {phase === "interview" && (
        <main style={{
          flex: 1, display: "flex", flexDirection: "column",
          alignItems: "center",
          padding: "12px 20px 24px",
          maxWidth: 760, margin: "0 auto", width: "100%",
        }}>

          {/* Character zone */}
          <div style={{ marginTop: 8, marginBottom: 4 }}>
            <HRCharacter state={charState} />
          </div>

          {/* Character state label */}
          <div style={{
            fontSize: 12, color: T.muted,
            letterSpacing: "0.06em", textTransform: "uppercase",
            minHeight: 20, marginBottom: 6,
            animation: "fadeIn 0.3s ease",
          }}>
            {charState === "speaking" && "Speaking"}
            {charState === "listening" && (
              <span style={{ color: T.accent, display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: T.accent, display: "inline-block", animation: "statusPulse 1s infinite" }} />
                Listening…
              </span>
            )}
            {charState === "thinking" && "Thinking…"}
            {charState === "idle" && ""}
          </div>

          {/* Question */}
          <div style={{
            textAlign: "center",
            opacity: showQuestion ? 1 : 0,
            transform: showQuestion ? "translateY(0)" : "translateY(8px)",
            transition: "opacity 0.4s ease, transform 0.4s ease",
            marginBottom: 8,
          }}>
            <p style={{
              fontSize: "clamp(1.25rem, 3vw, 1.9rem)",
              fontWeight: 600,
              color: T.text,
              lineHeight: 1.3,
              letterSpacing: "-0.02em",
              maxWidth: 620,
              margin: "0 auto",
            }}>
              "{QUESTIONS[questionIndex]}"
            </p>
            <p style={{ fontSize: 12, color: T.muted, marginTop: 8, letterSpacing: "0.04em" }}>
              Question {questionIndex + 1} of {QUESTIONS.length}
            </p>
          </div>

          {/* Progress dots */}
          <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
            {QUESTIONS.map((_, i) => (
              <div key={i} style={{
                width: i === questionIndex ? 20 : 6,
                height: 6, borderRadius: 3,
                background: i < questionIndex ? T.text : i === questionIndex ? T.accent : T.border,
                transition: "all 0.4s ease",
              }} />
            ))}
          </div>

          {/* Transcript */}
          <div ref={transcriptRef} style={{
            width: "100%", maxWidth: 680,
            background: T.surface,
            border: `1px solid ${T.border}`,
            borderRadius: 16,
            padding: "16px 20px",
            minHeight: 72, maxHeight: 130,
            overflowY: "auto",
            fontSize: 15, lineHeight: 1.65,
            color: T.text,
            marginBottom: 16,
            scrollbarWidth: "thin",
          }}>
            {!confirmedText && !pendingText && (
              <span style={{ color: T.muted, fontStyle: "italic", fontSize: 14 }}>
                Your answer will appear here as you speak…
              </span>
            )}
            {confirmedText && (
              <span style={{ color: T.text }}>{confirmedText} </span>
            )}
            {pendingText && (
              <span style={{ color: T.pending }}>{pendingText}</span>
            )}
          </div>

          {/* Microphone + visualizer */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <AudioVisualizer active={isRecording} />

            <button
              onClick={isRecording ? handleStopRecording : handleMicClick}
              disabled={charState === "thinking" || charState === "speaking"}
              style={{
                width: 72, height: 72,
                borderRadius: "50%",
                background: isRecording ? T.accent : T.dark,
                border: "none",
                cursor: charState === "thinking" || charState === "speaking" ? "not-allowed" : "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 26,
                boxShadow: isRecording
                  ? `0 0 0 8px ${T.accentLight}, 0 4px 20px rgba(232,98,42,0.35)`
                  : "0 4px 16px rgba(0,0,0,0.18)",
                transition: "all 0.25s ease",
                transform: isRecording ? "scale(1.06)" : "scale(1)",
                opacity: charState === "thinking" || charState === "speaking" ? 0.5 : 1,
                animation: isRecording ? "micPulse 1.5s ease-in-out infinite" : "none",
              }}
              aria-label={isRecording ? "Stop recording" : "Start speaking"}
            >
              🎙
            </button>

            <span style={{
              fontSize: 13, color: isRecording ? T.accent : T.muted,
              fontWeight: isRecording ? 600 : 400,
              letterSpacing: "0.02em",
              transition: "color 0.2s ease",
            }}>
              {isRecording
                ? "● Listening — tap to stop"
                : charState === "thinking" || charState === "speaking"
                ? "Please wait…"
                : "Tap to speak"}
            </span>

            <button
              onClick={() => setShowEndDialog(true)}
              style={{
                marginTop: 6,
                fontSize: 13, color: T.muted,
                background: "none", border: "none",
                cursor: "pointer", padding: "4px 8px",
                textDecoration: "underline",
                textUnderlineOffset: 3,
              }}
            >
              End Interview
            </button>
          </div>
        </main>
      )}

      {/* ── COMPLETE STATE ── */}
      {phase === "complete" && (
        <main style={{
          flex: 1, display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          padding: "32px 24px", gap: 20,
          maxWidth: 720, margin: "0 auto", width: "100%",
        }}>
          <HRCharacter state="complete" />

          <div style={{ textAlign: "center" }}>
            <h1 style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 700, color: T.text, letterSpacing: "-0.03em", margin: 0 }}>
              Interview Complete
            </h1>
            <p style={{ color: T.muted, fontSize: 15, marginTop: 10, maxWidth: 400, lineHeight: 1.6 }}>
              Great job! Your responses have been recorded. You'll receive feedback soon.
            </p>
          </div>

          {fullTranscript && (
            <div style={{
              width: "100%", maxWidth: 620,
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: 16,
              padding: "18px 22px",
            }}>
              <p style={{ fontSize: 11, color: T.muted, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>
                Session transcript
              </p>
              <p style={{ fontSize: 14, color: T.text, lineHeight: 1.7, margin: 0 }}>
                {fullTranscript}
              </p>
            </div>
          )}

          <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
            <button
              onClick={() => {
                setPhase("loading");
                setCharState("loading");
                setQuestionIndex(0);
                setConfirmedText("");
                setPendingText("");
                setConnStatus("connecting");
                setFullTranscript("");
                setTimeout(() => {
                  setConnStatus("connected");
                  setPhase("interview");
                  setCharState("speaking");
                }, 1500);
              }}
              style={{
                padding: "12px 28px",
                background: T.dark, color: T.white,
                border: "none", borderRadius: 12,
                fontSize: 14, fontWeight: 600, cursor: "pointer",
                transition: "opacity 0.2s ease",
              }}
              onMouseEnter={e => (e.target.style.opacity = 0.85)}
              onMouseLeave={e => (e.target.style.opacity = 1)}
            >
              Start New Interview
            </button>
          </div>
        </main>
      )}

      {/* ── END DIALOG ── */}
      {showEndDialog && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 50,
          background: "rgba(23,23,23,0.5)",
          backdropFilter: "blur(4px)",
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: 20,
          animation: "fadeIn 0.2s ease",
        }}>
          <div style={{
            background: T.bg,
            border: `1px solid ${T.border}`,
            borderRadius: 20,
            padding: "32px 36px",
            maxWidth: 380, width: "100%",
            boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
          }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: T.text, margin: "0 0 10px" }}>
              End this interview?
            </h2>
            <p style={{ color: T.muted, fontSize: 14, lineHeight: 1.6, margin: "0 0 24px" }}>
              Your current progress will be submitted. This action cannot be undone.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              <button
                onClick={() => setShowEndDialog(false)}
                style={{
                  flex: 1, padding: "11px 0",
                  background: T.surface, color: T.text,
                  border: `1px solid ${T.border}`, borderRadius: 10,
                  fontSize: 14, fontWeight: 500, cursor: "pointer",
                }}
              >
                Continue
              </button>
              <button
                onClick={handleEndInterview}
                style={{
                  flex: 1, padding: "11px 0",
                  background: T.dark, color: T.white,
                  border: "none", borderRadius: 10,
                  fontSize: 14, fontWeight: 600, cursor: "pointer",
                }}
              >
                End Interview
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes statusPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes micPulse {
          0%, 100% { box-shadow: 0 0 0 8px ${T.accentLight}, 0 4px 20px rgba(232,98,42,0.35); }
          50% { box-shadow: 0 0 0 14px rgba(232,98,42,0.1), 0 4px 20px rgba(232,98,42,0.35); }
        }
        button:focus-visible {
          outline: 2px solid ${T.accent};
          outline-offset: 3px;
        }
      `}</style>
    </div>
  );
}
