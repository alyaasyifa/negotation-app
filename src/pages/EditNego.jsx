import React from "react";

const styles = {
  wrapper: {
    position: "relative",
    height: "55vh",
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


  closeBtn: {
    position: "absolute",
    right: 15,
    top: 2,
    fontSize: 25,
    fontWeight: "700",
    cursor: "pointer",
    color: "#444",
  },

  detailRow: {
    display: "flex",
    flexDirection: "row",
    gap: 10,
    marginBottom: 12,
    width: "100%",
  },

  /* SCROLL AREA */
  scrollArea: {
    flex: 1,
    overflowY: "auto",
    paddingRight: 5,
    paddingTop: 10,
  },

  actionRow: {
    display: "flex",
    gap: 10,
    marginTop: 15,
    position: "sticky",
    bottom: 0,
    background: "white",
    paddingTop: 5,
    paddingBottom: 10,
    zIndex: 10,
  },

  saveBtn: {
    flex: 1,
    padding: 12,
    fontSize: 13,
    background: "#27ae60",
    color: "white",
    borderRadius: 8,
    border: "none",
  },

  cancelBtn: {
    flex: 1,
    padding: 12,
    fontSize: 13,
    background: "#7f8c8d",
    color: "white",
    borderRadius: 8,
    border: "none",
  },

  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #dcdcdc",
    fontSize: 16,
    boxSizing: "border-box",
    minWidth: 0,
    width: "100%",
  },

  inputFull: {
    width: "100%",
    padding: 12,
    borderRadius: 10,
    border: "1px solid #dcdcdc",
    fontSize: 16,
    boxSizing: "border-box",
    marginBottom: 10,
    minWidth: 0,
  },
};

export default function EditRowForm({
  editForm,
  setEditForm,
  handleSave,
  setEditId,
}) {
  return (
    <div style={styles.wrapper}>

      {/* HEADER */}
      <div style={styles.header}>
        <h3 style={styles.title}>Edit Negotiation</h3>

        <div style={styles.closeBtn} onClick={() => setEditId(null)}>
          ×
        </div>
      </div>
      <div style={styles.scrollArea}>
        {/* ROW 1 */}
        <div style={styles.detailRow}>
          <input
            style={styles.input}
            value={editForm.marking || ""}
            onChange={(e) =>
              setEditForm({ ...editForm, marking: e.target.value })
            }
            placeholder="Nama Marketing"
          />

          <input
            style={styles.input}
            value={editForm.compName || ""}
            onChange={(e) =>
              setEditForm({ ...editForm, compName: e.target.value })
            }
            placeholder="Nama Kompetitor"
          />
        </div>

        {/* ROW 2 */}
        <div style={styles.detailRow}>
          <input
            style={styles.input}
            value={editForm.size || ""}
            onChange={(e) =>
              setEditForm({ ...editForm, size: e.target.value })
            }
            placeholder="Size"
          />

          <input
            style={styles.input}
            value={editForm.port || ""}
            onChange={(e) =>
              setEditForm({ ...editForm, port: e.target.value })
            }
            placeholder="Port"
          />
        </div>

        {/* INPUT FULL */}
        <input
          style={styles.inputFull}
          value={editForm.qtyMonth || ""}
          onChange={(e) =>
            setEditForm({ ...editForm, qtyMonth: e.target.value })
          }
          placeholder="Qty/Month"
        />

        <textarea
          style={styles.inputFull}
          value={editForm.br || ""}
          onChange={(e) =>
            setEditForm({ ...editForm, br: e.target.value })
          }
          placeholder="BR Price"
        />

        <textarea
          style={styles.inputFull}
          value={editForm.competitor || ""}
          onChange={(e) =>
            setEditForm({ ...editForm, competitor: e.target.value })
          }
          placeholder="Competitor Price"
        />

        <textarea
          style={styles.inputFull}
          value={editForm.notes || ""}
          onChange={(e) =>
            setEditForm({ ...editForm, notes: e.target.value })
          }
          placeholder="Keterangan"
        />
      </div>

      {/* ACTION BUTTON */}
      <div style={styles.actionRow}>
        <button style={styles.saveBtn} onClick={handleSave}>
          Save
        </button>
        <button style={styles.cancelBtn} onClick={() => setEditId(null)}>
          Cancel
        </button>
      </div>

    </div>
  );
}
