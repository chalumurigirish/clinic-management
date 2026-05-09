import type { CollectionConfig } from "payload";

import { admins } from "../access/admins.ts";

export const Users: CollectionConfig = {
  slug: "users",
  admin: {
    defaultColumns: ["name", "email", "role"],
    useAsTitle: "name",
  },
  auth: true,
  access: {
    admin: admins,
    create: admins,
    delete: admins,
    read: admins,
    unlock: admins,
    update: admins,
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "role",
      type: "select",
      defaultValue: "admin",
      options: [
        {
          label: "Admin",
          value: "admin",
        },
      ],
      required: true,
    },
  ],
};
