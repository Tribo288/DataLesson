const assets = [
  { name: "Node locked", src: "/assets/map/node-locked.svg" },
  { name: "Node active", src: "/assets/map/node-active.svg" },
  { name: "Node completed", src: "/assets/map/node-completed.svg" },
  { name: "Node chest", src: "/assets/map/node-chest.svg" },
  { name: "Coin", src: "/assets/icons/coin.svg" },
  { name: "XP star", src: "/assets/icons/xp-star.svg" },
  { name: "Streak flame", src: "/assets/icons/streak-flame.svg" },
  { name: "Heart", src: "/assets/icons/heart.svg" },
  { name: "Starter badge", src: "/assets/badges/badge-starter.svg" },
  { name: "7-day streak badge", src: "/assets/badges/badge-streak-7.svg" },
  { name: "Max house badge", src: "/assets/badges/badge-house-max.svg" },
] as const;

const panelStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
  gap: "18px",
  padding: "24px",
  borderRadius: "24px",
} as const;

const itemStyle = {
  display: "grid",
  justifyItems: "center",
  gap: "10px",
  padding: "18px",
  borderRadius: "18px",
  border: "1px solid rgba(59, 59, 59, 0.12)",
} as const;

export default function AssetPreview() {
  return (
    <section
      style={{
        maxWidth: "1080px",
        margin: "0 auto",
        padding: "32px",
        color: "#3B3B3B",
        fontFamily:
          'ui-rounded, "Nunito", "Avenir Next", system-ui, sans-serif',
      }}
    >
      <h1 style={{ margin: "0 0 8px", fontSize: "30px", lineHeight: 1.2 }}>
        Asset preview
      </h1>
      <p style={{ margin: "0 0 28px", color: "#595959" }}>
        Compare every SVG on light and dark surfaces.
      </p>

      {[
        { label: "Light surface", background: "#F7F7F2" },
        { label: "Dark surface", background: "#252525" },
      ].map((surface) => (
        <div key={surface.label} style={{ marginBottom: "28px" }}>
          <h2
            style={{
              margin: "0 0 12px",
              fontSize: "16px",
              fontWeight: 700,
              color: "#3B3B3B",
            }}
          >
            {surface.label}
          </h2>
          <div
            style={{
              ...panelStyle,
              background: surface.background,
              boxShadow:
                "0 18px 45px rgba(59, 59, 59, 0.12), inset 0 0 0 1px rgba(59, 59, 59, 0.08)",
            }}
          >
            {assets.map((asset) => (
              <div
                key={asset.src}
                style={{
                  ...itemStyle,
                  background:
                    surface.label === "Light surface"
                      ? "#FFFFFF"
                      : "rgba(255, 255, 255, 0.08)",
                  borderColor:
                    surface.label === "Light surface"
                      ? "rgba(59, 59, 59, 0.12)"
                      : "rgba(255, 255, 255, 0.16)",
                }}
              >
                <img
                  src={asset.src}
                  alt={asset.name}
                  width={64}
                  height={64}
                  style={{ width: "64px", height: "64px" }}
                />
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    color:
                      surface.label === "Light surface"
                        ? "#3B3B3B"
                        : "#FFFFFF",
                  }}
                >
                  {asset.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
