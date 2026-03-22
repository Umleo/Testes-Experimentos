import { createAuthClient } from "better-auth/react";

const authClient = createAuthClient({
    baseURL: "http://localhost:3333",
});

export default authClient; // Mudamos para default