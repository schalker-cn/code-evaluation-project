
const App: React.FC = () => {
  const [showQuoteModal, setShowQuoteModal] = useState(false);

  return (
    <div className="page">
      <Header onQuoteClick={() => setShowQuoteModal(true)} />
      <AnnouncementBar />
      <Hero />
      <Footer />
      {showQuoteModal && (
        <Modal
          title="Submit request for quote"
          onClose={() => setShowQuoteModal(false)}
        >
          <p className="modal-text">
            You are about to request a quote for the cart. If you confirm, the
            cart will be converted to a quote.
          </p>
          <div className="modal-actions">
            <button
              className="btn btn-light"
              onClick={() => setShowQuoteModal(false)}
            >
              Cancel
            </button>
            <button className="btn btn-primary" onClick={() => setShowQuoteModal(false)}>
              Submit
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default App;
