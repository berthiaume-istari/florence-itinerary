import { useState } from "react";
import { days, typeLabels, filterOptions, filterKeys } from "../data/itinerary";

export default function FlorenceGuide() {
  const [activeDay, setActiveDay] = useState(0);
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState({});

  const day = days[activeDay];
  const filterKey = filterKeys[filter];
  const filtered = filterKey ? day.items.filter((i) => i.type === filterKey) : day.items;

  const toggle = (i) =>
    setExpanded((e) => ({ ...e, [activeDay + "-" + i]: !e[activeDay + "-" + i] }));

  return (
    <div
      style={{
        fontFamily: "var(--font-sans)",
        color: "var(--color-text-primary)",
        maxWidth: 700,
        margin: "0 auto",
        padding: "1rem 0",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 20, fontWeight: 500, marginBottom: 2 }}>
          Florence — July 17–22, 2026
        </div>
        <div style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>
          Arrive Thu late night · Fri settle-in · Sat–Tue full days · Wed afternoon departure ·
          Santa Croce/Oltrarno base
        </div>
      </div>

      {/* Day tabs */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
        {days.map((d, i) => (
          <button
            key={i}
            onClick={() => setActiveDay(i)}
            style={{
              padding: "6px 12px",
              borderRadius: 20,
              fontSize: 12,
              fontWeight: 500,
              cursor: "pointer",
              border: "none",
              background: activeDay === i ? d.color : "var(--color-background-secondary)",
              color: activeDay === i ? "#fff" : "var(--color-text-secondary)",
              transition: "all 0.15s",
            }}
          >
            {d.label}
          </button>
        ))}
      </div>

      {/* Day header */}
      <div
        style={{
          background: day.light,
          borderRadius: 12,
          padding: "14px 18px",
          marginBottom: 14,
          borderLeft: `4px solid ${day.color}`,
        }}
      >
        <div
          style={{
            fontSize: 11,
            fontWeight: 500,
            color: day.color,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            marginBottom: 2,
          }}
        >
          Day {day.day}
        </div>
        <div style={{ fontSize: 18, fontWeight: 500, color: "var(--color-text-primary)" }}>
          {day.theme}
        </div>
      </div>

      {/* Filter pills */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
        {filterOptions.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: "4px 10px",
              borderRadius: 12,
              fontSize: 11,
              cursor: "pointer",
              fontWeight: 400,
              border: "1px solid var(--color-border-tertiary)",
              background:
                filter === f ? "var(--color-text-primary)" : "var(--color-background-secondary)",
              color:
                filter === f
                  ? "var(--color-background-primary)"
                  : "var(--color-text-secondary)",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Activity list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {filtered.length === 0 && (
          <div style={{ color: "var(--color-text-secondary)", fontSize: 13, padding: "20px 0" }}>
            No items match this filter for today.
          </div>
        )}
        {filtered.map((item, i) => {
          const typeInfo = typeLabels[item.type] || {};
          const isOpen = expanded[activeDay + "-" + i];
          return (
            <div
              key={i}
              style={{
                background: "var(--color-background-secondary)",
                borderRadius: 10,
                overflow: "hidden",
                border: "1px solid var(--color-border-tertiary)",
              }}
            >
              <div
                onClick={() => toggle(i)}
                style={{
                  padding: "12px 14px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 10,
                }}
              >
                <span style={{ fontSize: 18, lineHeight: 1.4, flexShrink: 0 }}>{item.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      flexWrap: "wrap",
                      marginBottom: 3,
                    }}
                  >
                    <span style={{ fontSize: 14, fontWeight: 500 }}>{item.title}</span>
                    <span
                      style={{
                        fontSize: 11,
                        background: typeInfo.bg,
                        color: typeInfo.color,
                        padding: "2px 7px",
                        borderRadius: 8,
                        fontWeight: 400,
                        flexShrink: 0,
                      }}
                    >
                      {typeInfo.label}
                    </span>
                  </div>
                  <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>
                    {item.time}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: 12,
                    color: "var(--color-text-tertiary)",
                    flexShrink: 0,
                    marginTop: 4,
                  }}
                >
                  {isOpen ? "▲" : "▼"}
                </span>
              </div>

              {isOpen && (
                <div
                  style={{
                    borderTop: "1px solid var(--color-border-tertiary)",
                    padding: "10px 14px 12px 44px",
                  }}
                >
                  <p
                    style={{
                      margin: "0 0 10px",
                      fontSize: 13,
                      lineHeight: 1.6,
                      color: "var(--color-text-secondary)",
                    }}
                  >
                    {item.note}
                  </p>
                  {item.book && (
                    <a
                      href={item.book}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-block",
                        fontSize: 12,
                        padding: "5px 12px",
                        borderRadius: 7,
                        background: day.color,
                        color: "#fff",
                        textDecoration: "none",
                        fontWeight: 400,
                      }}
                    >
                      Book / more info →
                    </a>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div
        style={{
          marginTop: 20,
          padding: "12px 14px",
          background: "var(--color-background-secondary)",
          borderRadius: 10,
          border: "1px solid var(--color-border-tertiary)",
        }}
      >
        <div
          style={{ fontSize: 12, fontWeight: 500, marginBottom: 8, color: "var(--color-text-secondary)" }}
        >
          Legend
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 12px" }}>
          {Object.entries(typeLabels).map(([k, v]) => (
            <span
              key={k}
              style={{ fontSize: 11, background: v.bg, color: v.color, padding: "2px 8px", borderRadius: 8 }}
            >
              {v.label}
            </span>
          ))}
        </div>
      </div>

      {/* Footer tip */}
      <div style={{ marginTop: 12, fontSize: 11, color: "var(--color-text-tertiary)", lineHeight: 1.6 }}>
        Tip: book Duomo, Accademia &amp; Uffizi ASAP — July slots fill fast. Cooking class and
        Chianti tour also sell out weeks ahead. Sunday is intentionally the day trip since Florence
        museums have reduced hours.
      </div>
    </div>
  );
}
