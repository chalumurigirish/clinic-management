import type { CollectionConfig } from "payload";

import { authenticated } from "../access/authenticated.ts";

export const Appointments: CollectionConfig = {
  slug: "appointments",
  admin: {
    defaultColumns: ["patient", "scheduledAt", "status", "visitType"],
    group: "Records",
    useAsTitle: "reason",
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  fields: [
    {
      name: "patient",
      type: "relationship",
      admin: {
        description: "Appointments are optional. Walk-ins can go directly to a patient encounter.",
      },
      index: true,
      relationTo: "patients",
      required: true,
    },
    {
      type: "row",
      fields: [
        {
          name: "scheduledAt",
          type: "date",
          admin: {
            date: {
              pickerAppearance: "dayAndTime",
            },
          },
          required: true,
        },
        {
          name: "visitType",
          type: "select",
          defaultValue: "consultation",
          options: [
            { label: "New Consultation", value: "consultation" },
            { label: "Follow-up", value: "follow_up" },
            { label: "Walk-in", value: "walk_in" },
          ],
          required: true,
        },
        {
          name: "status",
          type: "select",
          defaultValue: "scheduled",
          index: true,
          options: [
            { label: "Scheduled", value: "scheduled" },
            { label: "Checked In", value: "checked_in" },
            { label: "Completed", value: "completed" },
            { label: "Cancelled", value: "cancelled" },
            { label: "No Show", value: "no_show" },
          ],
          required: true,
        },
      ],
    },
    {
      name: "reason",
      type: "textarea",
      required: true,
    },
    {
      name: "notes",
      type: "textarea",
    },
  ],
};
