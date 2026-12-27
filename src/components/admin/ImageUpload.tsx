import { useId, useState } from "react";
import type { ChangeEvent } from "react";

type ImageUploadProps = {
    label: string;
    onUpload: (url: string) => void;
};

const API_URL = import.meta.env.VITE_API_URL;

export default function ImageUpload({
                                        label,
                                        onUpload,
                                    }: ImageUploadProps) {
    const [preview, setPreview] = useState<string>("");
    const [error, setError] = useState("");
    const inputId = useId();

    const handleFile = async (
        e: ChangeEvent<HTMLInputElement>
    ) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setError("");
        if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
            setError("Format non supporté : utilise une image PNG, JPG ou WebP.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch(
            `${API_URL}/admin/uploads`,
            {
                method: "POST",
                headers: {
                    Authorization:
                        "Bearer " +
                        localStorage.getItem("token"),
                },
                body: formData,
            }
        );

        if (!res.ok) {
            setError(`Échec de l'upload (erreur ${res.status}).`);
            return;
        }

        const data = await res.json();

        const relativeUrl = data.url;

        setPreview(relativeUrl.startsWith("http") ? relativeUrl : `${API_URL}${relativeUrl}`);

        onUpload(relativeUrl);
    };

    return (
        <div style={{ marginBottom: "15px" }}>
            <label htmlFor={inputId}>{label}</label>

            <input
                id={inputId}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleFile}
            />

            {error && <p style={{ color: "#ff6b6b" }}>{error}</p>}

            {preview && (
                <img
                    src={preview}
                    alt="preview"
                    style={{
                        width: "120px",
                        marginTop: "10px",
                        borderRadius: "5px",
                    }}
                />
            )}
        </div>
    );
}