import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { dataNegotiation, dataStufing } from "../data/data";
import { FiChevronRight, FiBarChart2, FiChevronDown } from "react-icons/fi";
import { FaPercent } from "react-icons/fa";
import "../assets/styles.css";

export default function Dashboard() {
    const navigate = useNavigate();
    const [showTooltip, setShowTooltip] = useState(false);

    const CardList = ({ data, type }) => {
        const navigate = useNavigate();

        return (
            <div style={{ marginTop: "10px" }}>
                {data.map((item) => (
                    <div key={item.id}
                        className="card"
                        onClick={() => navigate(`/${type}`)}
                    >
                        <div className="numberBox">{item.id}</div>

                        <div style={{ flex: 1 }}>
                            <div className="headerRow">
                                <div className="title">{item.title}</div>

                                <div
                                    className="detail"
                                    onClick={() => navigate(`/${type}`)}
                                >
                                    <span>Read more</span>
                                    <FiChevronRight size={22} color="#7d7d7d" />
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
                ))}
            </div>
        );
    };

    return (
        <div style={styles.page}>

            {/* HEADER */}
            <div style={styles.headerDashboard} className="headerDashboard">

                {/* LEFT: Dashboard Title */}
                <div style={styles.headerContent}>
                    <div>
                        <div style={styles.headerTitleDashboard} className="headerTitleDashboard">Dashboard</div>
                        <div style={styles.headerSubtitle}>Data Management</div>
                    </div>
                </div>

                {/* RIGHT: Profile */}
                <div style={styles.profileContainer} className="profileContainer">

                    {/* PROFILE IMAGE + CHEVRON (BERDIRI SENDIRI DI ATAS NAMA USER) */}
                    <div style={styles.profileTopRow} className="profileTopRow">
                        <div
                            style={styles.profileImage}
                            onClick={() => setShowTooltip(!showTooltip)}
                        ></div>

                        <div
                            style={styles.chevronIcon}
                            onClick={() => setShowTooltip(!showTooltip)}
                        >
                            {showTooltip ? (
                                <FiChevronDown size={24} color="white" />
                            ) : (
                                <FiChevronRight size={24} color="white" />
                            )}
                        </div>
                    </div>

                    {/* NAME + ROLE */}
                    <div style={styles.profileTextBox} >
                        <p className="helloText">Hello, Alya Nursyifa!</p>
                        <p style={styles.roleText}>Admin</p>
                    </div>

                    {/* DROPDOWN */}
                    {showTooltip && (
                        <div style={styles.tooltipBox} className="tooltipBox">
                            <button style={styles.logoutBtn} onClick={() => navigate('/')}>Logout</button>
                        </div>
                    )}
                </div>
            </div>


            {/* BODY CONTENT */}
            <div style={styles.contentWrapper}>
                <div style={styles.tabWrapper}>
                    <div
                        style={{
                            ...styles.tabButton,
                            borderBottom: "3px solid #1e3a8a",
                        }}
                        onClick={() => navigate("/negotation")}
                    >
                        <FaPercent size={30} color="#1e3a8a" />
                        <p style={styles.tabLabel}>Negotiation</p>
                    </div>

                    <div
                        style={{
                            ...styles.tabButton,
                            borderBottom: "3px solid #1e3a8a",
                        }}
                        onClick={() => navigate("/stufing")}
                    >
                        <FiBarChart2 size={30} color="#1e3a8a" />
                        <p style={styles.tabLabel}>Stufing</p>
                    </div>
                </div>

                <div style={styles.listArea}>
                    <p style={styles.sectionTitle}>Negotiation</p>
                    <CardList data={dataNegotiation} type="negotation" />

                    <p style={styles.sectionTitle}>Stufing</p>
                    <CardList data={dataStufing} type="stufing" />
                </div>
            </div>
        </div>
    );
}

/* ======================
      STYLE SECTION
====================== */
const styles = {
    headerDashboard: {
        width: "100%",
        height: "160px",
        background: "linear-gradient(180deg, #2a6fb4, #1e3a8a)",
        padding: "20px",
        boxSizing: "border-box",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
    },

    headerContent: {
        display: "flex",
        alignItems: "center",
        gap: "12px"
    },

    headerTitleDashboard: {
        fontSize: "20px",
        color: "white",
        fontWeight: "700",
    },

    headerSubtitle: {
        fontSize: "14px",
        color: "white",
        opacity: 0.9,
    },

    /* PROFILE */
    profileContainer: {
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: "5px",
        height: "135px",  // <--- tambah sedikit jarak
    },


    profileTopRow: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
    },

    profileImage: {
        width: 47,
        height: 47,
        borderRadius: "50%",
        backgroundColor: "#ffffff",
        border: "2px solid rgba(255,255,255,0.6)",
        cursor: "pointer",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundImage:
            "url('https://cdn-icons-png.flaticon.com/512/3177/3177440.png')",
        transition: "0.2s",
    },

    chevronIcon: {
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },

    profileTextBox: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
    },

    helloText: {
        color: "white",
        fontSize: 15,
        fontWeight: 600,
    },

    roleText: {
        color: "white",
        fontSize: 12,
        opacity: 0.8,
        marginTop: 1,
    },

    tooltipBox: {
        position: "absolute",
        top: 85,
        right: 0,
        padding: "12px 18px",
        borderRadius: "18px",
        background: "rgba(255, 255, 255, 0.15)", // transparan
        backdropFilter: "blur(12px)", // efek kaca
        WebkitBackdropFilter: "blur(12px)", // safari
        border: "1px solid rgba(255, 255, 255, 0.3)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
        zIndex: 999,
    },

    logoutBtn: {
        background: "#ff4d4d",
        color: "white",
        fontWeight: "600",
        border: "none",
        padding: "8px 20px",
        borderRadius: "8px",
        cursor: "pointer",
        fontSize: "14px",
        width: "100%",
    },

    /* CONTENT */
    contentWrapper: {
        marginTop: "-30px",
        background: "white",
        borderTopLeftRadius: "40px",
        borderTopRightRadius: "40px",
        paddingBottom: "50px",
        minHeight: "100vh",
    },

    tabWrapper: {
        display: "flex",
        justifyContent: "space-around",
        padding: "20px",
        borderBottom: "1px solid #e5e5e5",
    },

    tabButton: {
        width: "45%",
        background: "#eef2f7",
        padding: "20px",
        borderRadius: "20px",
        textAlign: "center",
        cursor: "pointer",
    },

    tabLabel: {
        marginTop: "10px",
        fontWeight: "600",
        color: "#1e3a8a",
    },

    sectionTitle: {
        marginTop: "20px",
        marginBottom: "10px",
        fontWeight: "bold",
        fontSize: "16px",
        color: "#333",
    },

    listArea: {
        padding: "0 20px",
        overflowY: "auto",
        height: "calc(100vh - 260px)",
        paddingBottom: "40px",
    }
};
