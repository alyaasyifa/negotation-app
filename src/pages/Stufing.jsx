import React, { useState } from "react";
import { FiChevronRight, FiChevronDown, FiChevronLeft } from "react-icons/fi";
import EditRowForm from "./EditNego";
import { data } from "../data/data";
import { useNavigate } from "react-router-dom";
import "../assets/styles.css"

export default function Dashboard() {
  const navigate = useNavigate();

  const [openId, setOpenId] = useState(null);
  const [activeTab, setActiveTab] = useState("pending");

  // EDIT MODE
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const [rows, setRows] = useState(data);
  const tabs = ["pending", "acc", "Rejected"];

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

  const CardList = ({ data }) => {
    return (
      <div style={{ marginTop: "10px" }}>
        {data.map((item) => (
          <div key={item.id}>
            {/* CARD */}
            <div className="card"
              onClick={() => toggleDetail(item.id)}
            >
              <div className="numberBox">{item.id}</div>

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


            {/* DETAIL SECTION (MUNCUL DI BAWAH CARD) */}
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

                  {/* {["pending", "rejected"].includes(item.status) && ( */}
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
                  {/* )} */}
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

          {/* <img
            src="https://blueraycargo.id/wp-content/uploads/2024/08/logo-BR-lama-vector-HD-300x300.png"
            style={{ width: 55, height: 55, background: "white", borderRadius: "50%", padding: 3 }}
          /> */}
          <div>
            <div className="headerTitle">Data Stufing</div>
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
              onClick={() => setActiveTab(tab)}
            >
              {tab.toUpperCase()}
            </div>
          ))}
        </div>

        {/* LIST */}
        <div className="listArea">
          <CardList data={rows} />
        </div>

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
    </div>
  );
}
/* ======================
      STYLE SECTION
====================== */
const styles = {
  /* TABLE */
  dropdownContent: {
    marginBottom: "12px",
    marginTop: "12px",
    padding: "5px",
    background: "#eef2ff",
    borderRadius: "15px",
    fontSize: "14px",
    lineHeight: "1.6",
    maxHeight: "200px",
    overflowY: "auto",
  },

  th: {
    background: "#1e3a8a",
    color: "white",
    padding: "6px",
    border: "1px solid #c7d2fe",
    position: "sticky",
    top: 0,
    zIndex: 2,
  },

  td: {
    padding: "6px",
    border: "1px solid #c7d2fe",
    whiteSpace: "nowrap"
  }
};
