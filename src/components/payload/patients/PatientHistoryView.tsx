import type { DocumentViewServerProps } from "payload";
import React from "react";

type FollowUpEntry = {
  entryDate?: string | null;
  findings?: string | null;
  treatmentDone?: string | null;
  nextFollowUpDate?: string | null;
};

type EncounterSummary = {
  id: number | string;
  chiefComplaint?: string | null;
  encounterDate?: string | null;
  encounterID?: string | null;
  followUpDate?: string | null;
  followUpEntries?: FollowUpEntry[] | null;
  status?: string | null;
};

const formatDate = (value?: string | null) => {
  if (!value) {
    return "Not set";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not set";
  }

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
  }).format(date);
};

const formatDateTime = (value?: string | null) => {
  if (!value) {
    return "Not set";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not set";
  }

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
};

const formatStatus = (value?: string | null) =>
  value
    ?.split("_")
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(" ") || "Unknown";

const getLatestFollowUpEntry = (entries?: FollowUpEntry[] | null) =>
  [...(entries || [])]
    .filter((entry) => entry.entryDate)
    .sort((left, right) => {
      const leftTime = new Date(left.entryDate || "").getTime();
      const rightTime = new Date(right.entryDate || "").getTime();

      return rightTime - leftTime;
    })[0];

export default async function PatientHistoryView({
  doc,
  payload,
}: DocumentViewServerProps) {
  const patientID = doc?.id;

  if (!patientID) {
    return (
      <div style={containerStyle}>
        <h2 style={headingStyle}>Encounter History</h2>
        <p style={mutedStyle}>Save the patient first to view encounter history.</p>
      </div>
    );
  }

  const result = await payload.find({
    collection: "encounters",
    depth: 0,
    limit: 100,
    sort: "-encounterDate",
    where: {
      patient: {
        equals: patientID,
      },
    },
  });

  const encounters = (result.docs || []) as EncounterSummary[];
  const adminBasePath = payload.config.routes.admin || "/admin";

  return (
    <div style={containerStyle}>
      <div style={panelStyle}>
        <div style={headerRowStyle}>
          <div>
            <h2 style={headingStyle}>Encounter History</h2>
            <p style={mutedStyle}>
              {doc.fullName || "Patient"} • {doc.patientID || "No patient ID"}
            </p>
          </div>
          <div style={countBadgeStyle}>{encounters.length} encounters</div>
        </div>

        {encounters.length === 0 ? (
          <div style={emptyStateStyle}>
            No encounters found for this patient yet.
          </div>
        ) : (
          <div style={listStyle}>
            {encounters.map((encounter) => {
              const latestFollowUpEntry = getLatestFollowUpEntry(encounter.followUpEntries);
              const encounterHref = `${adminBasePath}/collections/encounters/${encounter.id}`;

              return (
                <a href={encounterHref} key={String(encounter.id)} style={cardLinkStyle}>
                  <article style={cardStyle}>
                    <div style={rowStyle}>
                      <div style={titleBlockStyle}>
                        <div style={cardTitleStyle}>
                          {encounter.encounterID || "Encounter"} •{" "}
                          {formatDateTime(encounter.encounterDate)}
                        </div>
                        <div style={mutedStyle}>
                          {encounter.chiefComplaint || "No chief complaint recorded"}
                        </div>
                      </div>
                      <span style={statusPillStyle}>{formatStatus(encounter.status)}</span>
                    </div>

                    <div style={detailsGridStyle}>
                      <div style={detailCardStyle}>
                        <div style={labelStyle}>Next follow-up</div>
                        <div>{formatDate(encounter.followUpDate)}</div>
                      </div>
                      <div style={detailCardStyle}>
                        <div style={labelStyle}>Follow-up entries</div>
                        <div>{encounter.followUpEntries?.length || 0}</div>
                      </div>
                      <div style={detailCardStyle}>
                        <div style={labelStyle}>Latest follow-up</div>
                        <div>{formatDateTime(latestFollowUpEntry?.entryDate)}</div>
                      </div>
                    </div>

                    {latestFollowUpEntry?.findings || latestFollowUpEntry?.treatmentDone ? (
                      <div style={followUpSummaryStyle}>
                        <div style={labelStyle}>Latest follow-up summary</div>
                        <div>
                          {latestFollowUpEntry.findings ||
                            latestFollowUpEntry.treatmentDone ||
                            "No follow-up summary recorded"}
                        </div>
                      </div>
                    ) : null}
                  </article>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

const containerStyle: React.CSSProperties = {
  display: "grid",
  gap: "1rem",
  padding: "1.5rem",
};

const panelStyle: React.CSSProperties = {
  background: "#ffffff",
  border: "1px solid #e5e7eb",
  borderRadius: "1rem",
  display: "grid",
  gap: "1.25rem",
  padding: "1.5rem",
};

const headerRowStyle: React.CSSProperties = {
  alignItems: "center",
  display: "flex",
  gap: "1rem",
  flexWrap: "wrap",
  justifyContent: "space-between",
};

const headingStyle: React.CSSProperties = {
  fontSize: "1.25rem",
  margin: 0,
};

const mutedStyle: React.CSSProperties = {
  color: "#6b7280",
  margin: "0.25rem 0 0",
};

const countBadgeStyle: React.CSSProperties = {
  background: "#eef2ff",
  borderRadius: "999px",
  color: "#3730a3",
  fontSize: "0.875rem",
  fontWeight: 600,
  padding: "0.5rem 0.75rem",
};

const emptyStateStyle: React.CSSProperties = {
  background: "#f8fafc",
  border: "1px dashed #cbd5e1",
  borderRadius: "0.75rem",
  color: "#475569",
  padding: "1.25rem",
};

const listStyle: React.CSSProperties = {
  display: "grid",
  gap: "1rem",
};

const cardLinkStyle: React.CSSProperties = {
  color: "inherit",
  textDecoration: "none",
};

const cardStyle: React.CSSProperties = {
  background: "#fbfdff",
  border: "1px solid #dbe4f0",
  borderRadius: "0.75rem",
  boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
  display: "grid",
  gap: "1rem",
  padding: "1.25rem",
};

const rowStyle: React.CSSProperties = {
  alignItems: "flex-start",
  display: "flex",
  gap: "1rem",
  flexWrap: "wrap",
  justifyContent: "space-between",
};

const titleBlockStyle: React.CSSProperties = {
  display: "grid",
  gap: "0.35rem",
};

const cardTitleStyle: React.CSSProperties = {
  fontSize: "1rem",
  fontWeight: 600,
};

const statusPillStyle: React.CSSProperties = {
  background: "#ecfeff",
  borderRadius: "999px",
  color: "#155e75",
  fontSize: "0.75rem",
  fontWeight: 600,
  padding: "0.4rem 0.65rem",
  whiteSpace: "nowrap",
};

const detailsGridStyle: React.CSSProperties = {
  display: "grid",
  gap: "1rem",
  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
};

const detailCardStyle: React.CSSProperties = {
  background: "#ffffff",
  border: "1px solid #e5e7eb",
  borderRadius: "0.75rem",
  padding: "0.9rem 1rem",
};

const labelStyle: React.CSSProperties = {
  color: "#6b7280",
  fontSize: "0.8rem",
  marginBottom: "0.25rem",
  textTransform: "uppercase",
};

const followUpSummaryStyle: React.CSSProperties = {
  background: "#f8fafc",
  border: "1px solid #e5e7eb",
  borderRadius: "0.5rem",
  padding: "1rem",
};
