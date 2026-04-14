export default function Home() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      color: "#e5e5e5",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{ maxWidth: "520px", textAlign: "center" }}>

        <h1 style={{ fontSize: "28px", fontWeight: "300", marginBottom: "10px" }}>
          Justin Kresevic
        </h1>

        <p style={{ fontSize: "13px", opacity: 0.7, marginBottom: "20px" }}>
          CPA · Fractional CFO · Former Navy SEAL
        </p>

        <p style={{ fontSize: "14px", opacity: 0.6, lineHeight: "1.6", marginBottom: "40px" }}>
          Financial advisory and operational clarity for select established businesses.
          <br /><br />
          By invitation only · Limited advisory availability
        </p>

        <a
          href="https://calendly.com/YOUR-LINK"
          style={{
            background: "#fff",
            color: "#000",
            padding: "12px 18px",
            borderRadius: "6px",
            textDecoration: "none",
            fontSize: "13px"
          }}
        >
          Request Private Access
        </a>

        <p style={{ fontSize: "10px", opacity: 0.3, marginTop: "30px" }}>
          Confidential advisory intake only
        </p>

      </div>
    </div>
  );
}
