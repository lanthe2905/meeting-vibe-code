"use client";

/**
 * Example Component - Frontend Usage of Constants
 * 
 * This demonstrates how to use shared constants in Frontend (React components)
 */

import { useState } from "react";
import {
  API_ENDPOINTS,
  HTTP_STATUS,
  ERROR_CODES,
  ERROR_MESSAGES,
} from "@repo/constants";

export function ConstantsDemo() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchExample = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_ENDPOINTS.USERS.replace("/api", "/api/example"));
      
      // Using HTTP_STATUS constants to check response
      if (response.status === HTTP_STATUS.OK) {
        const result = await response.json();
        setData(result);
      } else if (response.status === HTTP_STATUS.NOT_FOUND) {
        setError(ERROR_MESSAGES[ERROR_CODES.NOT_FOUND]);
      } else {
        setError(ERROR_MESSAGES[ERROR_CODES.INTERNAL_ERROR]);
      }
    } catch (err) {
      setError(ERROR_MESSAGES[ERROR_CODES.EXTERNAL_SERVICE_ERROR]);
    } finally {
      setLoading(false);
    }
  };

  const fetchMeeting = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const endpoint = API_ENDPOINTS.MEETING_BY_ID(id).replace("/api", "/api");
      const response = await fetch(endpoint);
      
      if (response.status === HTTP_STATUS.OK) {
        const result = await response.json();
        setData(result);
      } else if (response.status === HTTP_STATUS.NOT_FOUND) {
        setError(ERROR_MESSAGES[ERROR_CODES.MEETING_NOT_FOUND]);
      }
    } catch (err) {
      setError(ERROR_MESSAGES[ERROR_CODES.EXTERNAL_SERVICE_ERROR]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      padding: "2rem", 
      border: "1px solid #e0e0e0", 
      borderRadius: "8px",
      marginTop: "2rem",
      backgroundColor: "#f9f9f9"
    }}>
      <h2 style={{ marginTop: 0 }}>📦 Shared Constants Demo</h2>
      <p style={{ color: "#666" }}>
        Example of using <code>@repo/constants</code> in Frontend
      </p>

      <div style={{ marginBottom: "1rem" }}>
        <h3>Available Constants:</h3>
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1rem",
          marginTop: "1rem"
        }}>
          <div>
            <strong>API Endpoints:</strong>
            <ul style={{ fontSize: "0.9rem", marginTop: "0.5rem" }}>
              <li><code>{API_ENDPOINTS.USERS}</code></li>
              <li><code>{API_ENDPOINTS.MEETINGS}</code></li>
              <li><code>{API_ENDPOINTS.AUTH_LOGIN}</code></li>
            </ul>
          </div>
          <div>
            <strong>HTTP Status:</strong>
            <ul style={{ fontSize: "0.9rem", marginTop: "0.5rem" }}>
              <li>OK: <code>{HTTP_STATUS.OK}</code></li>
              <li>NOT_FOUND: <code>{HTTP_STATUS.NOT_FOUND}</code></li>
              <li>INTERNAL_ERROR: <code>{HTTP_STATUS.INTERNAL_SERVER_ERROR}</code></li>
            </ul>
          </div>
          <div>
            <strong>Error Codes:</strong>
            <ul style={{ fontSize: "0.9rem", marginTop: "0.5rem" }}>
              <li><code>{ERROR_CODES.NOT_FOUND}</code></li>
              <li><code>{ERROR_CODES.AUTH_REQUIRED}</code></li>
              <li><code>{ERROR_CODES.MEETING_NOT_FOUND}</code></li>
            </ul>
          </div>
        </div>
      </div>

      <div style={{ marginTop: "1.5rem" }}>
        <h3>Try it out:</h3>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginTop: "0.5rem" }}>
          <button
            onClick={fetchExample}
            disabled={loading}
            style={{
              padding: "0.5rem 1rem",
              backgroundColor: "#0070f3",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Loading..." : "Fetch Example API"}
          </button>
          <button
            onClick={() => fetchMeeting("123")}
            disabled={loading}
            style={{
              padding: "0.5rem 1rem",
              backgroundColor: "#0070f3",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Loading..." : "Fetch Meeting (123)"}
          </button>
          <button
            onClick={() => fetchMeeting("999")}
            disabled={loading}
            style={{
              padding: "0.5rem 1rem",
              backgroundColor: "#ff6b6b",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Loading..." : "Test Error (999)"}
          </button>
        </div>
      </div>

      {error && (
        <div style={{
          marginTop: "1rem",
          padding: "1rem",
          backgroundColor: "#fee",
          border: "1px solid #fcc",
          borderRadius: "4px",
          color: "#c33",
        }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {data && (
        <div style={{
          marginTop: "1rem",
          padding: "1rem",
          backgroundColor: "#efe",
          border: "1px solid #cfc",
          borderRadius: "4px",
        }}>
          <strong>Response:</strong>
          <pre style={{
            marginTop: "0.5rem",
            padding: "0.5rem",
            backgroundColor: "#fff",
            borderRadius: "4px",
            overflow: "auto",
            fontSize: "0.85rem",
          }}>
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

