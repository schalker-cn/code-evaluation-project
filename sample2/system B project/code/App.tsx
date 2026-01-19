// /src/App.tsx
const App: React.FC = () => {
  const [showQuoteModal, setShowQuoteModal] = React.useState(false);

  const handleQuoteClick = () => {
    setShowQuoteModal(true);
  };

  const handleModalSubmit = () => {
    console.log('Cart converted to quote');
    setShowQuoteModal(false);
  };

  const handleModalCancel = () => {
    setShowQuoteModal(false);
  };

  return (
    <div className="app">
      <Header onQuoteClick={handleQuoteClick} />
      <HeroSection />
      <Footer />
      {showQuoteModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Submit request for quote</h3>
              <button className="close-button" onClick={handleModalCancel}>
                ×
              </button>
            </div>
            <div className="modal-body">
              <p>
                You are about to request a quote for the cart. If you confirm, the
                cart will be converted to a quote.
              </p>
            </div>
            <div className="modal-footer">
              <button className="cancel-button" onClick={handleModalCancel}>
                Cancel
              </button>
              <button className="submit-button" onClick={handleModalSubmit}>
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
