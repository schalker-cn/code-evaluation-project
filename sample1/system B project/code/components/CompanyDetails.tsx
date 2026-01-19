interface CompanyData {
  companyName: string;
  email: string;
  phone: string;
  address: string;
  currency: string;
  spendingLimitResetFrequency: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

interface CompanyDetailsProps {
  isEditing: boolean;
  data: CompanyData;
  formData: CompanyData;
  onEditClick: () => void;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => void;
  onSaveClick: () => void;
  onCancelClick: () => void;
}

const CompanyDetails: React.FC<CompanyDetailsProps> = ({
  isEditing,
  data,
  formData,
  onEditClick,
  onChange,
  onSaveClick,
  onCancelClick,
}) => {
  return (
    <div className="company-details">
      <h2>Company Details</h2>
      {isEditing ? (
        <div className="edit-form">
          <div className="form-row">
            <div className="form-group">
              <label>Company Name</label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={onChange}
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={onChange}
              />
            </div>
          </div>

          <div className="form-actions">
            <button onClick={onCancelClick}>Cancel</button>
            <button onClick={onSaveClick} className="save-btn">
              Save
            </button>
          </div>
        </div>
      ) : (
        <div className="view-mode">
          <div className="detail-item">
            <strong>Company Name</strong>
            <p>{data.companyName}</p>
          </div>
          <div className="edit-button">
            <button onClick={onEditClick}>Edit</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyDetails;
