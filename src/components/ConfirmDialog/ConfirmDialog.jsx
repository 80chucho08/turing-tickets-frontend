import { useEffect, useRef } from 'react'

import './ConfirmDialog.css'

/**
 * Diálogo de confirmación con <dialog> nativo: atrapa el foco, se cierra con Esc
 * y bloquea el resto de la página sin librerías.
 */
function ConfirmDialog({ isOpen, title, message, confirmLabel = 'Confirmar', isDanger = false, isBusy = false, onConfirm, onCancel }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  return (
    // onCancel del <dialog> se dispara con la tecla Esc.
    <dialog
      ref={dialogRef}
      className="confirm-dialog"
      aria-labelledby="confirm-dialog-title"
      onCancel={(event) => {
        event.preventDefault()
        if (!isBusy) onCancel()
      }}
    >
      <h2 id="confirm-dialog-title" className="confirm-dialog__title">
        {title}
      </h2>
      <p className="confirm-dialog__message">{message}</p>
      <div className="confirm-dialog__actions">
        <button type="button" className="button button--outline" onClick={onCancel} disabled={isBusy} autoFocus>
          Cancelar
        </button>
        <button
          type="button"
          className={`button ${isDanger ? 'button--danger' : 'button--primary'}`}
          onClick={onConfirm}
          disabled={isBusy}
        >
          {isBusy ? 'Procesando…' : confirmLabel}
        </button>
      </div>
    </dialog>
  )
}

export default ConfirmDialog
