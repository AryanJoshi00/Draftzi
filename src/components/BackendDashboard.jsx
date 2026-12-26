import React, { useState } from "react";
import { FaUser, FaFileAlt, FaDatabase } from "react-icons/fa";
import AddClientDialog from "./AddClientDialog";
import AddDocumentDialog from "./AddDocumentDialog";
import SampleDataDialog from "./SampleDataDialog";
import "../styles/Dialog.css";
import "../styles/DashboardBackend.css";

// Database actions for the dashboard. Loaded only when Supabase is configured,
// so its styles never affect the demo site.
export default function BackendDashboard({ data, addClient, addDocument, addSampleData }) {
  const [dialog, setDialog] = useState(null);
  const [busy, setBusy] = useState(false);

  const run = async (action) => {
    setBusy(true);
    const result = await action();
    setBusy(false);
    return result;
  };
  const close = () => setDialog(null);

  return (
    <>
      <div className="quick-actions-section">
        <h3>Quick Actions</h3>
        <div className="action-buttons">
          <button className="action-btn primary" onClick={() => setDialog("client")}>
            <FaUser className="btn-icon" />
            Add Client
          </button>
          <button className="action-btn primary" onClick={() => setDialog("document")}>
            <FaFileAlt className="btn-icon" />
            Add Document
          </button>
          <button className="action-btn secondary" onClick={() => setDialog("sample")}>
            <FaDatabase className="btn-icon" />
            Add Sample Data
          </button>
        </div>
      </div>

      <AddClientDialog isOpen={dialog === "client"} onClose={close} loading={busy}
        onAdd={(client) => run(() => addClient(client))} />
      <AddDocumentDialog isOpen={dialog === "document"} onClose={close} loading={busy}
        onAdd={(doc) => run(() => addDocument(doc))} clients={data.clients} />
      <SampleDataDialog isOpen={dialog === "sample"} onClose={close} loading={busy}
        onAddSampleData={() => run(addSampleData)} />
    </>
  );
}
