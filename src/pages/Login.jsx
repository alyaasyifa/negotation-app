import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const pinRefs = useRef([]);
  const navigate = useNavigate();

  const goToDashboardIfComplete = () => {
    const pinValues = pinRefs.current.map((ref) => ref?.value || "");
    const isComplete = pinValues.every((v) => v !== "") && pinValues.length === 5;

    if (isComplete) {
      navigate("/dashboard");
    }
  };

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (!/^[0-9]?$/.test(value)) return;

    if (value && index < 4) {
      pinRefs.current[index + 1].focus();
    }

    goToDashboardIfComplete();
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !e.target.value && index > 0) {
      pinRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("Text").slice(0, 5).split("");

    pasteData.forEach((val, i) => {
      if (pinRefs.current[i]) pinRefs.current[i].value = val;
    });

    const nextIndex = Math.min(pasteData.length, 4);
    pinRefs.current[nextIndex].focus();

    goToDashboardIfComplete();
  };

  return (
    <div style={styles.page}>
      {/* BLUE HEADER */}
      <div style={styles.header}>
        <div style={styles.headerContent}>
          <img
            src="https://blueraycargo.id/wp-content/uploads/2024/08/logo-BR-lama-vector-HD-300x300.png"
            style={{ width: 55, height: 55, background: "white", borderRadius: "50%", padding: 3 }}
          />
          <div>
            <div style={styles.headerTitle}>Login</div>
            <div style={styles.headerSubtitle}>Hello, welcome!</div>
          </div>
        </div>
      </div>

      {/* WHITE CONTENT */}
      <div style={styles.contentWrapper}>
        <div style={styles.body}>
          <h3 style={styles.title}>Enter your password</h3>

          <div style={styles.infoBox}>
            <p style={styles.text}>
              Your code is: <b>46844933</b>
              <br />
              Tell the dev team to generate PIN with your code!
            </p>

            <div style={styles.pinWrapper} onPaste={handlePaste}>
              {[0, 1, 2, 3, 4].map((i) => (
                <input
                  key={i}
                  maxLength={1}
                  style={styles.pinBox}
                  ref={(el) => (pinRefs.current[i] = el)}
                  onChange={(e) => handleChange(e, i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                  type="text"
                  inputMode="numeric"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ======================
      STYLE SECTION
====================== */
const styles = {
  page: {
    width: "100vw",
    minHeight: "100vh",
    backgroundColor: "#f3f3f3",
  },

  header: {
    width: "100%",
    height: "200px",
    background: "linear-gradient(180deg, #2a6fb4, #1e3a8a)",
    padding: "30px",
    boxSizing: "border-box",
  },
  headerContent: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginTop: "10px",
  },
  headerTitle: {
    fontSize: "30px",
    color: "white",
    fontWeight: "700",
  },
  headerSubtitle: {
    fontSize: "17px",
    color: "white",
    opacity: 0.9,
  },

  contentWrapper: {
    marginTop: "-30px",
    background: "white",
    borderTopLeftRadius: "40px",
    borderTopRightRadius: "40px",
    padding: "50px 20px",
    minHeight: "calc(100vh - 170px)",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
  },

  body: {
    width: "100%",
    maxWidth: "400px",
  },

  title: {
    fontSize: "18px",
    fontWeight: "600",
    marginBottom: "20px",
    textAlign: "center",
  },

  infoBox: {
    width: "100%",
    border: "1px solid #e2e8f0",
    borderRadius: "20px",
    padding: "20px",
    textAlign: "center",
  },

  text: {
    fontSize: "13px",
    color: "#111",
    marginBottom: "20px",
  },

  pinWrapper: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
  },

  pinBox: {
    width: "55px",
    height: "55px",
    fontSize: "20px",
    textAlign: "center",
    borderRadius: "12px",
    border: "1px solid #d1d5db",
  },
};
