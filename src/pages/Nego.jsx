import React, { useState } from "react";
import { FiChevronRight, FiChevronDown, FiChevronLeft } from "react-icons/fi";
import { data } from "../data/data";
import AddNegoForm from "./AddNego";
import EditRowForm from "./EditNego";
import { useNavigate } from "react-router-dom";
import "../assets/styles.css"

export default function Dashboard() {
  const navigate = useNavigate();

  const [openId, setOpenId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState("pending");

  // EDIT MODE
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({});

  // DATA STATE
  const [rows, setRows] = useState(data);
  const tabs = ["pending", "acc", "rejected"];

  const toggleDetail = (id) => {
    setOpenId(openId === id ? null : id);
  };

  const handleEdit = (row) => {
    setEditId(row.id);
    setEditForm({ ...row });
  };

  const handleSave = () => {
    setRows((prev) => prev.map((r) => (r.id === editId ? editForm : r)));
    setEditId(null);
  };

  const getColorByStatus = (tab) => {
    const status = tab.toLowerCase()
    if (status === "acc") {
      return { background: "#4CAF50", color: "white", borderColor: "#4CAF50" }
    }
    if (status === "rejected") {
      return { background: "#E53935", color: "white", borderColor: "#E53935" }
    }
    return styles.chipTabActive
  }

  const filteredRows = rows.filter((item) => item.status === activeTab);

  // CARD LIST COMPONENT
  const CardList = ({ data }) => {
    return (
      <div style={{ marginTop: "10px" }}>
        {data.map((item) => (
          <div key={item.id}>
            {/* CARD */}
            <div
              className="card"
              onClick={() => toggleDetail(item.id)}
              style={
                item.status === "acc"
                  ? styles.cardAcc
                  : item.status === "rejected"
                    ? styles.cardRejected
                    : {}
              }
            >

              {item.status === "acc" && (
                <div style={styles.badgeAcc}>✓ Sudah Acc</div>
              )}

              {item.status === "rejected" && (
                <div style={styles.badgeRejected}>✕ Ditolak – Perlu revisi</div>
              )}

              <div
                className="numberBox"
                style={{
                  background:
                    item.status === "acc"
                      ? "#4CAF50"
                      : item.status === "rejected"
                        ? "#E53935"
                        : "#2a6fb4",
                }}
              >
                {item.id}
              </div>

              {/* <div style={styles.numberBox}>{item.id}</div> */}

              <div style={{ flex: 1 }}>
                <div className="headerRow">
                  <div className="title">{item.title}</div>

                  <div className="detail" onClick={() => toggleDetail(item.id)}>
                    {openId === item.id ? (
                      <FiChevronDown size={22} color="#7d7d7d" />
                    ) : (
                      <FiChevronRight size={22} color="#7d7d7d" />
                    )}
                  </div>
                </div>

                <div className="itemText">{item.item}</div>

                <div className="priceRow">
                  <div className="priceBox">
                    <p className="label">BR Price</p>
                    <p className="value">{item.br}</p>
                  </div>

                  <div className="priceBox">
                    <p className="label">Competitor Price</p>
                    <p className="value">{item.competitor}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* DETAIL */}
            {openId === item.id && (
              <div className="detailWrapper">
                <>
                  <div className="detailRow">
                    <div className="detailBox">
                      <div className="detailLabel">Nama Marketing</div>
                      <div className="detailValue">{item.marking}</div>
                    </div>

                    <div className="detailBox">
                      <div className="detailLabel">Nama Kompetitor</div>
                      <div className="detailValue">{item.compName}</div>
                    </div>
                  </div>

                  <div className="detailRow">
                    <div className="detailBox">
                      <div className="detailLabel">Size</div>
                      <div className="detailValue">{item.size}</div>
                    </div>

                    <div className="detailBox">
                      <div className="detailLabel">Port</div>
                      <div className="detailValue">{item.port}</div>
                    </div>
                  </div>

                  <div className="detailBoxFull">
                    <div className="detailLabel">Qty/Month</div>
                    <div className="detailValue">{item.qtyMonth}</div>
                  </div>

                  <div className="detailBoxFull">
                    <div className="detailLabel">BR Price</div>
                    <div className="detailValue">{item.br}</div>
                  </div>

                  <div className="detailBoxFull">
                    <div className="detailLabel">Competitor Price</div>
                    <div className="detailValue">{item.competitor}</div>
                  </div>

                  <div className="detailBoxFull">
                    <div className="detailLabel">Keterangan</div>
                    <div className="detailValue">{item.notes}</div>
                  </div>

                  {["pending", "rejected"].includes(item.status) && (
                    <div className="actionRow">
                      <button className="editBtn"
                        onClick={(e) => { e.stopPropagation(); handleEdit(item) }}>
                        Edit
                      </button>

                      <button
                        className="deleteBtn"
                        onClick={(e) => {
                          e.stopPropagation();
                          const confirmed = window.confirm("Yakin ingin menghapus data ini?");
                          if (confirmed) {
                            handleDelete(item.id);
                          }
                        }}
                      >
                        Delete
                      </button>

                    </div>
                  )}
                </>
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="page">
      {/* HEADER */}
      <div className="header">
        <div className="headerContent">
          <div
            onClick={() => navigate("/dashboard")} // kembali ke halaman sebelumnya pke -1
            className="backButton"
          >
            <FiChevronLeft size={24} color="white" />
          </div>

          <div>
            <div className="headerTitle">Price Negotiation</div>
            <div className="headerSubtitle">Data Management</div>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="contentWrapper">
        {/* TABS */}
        <div className="chipTabs">
          {tabs.map((tab) => (
            <div
              key={tab}
              className={`chipTab ${activeTab === tab ? "chipTabActive" : ""}`}
              style={activeTab === tab ? getColorByStatus(tab) : {}}
              onClick={() => setActiveTab(tab)}
            >
              {tab.toUpperCase()}
            </div>
          ))}
        </div>


        {/* LIST */}
        <div className="listArea">
          <CardList data={filteredRows} />
        </div>
      </div>

      {activeTab === "pending" && (
        <div className="fab" onClick={() => setShowModal(true)}>
          +
        </div>
      )}

      {/* ADD MODAL */}
      {showModal && (
        <div>
          <div className="overlay" onClick={() => setShowModal(false)} />
          <div className="sheet">
            <AddNegoForm onClose={() => setShowModal(false)} />
          </div>
        </div>
      )}

      {/* EDIT FORM */}
      {editId && (
        <>
          <div className="overlay" onClick={() => setEditId(null)} />
          <div className="sheet">
            <EditRowForm
              editForm={editForm}
              setEditForm={setEditForm}
              handleSave={handleSave}
              setEditId={setEditId}
            />
          </div>
        </>
      )}
    </div>
  );
}


/* ======================
      STYLE SECTION
====================== */
const styles = {
  /* LIST CARD KHUSUS ACC/REJECT */
  cardAcc: {
    border: "1px solid #5eb762",
    position: "relative",
  },
  badgeAcc: {
    position: "absolute",
    top: "-10px",
    left: "15px",
    background: "#E8F5E9",
    color: "#2E7D32",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600",
    display: "flex",
    alignItems: "center",
    gap: "5px",
  },

  cardRejected: {
    border: "1px solid #ff8484",
    position: "relative",
  },
  badgeRejected: {
    position: "absolute",
    top: "-10px",
    left: "15px",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600",
    display: "flex",
    alignItems: "center",
    gap: "5px",
    background: "#FFEBEE",
    color: "#C62828",
  }
};
