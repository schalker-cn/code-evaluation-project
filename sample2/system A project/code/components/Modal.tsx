
type ModalProps = PropsWithChildren<{
  title: string;
  onClose: () => void;
}>;

export const Modal: React.FC<ModalProps> = ({ title, onClose, children }) => {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-header">
          <div className="modal-title">{title}</div>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
};
