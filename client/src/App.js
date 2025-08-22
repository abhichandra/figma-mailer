import React, { useState } from "react";

function App() {
  const [figmaUrl, setFigmaUrl] = useState("");
  const [jsonFile, setJsonFile] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [htmlOutput, setHtmlOutput] = useState("");

  // ✅ Handle Figma URL
  const handleConvert = async () => {
    const res = await fetch("http://localhost:5000/convert", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: figmaUrl }),
    });
    const data = await res.json();
    setHtmlOutput(data.html);
  };

  // ✅ Handle Upload JSON + Image
  const handleUpload = async () => {
    const formData = new FormData();
    if (jsonFile) formData.append("json", jsonFile);
    if (imageFile) formData.append("image", imageFile);

    const res = await fetch("http://localhost:5000/upload", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    setHtmlOutput(data.html);
  };

  return (
    <div>
      <h2>Kombai Clone – Figma → Mailer HTML</h2>

      {/* Option A: Convert from URL */}
      <input
        type="text"
        placeholder="Paste Figma URL"
        value={figmaUrl}
        onChange={(e) => setFigmaUrl(e.target.value)}
      />
      <button onClick={handleConvert}>Convert from URL</button>

      <hr />

      {/* Option B: Upload JSON + Image */}
      <input type="file" onChange={(e) => setJsonFile(e.target.files[0])} />
      <input type="file" onChange={(e) => setImageFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload JSON + Image</button>

      <hr />

      {/* Output HTML Preview */}
      <h3>Generated HTML:</h3>
      <textarea
        rows="15"
        cols="100"
        value={htmlOutput}
        readOnly
      ></textarea>

      <h3>Live Preview:</h3>
      <div dangerouslySetInnerHTML={{ __html: htmlOutput }} />
    </div>
  );
}

export default App;
