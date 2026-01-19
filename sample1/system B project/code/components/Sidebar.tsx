const Sidebar: React.FC = () => {
  return (
    <aside className="sidebar">
      <nav>
        <ul>
          <li>Overview</li>
          <li>Profile</li>
          <li className="active">Company</li>
          <li>Addresses</li>
          <li>Orders</li>
          <li>Log out</li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
