export default function AddNegoForm({ onClose }) {
  return (
    <div style={styles.wrapper}>

      {/* HEADER FIX (Sticky top) */}
      <div style={styles.header}>
        <h3 style={styles.title}>Add New Negotiation</h3>

        {/* Tombol X */}
        <div style={styles.closeBtn} onClick={onClose}>
          ×
        </div>
      </div>

      {/* SCROLL AREA */}
      <div style={styles.scrollArea}>
        <div style={styles.field}>
          <label style={styles.label}>Nama Marketing</label>
          <input style={styles.input} />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Marking</label>
          <input style={styles.input} />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Item</label>
          <input style={styles.input} />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Port</label>
          <input style={styles.input} />
        </div>

        <div style={styles.row}>
          <div style={{ flex: 1, marginRight: 8 }}>
            <label style={styles.label}>Size</label>
            <input style={styles.input} />
          </div>

          <div style={{ flex: 1, marginLeft: 8 }}>
            <label style={styles.label}>Qty</label>
            <input type="number" style={styles.input} />
          </div>
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Price BR</label>
          <input type="number" style={styles.input} />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Price Competitor</label>
          <input type="number" style={styles.input} />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Nama Competitor</label>
          <input style={styles.input} />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Notes</label>
          <textarea style={styles.textarea}></textarea>
        </div>

        {/* Supaya tidak ketutup tombol */}
        <div style={{ height: 5 }} />
      </div>

      {/* FOOTER FIX (Sticky bottom) */}
      <div style={styles.footer}>
        <button style={styles.submitBtn}>Save</button>
      </div>

    </div>
  );
}

const styles = {
  wrapper: {
    position: "relative",
    height: "70vh",
    display: "flex",
    flexDirection: "column",
  },

  /* HEADER */
  header: {
    position: "sticky",
    top: 0,
    background: "white",
    paddingBottom: 10,
    // paddingTop: 10,
    zIndex: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderBottom: "1px solid #eee",
  },

  title: {
    fontSize: 20,
    fontWeight: "500",
    margin: 0,
  },

  closeBtn: {
    position: "absolute",
    right: 15,
    top: 2,
    fontSize: 25,
    fontWeight: "700",
    cursor: "pointer",
    color: "#444",
  },


  /* SCROLL AREA */
  scrollArea: {
    flex: 1,
    overflowY: "auto",
    paddingRight: 5,
    paddingTop: 10,
  },

  field: {
    marginBottom: 12,
  },

  label: {
    display: "block",
    marginBottom: 6,
    fontSize: 14,
    fontWeight: "500",
  },

  input: {
    width: "100%",
    padding: 10,
    borderRadius: 8,
    border: "1px solid #ccc",
    fontSize: 16,
  },

  textarea: {
    width: "100%",
    padding: 10,
    borderRadius: 8,
    border: "1px solid #ccc",
    fontSize: 16,
    minHeight: 70,
    resize: "none",
  },

  row: {
    display: "flex",
    gap: 10,
    marginBottom: 12,
  },

  /* FOOTER */
  footer: {
    position: "sticky",
    bottom: 0,
    background: "white",
    paddingTop: 10,
    paddingBottom: 10,
    zIndex: 10,
  },

  submitBtn: {
    width: "100%",
    padding: 12,
    background: "#1e3a8a",
    color: "white",
    border: "none",
    borderRadius: 10,
    fontSize: 16,
    fontWeight: "600",
    cursor: "pointer",
  },
};
