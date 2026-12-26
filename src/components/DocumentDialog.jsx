import React, { useState } from "react";
import { createPortal } from "react-dom";
import { useEscape } from "../hooks/useEscape";
import { downloadDocument } from "../lib/documentText";
import "../styles/ClientVault.css"; // shared modal styles

export default function DocumentDialog({ document: doc, editing, onEdit, onSave, onClose }) {
  const [text, setText] = useState(doc.content);

  const close = () => {
    if (editing && text !== doc.content && !window.confirm("Discard your changes?")) return;
    onClose();
  };
  useEscape(true, close);

  return createPortal(
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={doc.title} onClick={close}>
      <div className="modal wide-modal centered-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{doc.title} - {doc.client}</h3>
          <button className="close" aria-label="Close" onClick={close}>×</button>
        </div>
        <div className="modal-body">
          {editing ? (
            <textarea className="document-dialog-editor" aria-label="Document text" value={text} onChange={(e) => setText(e.target.value)} autoFocus />
          ) : (
            <p className="document-dialog-text">{doc.content}</p>
          )}
        </div>
        <div className="modal-footer">
          <div className="document-dialog-actions">
            {editing ? (
              <>
                <button onClick={close}>Cancel</button>
                <button className="primary" onClick={() => onSave(text)}>Save changes</button>
              </>
            ) : (
              <>
                <button onClick={onEdit}>Edit</button>
                <button className="primary" onClick={() => downloadDocument(doc)}>Download</button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>,
    window.document.body
  );
}
