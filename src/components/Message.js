import React from "react";
import "./css-files/Message.css";

export default function Message({ loading, error }) {
  if (loading) return <p className="message-loading">Loading...</p>;

  if (error) return <p className="message-error">{error}</p>;

  return null;
}
