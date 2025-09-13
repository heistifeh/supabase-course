import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://abfwevfevhhszoeqnntm.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiZndldmZldmhoc3pvZXFubnRtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc3OTY0OTIsImV4cCI6MjA3MzM3MjQ5Mn0.yd7mLglRJqamJScek2S1J52FhfDWaavLNiW_Oz5L69U"
);
