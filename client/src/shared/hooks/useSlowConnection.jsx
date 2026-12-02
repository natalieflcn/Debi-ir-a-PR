import { useEffect, useState } from "react";

function useSlowConnection() {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const conn =
      navigator.connection ||
      navigator.mozConnection ||
      navigator.webkitConnection;
    if (!conn) return; // unsupported browser: fall back to the load-then-swap below

    const update = () =>
      setSlow(
        conn.saveData === true ||
          ["slow-2g", "2g", "3g"].includes(conn.effectiveType),
      );

    update();
    conn.addEventListener("change", update);
    return () => conn.removeEventListener("change", update);
  }, []);

  return slow;
}

export default useSlowConnection;
