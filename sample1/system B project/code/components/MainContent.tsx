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

interface MainContentProps {
  isEditing: boolean;
  companyData: CompanyData;
  onEditClick: () => void;
  onSaveClick: (data: CompanyData) => void;
  onCancelClick: () => void;
}

const MainContent: React.FC<MainContentProps> = ({
  isEditing,
  companyData,
  onEditClick,
  onSaveClick,
  onCancelClick,
}) => {
  const [formData, setFormData] = React.useState(companyData);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    onSaveClick(formData);
  };

  return (
    <main className="main-content">
      <div className="banner">
        <img
          src="https://dummyimage.com/1200x150/0606fc/0606fc&text=1"
          alt="Banner"
        />
      </div>
      <div className="content-wrapper">
        <CompanyDetails
          isEditing={isEditing}
          data={companyData}
          formData={formData}
          onEditClick={onEditClick}
          onChange={handleChange}
          onSaveClick={handleSave}
          onCancelClick={onCancelClick}
        />
        <EmployeeInvitation />
      </div>
    </main>
  );
};

export default MainContent;
