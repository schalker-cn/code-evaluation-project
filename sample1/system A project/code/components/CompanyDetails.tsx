
type CompanyInfo = {
  companyName: string;
  email: string;
  phone: string;
  addressLine: string;
  city: string;
  state: string;
  zip: string;
  country: string; // full name
  currency: string;
  spending: string;
};

const initialView: CompanyInfo = {
  companyName: "Example Innovations Ltd.",
  email: "test@example-innovations.com",
  phone: "+1-234-567-1234",
  addressLine: "742 Evergreen Terrace",
  city: "Springfield",
  state: "CA",
  zip: "90210",
  country: "United States",
  currency: "USD ($)",
  spending: "NaN",
};

const initialFormPreset: CompanyInfo = {
  ...initialView,
  country: "Denmark",
  currency: "EUR (€)",
  spending: "Never",
};

export const CompanyDetails: React.FC = () => {
  const [editMode, setEditMode] = useState(false);
  const [company, setCompany] = useState<CompanyInfo>(initialView);
  const [form, setForm] = useState<CompanyInfo>(initialFormPreset);

  const fullAddress = useMemo(() => {
    const countryCode =
      company.country.toLowerCase() === "denmark"
        ? "DK"
        : company.country.toLowerCase() === "united states"
        ? "US"
        : company.country;
    return `${company.addressLine}, ${company.city}, ${company.state}, ${company.zip}, ${countryCode}`;
  }, [company]);

  const handleChange = (key: keyof CompanyInfo) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const onEdit = () => {
    setForm(initialFormPreset);
    setEditMode(true);
  };

  const onCancel = () => {
    setEditMode(false);
  };

  const onSave = () => {
    setCompany(form);
    setEditMode(false);
  };

  return (
    <section className="company-card section-card">
      <div className="card-head">
        <h3>Company Details</h3>
        {!editMode && (
          <button className="btn" onClick={onEdit}>
            Edit
          </button>
        )}
      </div>

      {!editMode && (
        <div className="details-grid">
          <div className="cell">
            <div className="label">Company Name</div>
            <div className="value">{company.companyName}</div>
          </div>
          <div className="cell">
            <div className="label">Email</div>
            <div className="value">{company.email}</div>
          </div>
          <div className="cell">
            <div className="label">Phone</div>
            <div className="value">{company.phone}</div>
          </div>
          <div className="cell">
            <div className="label">Address</div>
            <div className="value">{fullAddress}</div>
          </div>
          <div className="cell">
            <div className="label">Currency</div>
            <div className="value">{company.currency}</div>
          </div>
          <div className="cell">
            <div className="label">Spending Limit Reset Frequency</div>
            <div className="value">{company.spending}</div>
          </div>
        </div>
      )}

      {editMode && (
        <div className="form-grid">
          <div className="field">
            <label className="label">Company Name</label>
            <input
              type="text"
              value={form.companyName}
              onChange={handleChange("companyName")}
            />
          </div>
          <div className="field">
            <label className="label">Email</label>
            <input type="email" value={form.email} onChange={handleChange("email")} />
          </div>

          <div className="field">
            <label className="label">Phone</label>
            <input type="text" value={form.phone} onChange={handleChange("phone")} />
          </div>
          <div className="field">
            <label className="label">Address</label>
            <input
              type="text"
              value={form.addressLine}
              onChange={handleChange("addressLine")}
            />
          </div>

          <div className="field">
            <label className="label">City</label>
            <input type="text" value={form.city} onChange={handleChange("city")} />
          </div>
          <div className="field">
            <label className="label">State</label>
            <input type="text" value={form.state} onChange={handleChange("state")} />
          </div>

          <div className="field">
            <label className="label">Zip</label>
            <input type="text" value={form.zip} onChange={handleChange("zip")} />
          </div>
          <div className="field">
            <label className="label">Country</label>
            <select value={form.country} onChange={handleChange("country")}>
              <option>United States</option>
              <option>Denmark</option>
              <option>Germany</option>
              <option>France</option>
            </select>
          </div>

          <div className="field">
            <label className="label">Currency</label>
            <select value={form.currency} onChange={handleChange("currency")}>
              <option>USD ($)</option>
              <option>EUR (€)</option>
              <option>DKK (kr)</option>
            </select>
          </div>
          <div className="field">
            <label className="label">Spending Limit Reset Frequency</label>
            <select value={form.spending} onChange={handleChange("spending")}>
              <option>Never</option>
              <option>Monthly</option>
              <option>Weekly</option>
            </select>
          </div>

          <div className="actions">
            <button className="btn btn-ghost" onClick={onCancel}>
              Cancel
            </button>
            <button className="btn btn-dark" onClick={onSave}>
              Save
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
