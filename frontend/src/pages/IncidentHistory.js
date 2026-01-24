import React, { useEffect, useState } from "react";
import axios from "axios";

const IncidentHistory = () => {
  const [incidents, setIncidents] = useState([]);

  useEffect(() => {
    fetchIncidents();
  }, []);

  const fetchIncidents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/incidents");
      setIncidents(res.data);
    } catch (error) {
      console.error("Failed to fetch incidents", error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Incident History</h2>

      {incidents.length === 0 ? (
        <p>No incidents recorded.</p>
      ) : (
        incidents.map((incident) => (
          <div
            key={incident._id}
            style={{
              border: "1px solid #f80101ff",
              marginBottom: "15px",
              padding: "15px",
              borderRadius: "8px"
            }}
          >
            <p><strong>Camera:</strong> {incident.cameraId}</p>
            <p><strong>Event:</strong> {incident.eventType}</p>
            <p><strong>Confidence:</strong> {incident.confidence}</p>
            <p><strong>Time:</strong> {new Date(incident.timestamp).toLocaleString()}</p>

            {incident.videoPath && (
              <video width="400" controls>
                <source src={incident.videoPath} type="video/mp4" />
                Your browser does not support video.
              </video>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default IncidentHistory;
