import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../utils/api";

export default function Chat() {
  const { swapId } = useParams();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  async function load() {
    const { data } = await api.get("/chat/" + swapId);
    setMessages(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function send() {
    if (!text.trim()) return;

    await api.post("/chat/" + swapId, { text });

    setText("");
    load();
  }

  return (
    <main className="container py-5">
      <h1 className="fw-bold">Negotiation Chat</h1>

      <div className="chat-box my-4">
        {messages.map((msg) => (
          <div className="message-bubble" key={msg._id}>
            <strong>{msg.sender?.name}:</strong> {msg.text}
          </div>
        ))}
      </div>

      <div className="input-group">
        <input
          className="form-control"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type message..."
        />

        <button className="btn btn-success" onClick={send}>
          Send
        </button>
      </div>
    </main>
  );
}