import React, { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaPlus, FaSearch, FaFileAlt, FaCalendarAlt, FaExclamationTriangle, FaEdit, FaChevronLeft, FaChevronRight, FaCircle } from "react-icons/fa";
import "../styles/ComplianceCalendar.css";
import { createPortal } from "react-dom";
import { useEscape } from "../hooks/useEscape";
import { loadClients, loadDeadlines, saveDeadlines } from "../lib/store";
import { parseLocalDate, toISODate } from "../lib/dates";
import { pressable } from "../lib/pressable";

// Kept outside the page component so choosing a day does not reset the month
const CalendarView = ({ events = [], onDateClick, selectedDate: externallySelectedDate }) => {
  const [currentDate, setCurrentDate] = useState(externallySelectedDate || new Date());
  const [animateKey, setAnimateKey] = useState(0);

  // Follow the selection when it moves to another month (e.g. after adding a deadline)
  useEffect(() => { if (externallySelectedDate) setCurrentDate(externallySelectedDate); }, [externallySelectedDate]);


  useEffect(() => { setAnimateKey((k) => k + 1); }, [currentDate]);

  const navigateMonth = (direction) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1));
  };

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    const days = [];
    for (let i = 0; i < startingDayOfWeek; i++) days.push(null);
    for (let day = 1; day <= daysInMonth; day++) days.push(new Date(year, month, day));
    return days;
  };

  const getEventsForDate = (date) => {
    if (!date) return [];
    return events.filter(
      (event) =>
        event.date.getDate() === date.getDate() &&
        event.date.getMonth() === date.getMonth() &&
        event.date.getFullYear() === date.getFullYear()
    );
  };

  const isToday = (date) => {
    if (!date) return false;
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const formatMonth = (date) =>
    date.toLocaleDateString("en-US", { year: "numeric", month: "long" });

  const days = getDaysInMonth(currentDate);
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const isSameDay = (a, b) => {
    if (!a || !b) return false;
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  };

  return (
    <div className="calendar-component">
      <div className="calendar-header">
        <button className="nav-btn nav-arrow" aria-label="Previous month" onClick={() => navigateMonth(-1)}>
          <FaChevronLeft />
        </button>
        <h2 className="current-month month-navigation">{formatMonth(currentDate)}</h2>
        <button className="nav-btn nav-arrow" aria-label="Next month" onClick={() => navigateMonth(1)}>
          <FaChevronRight />
        </button>
      </div>
      <div className="calendar-grid month-change" key={animateKey}>
        <div className="day-names">
          {dayNames.map((day) => (
            <div key={day} className="day-name">{day}</div>
          ))}
        </div>
        <div className="calendar-days">
          {days.map((day, index) => {
            const dayEvents = getEventsForDate(day);
            const isSelected = isSameDay(day, externallySelectedDate);
            return (
              <div
                key={index}
                className={`calendar-day ${!day ? "empty" : ""} ${isToday(day) ? "today" : ""} ${isSelected ? "selected" : ""}`}
                {...(day ? {
                  ...pressable(() => onDateClick(day)),
                  "aria-pressed": isSelected,
                  "aria-label": `${day.toDateString()}, ${dayEvents.length} deadline${dayEvents.length === 1 ? "" : "s"}`,
                } : {})}
              >
                {day && (
                  <>
                    <span className="day-number">{day.getDate()}</span>
                    <div className="day-events">
                      {dayEvents.slice(0, 3).map((event) => (
                        <div
                          key={event.id}
                          className="event-indicator"
                          style={{ backgroundColor: event.priority === "high" ? "#dc2626" : event.priority === "medium" ? "#f59e0b" : "#10b981" }}
                          title={event.title}
                        />
                      ))}
                      {dayEvents.length > 3 && (
                        <div className="more-events">+{dayEvents.length - 3}</div>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <div className="calendar-legend">
        <div className="legend-item"><FaCircle style={{ color: "#dc2626" }} /><span>High</span></div>
        <div className="legend-item"><FaCircle style={{ color: "#f59e0b" }} /><span>Medium</span></div>
        <div className="legend-item"><FaCircle style={{ color: "#10b981" }} /><span>Low</span></div>
      </div>
    </div>
  );
};

export default function ComplianceCalendar() {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingDeadline, setEditingDeadline] = useState(null);
  const [clientQuery, setClientQuery] = useState("");
  const [selectedClient, setSelectedClient] = useState(null);
  const [deadlineForm, setDeadlineForm] = useState({
    type: "",
    dueDate: "",
    priority: "medium",
    description: "",
  });

  const handleBackToDashboard = () => {
    navigate("/dashboard");
  };
  const [clients] = useState(() => loadClients().map((client) => client.name));
  const [deadlines, setDeadlines] = useState(loadDeadlines);

  useEffect(() => {
    saveDeadlines(deadlines);
  }, [deadlines]);

  const formatDDMMYYYY = (date) => {
    if (!date) return "";
    const dd = String(date.getDate()).padStart(2, "0");
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const yyyy = date.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  };

  const events = useMemo(() => deadlines.map(d => ({
    id: d.id,
    title: `${d.type} - ${d.client}`,
    date: parseLocalDate(d.date),
    priority: d.priority,
    type: "deadline",
  })), [deadlines]);

  const handleDateClick = (date) => {
    setSelectedDate(date);
  };

  const openAdd = () => {
    setIsAddOpen(true);
    setIsEditOpen(false);
    setEditingDeadline(null);
    setSelectedClient(null);
    setClientQuery("");
    setDeadlineForm({ type: "", dueDate: "", priority: "medium", description: "" });
  };

  const openEdit = (deadline) => {
    setEditingDeadline(deadline);
    setIsEditOpen(true);
    setIsAddOpen(false);
    setSelectedClient(deadline.client);
    setDeadlineForm({
      type: deadline.type,
      dueDate: deadline.date,
      priority: deadline.priority,
      description: deadline.description || "",
    });
  };

  const closeAdd = () => {
    setIsAddOpen(false);
    setIsEditOpen(false);
    setEditingDeadline(null);
  };

  useEscape(isAddOpen || isEditOpen, closeAdd);

  const filteredClients = useMemo(() => {
    const q = clientQuery.trim().toLowerCase();
    return clients.filter(c => c.toLowerCase().includes(q));
  }, [clientQuery, clients]);

  const selectedDateISO = selectedDate ? toISODate(selectedDate) : null;
  const selectedDateDeadlines = useMemo(() => deadlines.filter(d => d.date === selectedDateISO), [deadlines, selectedDateISO]);

  return (
    <div className="standard-page-container">
      <div className="standard-content-container centered">
        {/* Header */}
        <div className="page-header">
          <button className="back-btn" onClick={handleBackToDashboard}>
            <FaArrowLeft />
            Back to Dashboard
          </button>
          <h1 className="page-title">Compliance Calendar</h1>
          <p className="page-subtitle">
            Track and manage all compliance deadlines
          </p>
        </div>

        {/* Split layout */}
        <div className="calendar-split">
          <div className="split-left">
            <CalendarView events={events} onDateClick={handleDateClick} selectedDate={selectedDate} />
          </div>
          <div className="split-right">
            <div className="right-header">
              <button className="add-deadline-btn" onClick={openAdd}>
                <FaPlus />
                Add Deadline for Client
              </button>
            </div>
            <h3 className="list-title date-title">{selectedDate ? formatDDMMYYYY(selectedDate) : "Select a date"}</h3>
            <div className="deadlines-list">
              {selectedDate ? (
                selectedDateDeadlines.length ? (
                  selectedDateDeadlines.map(item => (
                    <div 
                      key={item.id} 
                      className={`deadline-item ${item.priority}`}
                      {...pressable(() => openEdit(item))}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="deadline-item-header">
                        <span className="deadline-badge" data-priority={item.priority}>
                          {item.priority}
                        </span>
                        <span className="deadline-type">{item.type}</span>
                      </div>
                      <div className="deadline-item-body">
                        <div className="deadline-client">{item.client}</div>
                        <div className="deadline-desc">{item.description}</div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="empty-state">No deadlines for this date.</div>
                )
              ) : (
                <div className="empty-state">Pick a date on the calendar to view details.</div>
              )}
            </div>
          </div>
        </div>

        {/* Add/Edit Deadline Modal */}
        {(isAddOpen || isEditOpen) && createPortal(
          <div className="modal-overlay" role="dialog" aria-modal="true" onClick={closeAdd}>
            <div className="modal wide-modal centered-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>{isEditOpen ? 'Edit Deadline' : 'Add Deadline'}</h3>
                <button className="close" aria-label="Close" onClick={closeAdd}>×</button>
              </div>
              <div className="modal-body">
                {!selectedClient ? (
                  <div className="form-list">
                    <label>
                      <span className="form-label">Search Client</span>
                      <div className="input-with-icon">
                        <FaSearch className="field-icon" />
                        <input
                          type="text"
                          className="search-input"
                          value={clientQuery}
                          onChange={(e) => setClientQuery(e.target.value)}
                          placeholder="Type to search..."
                        />
                      </div>
                    </label>
                    <div className="client-results">
                      {filteredClients.map((c) => (
                        <button key={c} className="client-result" onClick={() => setSelectedClient(c)}>
                          {c}
                        </button>
                      ))}
                      {filteredClients.length === 0 && (
                        <div className="empty-state">No matches</div>
                      )}
                    </div>
                  </div>
                ) : (
                  <form className="form-list" onSubmit={(e) => {
                    e.preventDefault();
                    if (isEditOpen && editingDeadline) {
                      // Update existing deadline
                      setDeadlines(prev => prev.map(d => 
                        d.id === editingDeadline.id 
                          ? {
                              ...d,
                              client: selectedClient,
                              type: deadlineForm.type || "",
                              date: deadlineForm.dueDate,
                              priority: deadlineForm.priority,
                              description: deadlineForm.description || "",
                            }
                          : d
                      ));
                      setSelectedDate(parseLocalDate(deadlineForm.dueDate));
                    } else {
                      // Add new deadline
                      const newItem = {
                        id: deadlines.length ? Math.max(...deadlines.map(d => d.id)) + 1 : 1,
                        client: selectedClient,
                        type: deadlineForm.type || "",
                        date: deadlineForm.dueDate,
                        priority: deadlineForm.priority,
                        description: deadlineForm.description || "",
                      };
                      setDeadlines(prev => [...prev, newItem]);
                      // Select the due date to show new item immediately
                      const parsed = parseLocalDate(newItem.date);
                      setSelectedDate(parsed);
                    }
                    closeAdd();
                  }}>
                    <div className="selected-client-box">Client: <strong>{selectedClient}</strong></div>
                    <label>
                      <span className="form-label">Deadline Type</span>
                      <div className="input-with-icon">
                        <FaFileAlt className="field-icon" />
                        <input type="text" value={deadlineForm.type} onChange={(e) => setDeadlineForm({ ...deadlineForm, type: e.target.value })} required />
                      </div>
                    </label>
                    <label>
                      <span className="form-label">Due Date</span>
                      <div className="input-with-icon">
                        <FaCalendarAlt className="field-icon" />
                        <input type="date" value={deadlineForm.dueDate} onChange={(e) => setDeadlineForm({ ...deadlineForm, dueDate: e.target.value })} required />
                      </div>
                    </label>
                    <label>
                      <span className="form-label">Priority</span>
                      <div className="input-with-icon">
                        <FaExclamationTriangle className="field-icon" />
                        <select value={deadlineForm.priority} onChange={(e) => setDeadlineForm({ ...deadlineForm, priority: e.target.value })}>
                          <option value="high">High</option>
                          <option value="medium">Medium</option>
                          <option value="low">Low</option>
                        </select>
                      </div>
                    </label>
                    <label className="full">
                      <span className="form-label">Description (optional)</span>
                      <div className="input-with-icon textarea">
                        <FaEdit className="field-icon" />
                        <textarea rows="3" value={deadlineForm.description} onChange={(e) => setDeadlineForm({ ...deadlineForm, description: e.target.value })} />
                      </div>
                    </label>
                    <div className="modal-footer">
                      {isEditOpen ? (
                        <button type="button" className="action-btn delete-btn" onClick={() => {
                          if (window.confirm(`Delete the ${editingDeadline.type} deadline for ${editingDeadline.client}?`)) {
                            setDeadlines(prev => prev.filter(d => d.id !== editingDeadline.id));
                            closeAdd();
                          }
                        }}>Delete</button>
                      ) : <div></div>}
                      <div className="modal-footer-right">
                        <button type="button" className="action-btn secondary" onClick={() => {
                          if (isEditOpen) {
                            closeAdd();
                          } else {
                            setSelectedClient(null);
                          }
                        }}>{isEditOpen ? 'Cancel' : 'Back'}</button>
                        <button type="submit" className="action-btn primary">{isEditOpen ? 'Update Deadline' : 'Save Deadline'}</button>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
      </div>
    </div>
  );
}
