const App: React.FC = () => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [companyData, setCompanyData] = React.useState({
    companyName: 'Example Innovations Ltd.',
    email: 'test@example-innovations.com',
    phone: '+1-234-567-1234',
    address: '742 Evergreen Terrace, Springfield, CA, 90210, US',
    currency: 'USD ($)',
    spendingLimitResetFrequency: 'NaN',
    city: 'Springfield',
    state: 'CA',
    zip: '90210',
    country: 'DENMARK',
  });

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSaveClick = (updatedData: any) => {
    setCompanyData(updatedData);
    setIsEditing(false);
  };

  const handleCancelClick = () => {
    setIsEditing(false);
  };

  return (
    <div className="app">
      <Header />
      <div className="main-container">
        <Sidebar />
        <MainContent
          isEditing={isEditing}
          companyData={companyData}
          onEditClick={handleEditClick}
          onSaveClick={handleSaveClick}
          onCancelClick={handleCancelClick}
        />
      </div>
      <Footer />
    </div>
  );
};

export default App;
