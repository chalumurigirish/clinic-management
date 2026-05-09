import type {
  CollectionAfterReadHook,
  CollectionBeforeValidateHook,
} from "payload";

const getCleanString = (value: unknown) => (typeof value === "string" ? value.trim() : "");

export const buildPatientFullName = (firstName?: unknown, lastName?: unknown) =>
  [getCleanString(firstName), getCleanString(lastName)].filter(Boolean).join(" ");

export const calculateAgeFromDOB = (dateOfBirth?: unknown) => {
  if (typeof dateOfBirth !== "string" || !dateOfBirth) {
    return "";
  }

  const dob = new Date(dateOfBirth);

  if (Number.isNaN(dob.getTime())) {
    return "";
  }

  const today = new Date();
  let years = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    years -= 1;
  }

  return `${Math.max(years, 0)} years`;
};

export const syncPatientFullName: CollectionBeforeValidateHook = ({ data }) => {
  if (!data) {
    return data;
  }

  return {
    ...data,
    fullName: buildPatientFullName(data.firstName, data.lastName),
  };
};

export const populatePatientAgeDisplay: CollectionAfterReadHook = ({ doc }) => {
  if (!doc) {
    return doc;
  }

  return {
    ...doc,
    ageDisplay: calculateAgeFromDOB(doc.dateOfBirth),
  };
};
