import { toast } from "react-toastify";

export const toastSuccess = (msg) =>
  toast.success(msg, { autoClose: 3000 });

export const toastError = (msg) =>
  toast.error(msg, { autoClose: 3000 });

export const toastInfo = (msg) =>
  toast.info(msg, { autoClose: 3000 });
