import { useState } from "react";

type Constellation = {
    level: number;
    name: string;
    description: string;
};

type Props = {
    constellations: Constellation[];
};

export default function ConstellationSelector({ constellations }: Props) {
    const [selected, setSelected] = useState(0);

    if (!constellations || constellations.length === 0) {
        return (
            <div style={{ padding: "10px", opacity: 0.7 }}>
                Aucune constellation disponible.
            </div>
        );
    }

    const c = constellations[selected];


    return (
        <div>
            <div
                style={{
                    display: "flex",
                    gap: "12px",
                    justifyContent: "center",
                    marginBottom: "20px"
                }}
            >
                {constellations.map((cons, i) => (
                    <div
                        key={i}
                        onClick={() => setSelected(i)}
                        style={{
                            width: "60px",
                            height: "60px",
                            borderRadius: "50%",
                            overflow: "hidden",
                            border: selected === i ? "3px solid #facc15" : "2px solid #334155",
                            cursor: "pointer",
                            transition: "0.2s",
                            background: "#1e293b",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                        }}
                    >
                        <span style={{ fontWeight: 700 }}>C{cons.level}</span>
                    </div>
                ))}
            </div>

            <div
                style={{
                    background: "#0f172a",
                    padding: "15px",
                    borderRadius: "12px",
                    border: "1px solid #334155"
                }}
            >
                <h3 style={{ margin: "5px 0" }}>
                    C{c.level} — {c.name}
                </h3>

                <p style={{ margin: 0, lineHeight: "1.4" }}>
                    {c.description}
                </p>
            </div>
        </div>
    );
}