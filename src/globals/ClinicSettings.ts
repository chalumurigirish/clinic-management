import type { GlobalConfig } from "payload";

import { authenticated } from "../access/authenticated.ts";

export const ClinicSettings: GlobalConfig = {
  slug: "clinic-settings",
  access: {
    read: authenticated,
    update: authenticated,
  },
  admin: {
    group: "Settings",
  },
  fields: [
    {
      name: "clinicName",
      type: "text",
      required: true,
    },
    {
      type: "row",
      fields: [
        {
          name: "phone",
          type: "text",
        },
        {
          name: "email",
          type: "email",
        },
      ],
    },
    {
      name: "address",
      type: "textarea",
    },
    {
      name: "workingHours",
      type: "textarea",
      admin: {
        description: "Simple text representation of clinic timings.",
      },
    },
  ],
};
