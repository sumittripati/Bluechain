import { useEffect } from "react"; // ✅ ES Module syntax

// Hook for scrolling to top
export const useScrollTop = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, []);
};
