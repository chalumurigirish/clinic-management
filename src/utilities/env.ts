const asBoolean = (value: string | undefined, fallback: boolean) => {
  if (value === undefined) {
    return fallback;
  }

  return value === "true";
};

export const env = {
  databaseURI: process.env.DATABASE_URI || "mongodb://127.0.0.1:27017/clinic-management",
  payloadSecret: process.env.PAYLOAD_SECRET || "change-me-before-production",
  s3AccessKeyId: process.env.S3_ACCESS_KEY_ID || "",
  s3Bucket: process.env.S3_BUCKET || "",
  s3Endpoint: process.env.S3_ENDPOINT || "",
  s3ForcePathStyle: asBoolean(process.env.S3_FORCE_PATH_STYLE, true),
  s3Region: process.env.S3_REGION || "us-east-1",
  s3SecretAccessKey: process.env.S3_SECRET_ACCESS_KEY || "",
  signedDownloadExpiry: Number(process.env.S3_SIGNED_DOWNLOAD_EXPIRY || 3600),
};

export const hasS3Config = Boolean(
  env.s3Bucket &&
    env.s3Region &&
    env.s3AccessKeyId &&
    env.s3SecretAccessKey &&
    env.s3Endpoint,
);
