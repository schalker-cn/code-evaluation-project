
export const EmployeesInvite: React.FC = () => {
  return (
    <section className="employees-section section-card">
      <div className="employees-inner">
        <h4>Employees</h4>
      </div>

      <div className="invite">
        <div className="invite-title">Invite Employees</div>
        <div className="invite-row">
          <div className="name-group">
            <div className="small-label">Name</div>
            <div className="name-inputs">
              <input type="text" placeholder="First name" />
              <input type="text" placeholder="Last name" />
            </div>
          </div>
          <div className="email-group">
            <div className="small-label">Email</div>
            <input type="email" placeholder="Enter an email" />
          </div>
          <button className="btn btn-dark">Send Invite</button>
        </div>
      </div>
    </section>
  );
};
