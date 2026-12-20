import {useState} from "react";

 function useDialog(initialOpen: boolean=false) {
    const  [open,setOpen] = useState<boolean>(initialOpen);

    const openDialog = () => setOpen(true);

    const closeDialog = () => setOpen(false);

    return {
        open,
        openDialog,
        closeDialog,
    }
}

export default useDialog;