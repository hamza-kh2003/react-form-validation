import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://fwcfcduqrnmeeeytvtua.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ3Y2ZjZHVxcm5tZWVleXR2dHVhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgxMTYzNTMsImV4cCI6MjA3MzY5MjM1M30.QGkYem30Wq931orvHHAB2nISUzWgFzDsMVB8sIM7bqc";

export const supabase = createClient(supabaseUrl, supabaseKey);
