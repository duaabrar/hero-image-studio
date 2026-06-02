import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://api.omnistop.ai/api/v1", 
    prepareHeaders: (headers, { getState }) => {
     
      headers.set("X-API-Key", "osk_c0revXgkiZ53LhIsnLGsk1VP4MLB3B8_8T-IsaMfNkU");
      headers.set("X-Project-Id", "bce45309-f36b-479f-9d59-01556ddeb67c");
      
      // 3. Global Accept and Content types
      headers.set("Accept", "application/json");
      if (!headers.has("Content-Type")) {
        headers.set("Content-Type", "application/json");
      }

      // 4. User Bearer Token 
      const state = getState() as { auth: { token: string | null } };
      const token = state.auth?.token;
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }

      return headers;
    },
  }),
  endpoints: (builder) => ({}), 
});