import { useEffect, useMemo } from "react";
import styles from "./Toast.module.css";

interface Props {
  message: string;
  onClose: () => void;
}

export function Toast({ message, onClose }: Props) {
  const type = useMemo<"success" | "error">(() => {
    if (message.toLowerCase().startsWith("error") || message.startsWith("❌")) {
      return "error";
    }
    return "success";
  }, [message]);

  useEffect(() => {
    const timer = setTimeout(onClose, 2500);
    return () => clearTimeout(timer);
  }, [onClose]);

  return <div className={`${styles.toast} ${styles[type]}`}>{message}</div>;
}
