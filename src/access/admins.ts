import type { PayloadRequest } from "payload";

export const admins = ({ req: { user } }: { req: PayloadRequest }) => user?.role === "admin";
