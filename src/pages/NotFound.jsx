import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>Page not found</h1>
      <p>This page doesn't exist or has moved.</p>
      <Link to="/">Back to home</Link>
    </main>
  );
}
