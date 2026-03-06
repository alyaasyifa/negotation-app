import React from "react";

export default function SplashScreen() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Kitchenware</h1>
      <div style={styles.icon}>🌐</div>
      <p style={styles.subtitle}>Data Management</p>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    width: "100%",
    background: "linear-gradient(#0F5EA8, #002B62)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontFamily: "sans-serif",
  },
  title: {
    fontSize: "40px",
    marginBottom: "10px",
  },
  icon: {
    fontSize: "40px",
    margin: "10px 0",
  },
  subtitle: {
    fontSize: "18px",
    marginTop: "10px",
  },
};
