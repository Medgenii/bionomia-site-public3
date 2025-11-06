import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://abeylsffqtrghdnbiwwp.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiZXlsc2ZmcXRyZ2hkbmJpd3dwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIxODQyNTksImV4cCI6MjA3Nzc2MDI1OX0.36UbC3qyH7QszbC-n-_ezhxoux82SrbuZZITIJjO-no";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
