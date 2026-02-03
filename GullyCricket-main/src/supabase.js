import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://eoyxaxeydwnnqkfisvni.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVveXhheGV5ZHdubnFrZmlzdm5pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAwNTE0ODEsImV4cCI6MjA4NTYyNzQ4MX0.G2lHJxcSLBmYpyQYhtOzNEQDKx9YnT412vzEJUxRh1A";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
