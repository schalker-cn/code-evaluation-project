
const App: React.FC = () => {
  return (
    <div className="app-root">
      <Header />
      <AnnouncementBar />
      <HeroImage />
      <div className="page-container">
        <div className="content-layout">
          <Sidebar />
          <main className="main-content">
            <CompanyDetails />
            <EmployeesInvite />
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default App;
