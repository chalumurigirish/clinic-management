import "dotenv/config";

import path from "node:path";
import { fileURLToPath } from "node:url";

import { mongooseAdapter } from "@payloadcms/db-mongodb";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { s3Storage } from "@payloadcms/storage-s3";
import { buildConfig } from "payload";
import sharp from "sharp";

import { Appointments } from "./src/collections/Appointments.ts";
import { Encounters } from "./src/collections/Encounters.ts";
import { Media } from "./src/collections/Media.ts";
import { Patients } from "./src/collections/Patients.ts";
import { Users } from "./src/collections/Users.ts";
import { ClinicSettings } from "./src/globals/ClinicSettings.ts";
import { env, hasS3Config } from "./src/utilities/env.ts";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
  },
  collections: [Users, Patients, Appointments, Encounters, Media],
  cors: [process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000"],
  db: mongooseAdapter({
    url: env.databaseURI,
  }),
  editor: lexicalEditor(),
  globals: [ClinicSettings],
  graphQL: {
    schemaOutputFile: path.resolve(dirname, "src/generated-schema.graphql"),
  },
  plugins: [
    s3Storage({
      enabled: hasS3Config,
      collections: {
        media: {
          prefix: "clinic-media",
        },
      },
      bucket: env.s3Bucket || "clinic-management-media",
      config: {
        credentials: {
          accessKeyId: env.s3AccessKeyId,
          secretAccessKey: env.s3SecretAccessKey,
        },
        endpoint: env.s3Endpoint || undefined,
        forcePathStyle: env.s3ForcePathStyle,
        region: env.s3Region,
      },
      signedDownloads: {
        expiresIn: env.signedDownloadExpiry,
      },
      useCompositePrefixes: true,
    }),
  ],
  secret: env.payloadSecret,
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, "src/payload-types.ts"),
  },
});
