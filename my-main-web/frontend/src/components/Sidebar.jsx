const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: "▦" },
  { id: "create", label: "Create Transaction", icon: "+" },
  { id: "modify", label: "Modify Transaction", icon: "✎" },
  { id: "view", label: "View Transactions", icon: "☷" }
];

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-icon">◆</span>
        <span>Transaction Hub</span>
      </div>

      <div className="menu-heading">WORKSPACE</div>

      {menuItems.map((item) => (
        <button
          key={item.id}
          className={`menu-item ${
            activePage === item.id ? "active" : ""
          }`}
          onClick={() => onNavigate(item.id)}
        >
          <span className="menu-icon">{item.icon}</span>
          {item.label}
        </button>
      ))}

      <div className="sidebar-footer">
        <div className="user-avatar">SK</div>
        <div>
          <strong>Admin User</strong>
          <small>Administrator</small>
        </div>
      </div>
    </aside>
  );
}