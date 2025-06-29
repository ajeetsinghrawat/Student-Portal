import { useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { getAllOfflineData, clearOfflineData } from "../utils/indexedDB";

const OfflineSync = () => {
  useEffect(() => {
    const syncData = async () => {
      const feedbacks = await getAllOfflineData("feedback");
      const marks = await getAllOfflineData("marks");

      if (feedbacks.length > 0) {
        try {
          for (const fb of feedbacks) {
            await axios.post(
              `http://localhost:5000/api/student/${fb.studentId}/feedback`,
              fb
            );
          }
          await clearOfflineData("feedback");
          toast.success(`✅ Synced ${feedbacks.length} feedbacks`);
        } catch {
          toast.error("❌ Feedback sync failed");
        }
      }

      if (marks.length > 0) {
        try {
          for (const m of marks) {
            await axios.put(
              `http://localhost:5000/api/student/${m.studentId}/marks`,
              m
            );
          }
          await clearOfflineData("marks");
          toast.success(`✅ Synced ${marks.length} marks`);
        } catch {
          toast.error("❌ Marks sync failed");
        }
      }
    };

    window.addEventListener("online", syncData);
    return () => window.removeEventListener("online", syncData);
  }, []);

  return null;
};

export default OfflineSync;
