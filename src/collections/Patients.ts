import type { CollectionConfig } from "payload";

import { authenticated } from "../access/authenticated.ts";
import { generatePatientID } from "../utilities/recordIDs.ts";
import {
  populatePatientAgeDisplay,
  syncPatientFullName,
} from "../utilities/patientMetadata.ts";

export const Patients: CollectionConfig = {
  slug: "patients",
  admin: {
    components: {
      views: {
        edit: {
          history: {
            Component: "/src/components/payload/patients/PatientHistoryView.tsx",
            path: "/history",
            tab: {
              href: "/history",
              label: "History",
              order: 200,
            },
          },
        },
      },
    },
    defaultColumns: ["fullName", "patientID", "phone", "registrationDate"],
    group: "Records",
    useAsTitle: "fullName",
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  hooks: {
    afterRead: [populatePatientAgeDisplay],
    beforeValidate: [generatePatientID, syncPatientFullName],
  },
  fields: [
    {
      type: "row",
      fields: [
        {
          name: "firstName",
          type: "text",
          required: true,
        },
        {
          name: "lastName",
          type: "text",
          required: true,
        },
      ],
    },
    {
      name: "fullName",
      type: "text",
      admin: {
        hidden: true,
        readOnly: true,
      },
      index: true,
      required: true,
    },
    {
      type: "row",
      fields: [
        {
          name: "patientID",
          type: "text",
          admin: {
            description: "Internal clinic identifier or registration number.",
            position: "sidebar",
            readOnly: true,
          },
          index: true,
          required: true,
          unique: true,
        },
        {
          name: "gender",
          type: "select",
          options: [
            { label: "Male", value: "male" },
            { label: "Female", value: "female" },
            { label: "Other", value: "other" },
            { label: "Prefer not to say", value: "prefer_not_to_say" },
          ],
        },
        {
          name: "dateOfBirth",
          type: "date",
          admin: {
            date: {
              displayFormat: "dd MMM yyyy",
              pickerAppearance: "dayOnly",
            },
          },
          required: true,
        },
        {
          name: "ageDisplay",
          type: "text",
          admin: {
            description: "Calculated automatically from date of birth.",
            readOnly: true,
          },
          virtual: true,
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "phone",
          type: "text",
          required: true,
        },
        {
          name: "email",
          type: "email",
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "registrationDate",
          type: "date",
          admin: {
            date: {
              pickerAppearance: "dayOnly",
            },
          },
          defaultValue: () => new Date().toISOString(),
          required: true,
        },
        {
          name: "occupation",
          type: "text",
        },
      ],
    },
    {
      name: "address",
      type: "textarea",
    },
    {
      type: "row",
      fields: [
        {
          name: "accompaniedByName",
          type: "text",
        },
        {
          name: "relationshipToPatient",
          type: "select",
          options: [
            { label: "Self", value: "self" },
            { label: "Spouse", value: "spouse" },
            { label: "Parent", value: "parent" },
            { label: "Child", value: "child" },
            { label: "Sibling", value: "sibling" },
            { label: "Other", value: "other" },
          ],
        },
      ],
    },
    {
      name: "demographicNotes",
      type: "textarea",
      admin: {
        description: "Long-lived patient notes only. Clinical findings should live on encounters.",
      },
    },
  ],
};
