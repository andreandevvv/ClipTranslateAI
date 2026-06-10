import { useState } from "react";

function App() {
  const [videoName, setVideoName] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      setVideoName(file.name);
    }
  };

  const generateSubtitle = () => {
    setLoading(true);

    setTimeout(() => {
      setSubtitle(
        "Halo semuanya, ini adalah contoh subtitle yang nantinya akan dibuat oleh AI."
      );

      setLoading(false);
    }, 2000);
  };

  const copySubtitle = () => {
    navigator.clipboard.writeText(subtitle);
    alert("Subtitle berhasil disalin!");
  };

  const downloadSubtitle = () => {
    const element = document.createElement("a");

    const file = new Blob([subtitle], {
      type: "text/plain",
    });

    element.href = URL.createObjectURL(file);
    element.download = "subtitle.srt";

    document.body.appendChild(element);
    element.click();

    document.body.removeChild(element);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f7fb",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          width: "700px",
          background: "white",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        }}
      >
        <h1 style={{ textAlign: "center" }}>🎬 ClipTranslate AI</h1>

        <p style={{ textAlign: "center", color: "gray" }}>
          Upload video dan buat subtitle otomatis
        </p>

        <div
          style={{
            border: "2px dashed #ccc",
            padding: "30px",
            textAlign: "center",
            borderRadius: "12px",
          }}
        >
          <input type="file" onChange={handleFileChange} />
        </div>

        <br />

        {videoName && (
          <div
            style={{
              background: "#eef4ff",
              padding: "15px",
              borderRadius: "10px",
            }}
          >
            📁 {videoName}
          </div>
        )}

        <br />

        <button
          onClick={generateSubtitle}
          style={{
            width: "100%",
            padding: "15px",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          {loading ? "Generating..." : "Generate Subtitle"}
        </button>

        {subtitle && (
          <>
            <br />
            <br />

            <div
              style={{
                background: "#fafafa",
                border: "1px solid #ddd",
                borderRadius: "12px",
                padding: "20px",
              }}
            >
              <h3>📝 Hasil Subtitle</h3>

              <p>{subtitle}</p>

              <button
                onClick={copySubtitle}
                style={{
                  marginRight: "10px",
                  padding: "10px 15px",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                📋 Copy Subtitle
              </button>

              <button
                onClick={downloadSubtitle}
                style={{
                  padding: "10px 15px",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                ⬇️ Download SRT
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;