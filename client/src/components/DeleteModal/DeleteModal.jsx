import './DeleteModal.css';

const DeleteModal = ({
  title,
  titleId,
  children,
  loading = false,
  error = null,
  confirmText = 'Удалить',
  loadingText = 'Удаление...',
  cancelText = 'Отменить',
  onClose,
  onConfirm,
}) => {
  const handleClose = () => {
    if (loading) {
      return;
    }

    onClose();
  };

  return (
    <div className="delete-modal">
      <button
        className="delete-modal__backdrop"
        type="button"
        aria-label="Закрыть окно подтверждения"
        disabled={loading}
        onClick={handleClose}
      />

      <div
        className="delete-modal__dialog animate__animated animate__zoomIn"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button
          className="delete-modal__close btn rounded-circle"
          type="button"
          aria-label="Закрыть окно"
          disabled={loading}
          onClick={handleClose}
        >
          <i className="bi bi-x-lg" aria-hidden="true" />
        </button>

        <h2 id={titleId} className="delete-modal__title">
          {title}
        </h2>

        <div className="delete-modal__content">{children}</div>

        {error && (
          <div
            className="delete-modal__error alert alert-danger mb-0"
            role="alert"
          >
            {error}
          </div>
        )}

        <div className="delete-modal__actions">
          <button
            className="delete-modal__cancel btn"
            type="button"
            disabled={loading}
            onClick={handleClose}
          >
            {cancelText}
          </button>

          <button
            className="delete-modal__confirm btn"
            type="button"
            disabled={loading}
            onClick={onConfirm}
          >
            <i className="bi bi-trash" aria-hidden="true" />
            <span>{loading ? loadingText : confirmText}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
