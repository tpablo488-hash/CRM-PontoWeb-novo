import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://exlddjratmmtstbjwnti.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV4bGRkanJhdG1tdHN0Ymp3bnRpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU1NTEyNDgsImV4cCI6MjExMTEyNzI0OH0.x6FY5vkxQEhctnvdK3D6fvR8OJMmdOk51h7Q9uNJM74';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
