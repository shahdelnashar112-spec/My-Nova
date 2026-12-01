export default function BrandLogo({ subtitle }) {
  return (
    <div
      className="brand-logo"
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        direction: "rtl",
        gap: "10px",
        width: "fit-content",
      }}
    >
      <div
        className="brand-logo__icon"
        style={{
          width: "42px",
          height: "42px",
          minWidth: "42px",
          backgroundColor: "#f5bd32",
          borderRadius: "12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "22px",
          fontWeight: "bold",
          order: 0,
        }}
      >
        س
      </div>

      <div
        className="brand-logo__text"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          textAlign: "right",
          gap: "3px",
          order: 1,
        }}
      >
       <strong style={{ fontSize: "16px" }}>سوق العلامات</strong>
<span style={{ fontSize: "15px" }}>{subtitle}</span>
      </div>
    </div>
  );
}