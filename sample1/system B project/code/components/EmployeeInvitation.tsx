const EmployeeInvitation: React.FC = () => {
  return (
    <div className="employee-invitation">
      <h3>Employees</h3>
      <div className="invitation-section">
        <h4>Invite Employees</h4>
        <div className="form-row">
          <div className="form-group">
            <label>Name</label>
            <div className="name-fields">
              <input type="text" placeholder="First name" />
              <input type="text" placeholder="Last name" />
            </div>
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="Enter an email" />
          </div>
        </div>
        <div className="form-actions">
          <button className="send-invite">Send Invite</button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeInvitation;
