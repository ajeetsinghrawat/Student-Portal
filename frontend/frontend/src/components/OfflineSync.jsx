import { useEffect } from "react";
import { syncOfflineStudents } from "../utils/syncOfflineData";
import { toast } from "react-toastify";

const OfflineSync = () => {
  useEffect(() => {
    const handleOnline = async () => {
      try {
        await syncOfflineStudents();
        toast.success("✅ Synced offline students successfully!");
      } catch (err) {
        toast.error("❌ Sync failed: " + err.message);
      }
    };

    if (navigator.onLine) {
      handleOnline();
    }

    window.addEventListener("online", handleOnline);

    return () => {
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  return null; // this component doesn't render anything
};

export default OfflineSync;
