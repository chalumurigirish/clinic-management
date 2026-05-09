import crypto from "node:crypto";

import type { CollectionBeforeValidateHook } from "payload";

const createDateSegment = (date = new Date()) => date.toISOString().slice(0, 10).replaceAll("-", "");

const createRandomSegment = (length = 6) =>
  crypto.randomBytes(Math.ceil(length / 2)).toString("hex").slice(0, length).toUpperCase();

const createRecordID = (prefix: string) => `${prefix}-${createDateSegment()}-${createRandomSegment()}`;

const createIDHook =
  (fieldName: string, prefix: string): CollectionBeforeValidateHook =>
  ({ data, operation }) => {
    if (operation !== "create" || !data) {
      return data;
    }

    if (typeof data[fieldName] === "string" && data[fieldName].trim().length > 0) {
      return data;
    }

    return {
      ...data,
      [fieldName]: createRecordID(prefix),
    };
  };

export const generatePatientID = createIDHook("patientID", "PAT");
export const generateEncounterID = createIDHook("encounterID", "ENC");
