import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");
  const [url, setUrl] = useState("");

  const submit = async () => {
    const res = await fetch("/api/pastes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: text })
    });
    const data = await res.json();
    setUrl(data.url);
  };

  return (
    <div style={{ padding: 20 }}>
      <textarea onChange={e => setText(e.target.value)} />
      <br />
      <button onClick={submit}>Create Paste</button>
      {url && <p>{url}</p>}
    </div>
  );
}
