import { useEffect, useState } from "react";

export default function Notification({
  message,
  type = "success",
}) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (message) {
      setShow(true);

      const timer = setTimeout(() => {
        setShow(false);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [message]);

  if (!show) return null;

  return (
    <div className={`notification ${type}`}>
      {message}
    </div>
  );
}