import { useRef } from "react";
import "./dialog.styles.css";
import { X } from "lucide-react";
export function Dialog() {
  const dialogRef = useRef(null);

  //abre o dialog
  const openDialog = () => {
    dialogRef.current.showModal();
  };

  // fecha o dialog
  const closeDialog = () => {
    dialogRef.current.close();
  };

  return (
    <div>
      <dialog ref={dialogRef}>
        <button autoFocus onClick={closeDialog}>
          <X />
        </button>
        <p>This modal dialog has a groovy backdrop!</p>
      </dialog>
      <button onClick={openDialog}>Show the dialog</button>
    </div>
  );
}
