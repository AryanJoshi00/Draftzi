// Profession-specific document types
export const getDocTypesByProfession = (profession) => {
  if (profession === "lawyer") {
    return [
      // Legal Documents
      { name: "Power of Attorney", icon: "⚖️", color: "#10B981" },
      { name: "Lease Agreement", icon: "🏠", color: "#3B82F6" },
      { name: "Legal Notice", icon: "📋", color: "#EF4444" },
      { name: "Settlement Agreement", icon: "🤝", color: "#8B5CF6" },
      { name: "Vakalatnama", icon: "📜", color: "#F59E0B" },
      { name: "Sale Agreement", icon: "📄", color: "#06B6D4" },
      { name: "Partition / Gift Deed", icon: "🎁", color: "#EC4899" },
      
      // Business Documents
      { name: "NDA", icon: "🔒", color: "#6B7280" },
      { name: "Vendor/Freelance Agreement", icon: "💼", color: "#10B981" },
      { name: "Service Agreement", icon: "🔧", color: "#3B82F6" },
      { name: "Shareholder Agreement", icon: "👥", color: "#8B5CF6" },
      { name: "MoU", icon: "📝", color: "#F59E0B" },
      { name: "Employment Agreement", icon: "💼", color: "#06B6D4" },
      { name: "Founder Agreement", icon: "🚀", color: "#EC4899" },
      { name: "Term Sheet", icon: "📊", color: "#6B7280" },
      
      // Criminal Documents
      { name: "Bail Bond", icon: "🔓", color: "#10B981" },
      { name: "Criminal Complaint", icon: "⚖️", color: "#EF4444" },
      { name: "Affidavit - Identity/Incident", icon: "📋", color: "#3B82F6" },
      { name: "Section 41 A Notice Reply", icon: "📄", color: "#8B5CF6" },
      { name: "Section 200CrPC (PCF)", icon: "⚖️", color: "#F59E0B" },
    ];
  }
  
  if (profession === "Chartered Accountant" || profession === "Company Secretary") {
    return [
      // Corporate Documents
      { name: "Minutes of BM", icon: "📝", color: "#10B981" },
      { name: "MBP - 1", icon: "📊", color: "#3B82F6" },
      { name: "DIR - 8", icon: "📋", color: "#8B5CF6" },
      { name: "Shareholder Resolution", icon: "👥", color: "#F59E0B" },
      { name: "General Business Board Resolution", icon: "🏢", color: "#06B6D4" },
      { name: "MoA/AoA", icon: "📜", color: "#EC4899" },
      { name: "Reply to GST/Legal Notices", icon: "📄", color: "#6B7280" },
      { name: "NDA", icon: "🔒", color: "#10B981" },
      { name: "GST File", icon: "📁", color: "#3B82F6" },
      { name: "Registers (MGT-7, DIR-12, ADT-1)", icon: "📚", color: "#8B5CF6" },
    ];
  }
  
  if (profession === "HR manager") {
    return [
      // HR Documents
      { name: "Offer Letter", icon: "📧", color: "#10B981" },
      { name: "Employment Letter", icon: "💼", color: "#3B82F6" },
      { name: "NDA", icon: "🔒", color: "#8B5CF6" },
      { name: "Confirmation Letter", icon: "✅", color: "#F59E0B" },
      { name: "Exit/Termination Letter", icon: "🚪", color: "#EF4444" },
      { name: "Salary Increment Letter", icon: "💰", color: "#06B6D4" },
      { name: "Joining/Application Letter", icon: "📝", color: "#EC4899" },
      { name: "Performance Appraisal Form", icon: "📊", color: "#6B7280" },
      { name: "Warning Letter", icon: "⚠️", color: "#F59E0B" },
    ];
  }
  
  // Default documents for unknown professions
  return [
  { name: "Rent Agreement", icon: "🏠", color: "#10B981" },
  { name: "NDA", icon: "🔒", color: "#EF4444" },
  { name: "Sale Deed", icon: "📄", color: "#8B5CF6" },
  { name: "Employment Contract", icon: "💼", color: "#06B6D4" },
];
};
