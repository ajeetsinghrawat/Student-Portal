import axios from 'axios';
import { getAllOfflineData, clearOfflineData } from './indexedDB';

// This will sync offline student data with the backend
export async function syncOfflineStudents() {
  try {
    const offlineData = await getAllOfflineData();

    if (!Array.isArray(offlineData) || offlineData.length === 0) {
      console.log("✅ No offline data to sync.");
      return;
    }

    console.log(`📡 Syncing ${offlineData.length} offline students...`);
    console.log("📦 Retrieved offline data:", offlineData);

    for (const student of offlineData) {
      try {
        // Validate structure of the student object
        if (
          typeof student !== 'object' ||
          Array.isArray(student) ||
          !student.name ||
          !student.mobileNumber ||
          !student.school
        ) {
          console.warn("⚠️ Skipping invalid student object:", student);
          continue;
        }

        // Send to backend
        const response = await axios.post('http://localhost:5000/api/educator/students', student);
        console.log("✅ Synced:", student.name || student.mobileNumber, response.status);
      } catch (err) {
        console.error("❌ Failed to sync student:", student, err.response?.data || err.message);
        return; // Stop syncing if one fails — retry later
      }
    }

    // Clear local offline storage if all succeed
    await clearOfflineData();
    console.log("🎉 All offline students synced and cleared from local DB.");
  } catch (err) {
    console.error("⚠️ Error during offline sync:", err.message);
  }
}
