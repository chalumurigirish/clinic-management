import type { CollectionConfig } from "payload";

import { authenticated } from "../access/authenticated.ts";

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  admin: {
    defaultColumns: ["title", "category", "patient", "encounter", "updatedAt"],
    group: "Records",
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      type: "row",
      fields: [
        {
          name: "category",
          type: "select",
          defaultValue: "report",
          options: [
            { label: "Report", value: "report" },
            { label: "Prescription", value: "prescription" },
            { label: "Scan / Image", value: "scan" },
            { label: "Other", value: "other" },
          ],
          required: true,
        },
        {
          name: "patient",
          type: "relationship",
          relationTo: "patients",
        },
        {
          name: "encounter",
          type: "relationship",
          relationTo: "encounters",
        },
      ],
    },
    {
      name: "notes",
      type: "textarea",
    },
  ],
  upload: {
    adminThumbnail: "thumbnail",
    focalPoint: true,
    imageSizes: [
      {
        name: "thumbnail",
        width: 320,
        height: 320,
        fit: "cover",
      },
    ],
    mimeTypes: ["image/*", "application/pdf"],
  },
};
