import type { CollectionConfig } from "payload";

import { authenticated } from "../access/authenticated.ts";
import { generateEncounterID } from "../utilities/recordIDs.ts";

export const Encounters: CollectionConfig = {
  slug: "encounters",
  labels: {
    plural: "Encounters",
    singular: "Encounter",
  },
  admin: {
    defaultColumns: ["encounterID", "patient", "status", "encounterDate", "followUpDate"],
    group: "Records",
    useAsTitle: "encounterID",
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  hooks: {
    beforeValidate: [generateEncounterID],
  },
  fields: [
    {
      type: "row",
      fields: [
        {
          name: "encounterID",
          type: "text",
          admin: {
            position: "sidebar",
            readOnly: true,
          },
          index: true,
          required: true,
          unique: true,
        },
        {
          name: "status",
          type: "select",
          defaultValue: "open",
          index: true,
          options: [
            { label: "Open", value: "open" },
            { label: "Under Treatment", value: "under_treatment" },
            { label: "Completed", value: "completed" },
          ],
          required: true,
        },
        {
          name: "encounterSource",
          type: "select",
          defaultValue: "walk_in",
          options: [
            { label: "Scheduled", value: "scheduled" },
            { label: "Walk-in", value: "walk_in" },
            { label: "Follow-up", value: "follow_up" },
          ],
          required: true,
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "patient",
          type: "relationship",
          admin: {
            description: "Select an existing patient before starting a new clinical encounter.",
          },
          index: true,
          relationTo: "patients",
          required: true,
        },
        {
          name: "appointment",
          type: "relationship",
          admin: {
            description: "Optional link when this encounter came from a scheduled appointment.",
          },
          relationTo: "appointments",
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "encounterDate",
          type: "date",
          admin: {
            date: {
              pickerAppearance: "dayAndTime",
            },
          },
          defaultValue: () => new Date().toISOString(),
          required: true,
        },
        {
          name: "followUpDate",
          type: "date",
          admin: {
            date: {
              pickerAppearance: "dayOnly",
            },
            description: "Keep the same encounter open and update it again on the follow-up date.",
          },
        },
      ],
    },
    {
      name: "chiefComplaint",
      type: "textarea",
      required: true,
    },
    {
      name: "hopi",
      label: "Brief HOPI",
      type: "textarea",
    },
    {
      type: "row",
      fields: [
        {
          name: "pastDentalHistory",
          type: "textarea",
        },
        {
          name: "pastMedicalHistory",
          type: "textarea",
        },
      ],
    },
    {
      name: "provisionalDiagnosis",
      type: "textarea",
    },
    {
      name: "investigationsDone",
      type: "textarea",
    },
    {
      type: "row",
      fields: [
        {
          name: "treatmentAdvised",
          type: "textarea",
        },
        {
          name: "treatmentDone",
          type: "textarea",
        },
      ],
    },
    {
      name: "medicinesPrescribed",
      type: "textarea",
    },
    {
      name: "precautionaryAdvice",
      type: "textarea",
    },
    {
      name: "followUpEntries",
      type: "array",
      admin: {
        description: "Append new findings and treatment updates here for each follow-up visit on the same encounter.",
      },
      fields: [
        {
          name: "entryDate",
          type: "date",
          admin: {
            date: {
              pickerAppearance: "dayAndTime",
            },
          },
          required: true,
        },
        {
          name: "findings",
          type: "textarea",
        },
        {
          name: "treatmentDone",
          type: "textarea",
        },
        {
          name: "medicinesPrescribed",
          type: "textarea",
        },
        {
          name: "precautionaryAdvice",
          type: "textarea",
        },
        {
          name: "nextFollowUpDate",
          type: "date",
          admin: {
            date: {
              pickerAppearance: "dayOnly",
            },
          },
        },
      ],
    },
    {
      name: "documents",
      type: "relationship",
      admin: {
        description: "Attach reports, scans, and prescriptions uploaded to media.",
      },
      hasMany: true,
      relationTo: "media",
    },
  ],
};
