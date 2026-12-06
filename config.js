/* Website settings.
   To make the forms and /admin work across devices, paste two values from your Supabase
   project's API settings: the Project URL, and the public key (labelled "anon" or "publishable").
   That key is meant to be public. Never put the service_role or secret key here.

   Leave both empty and the site runs in demo mode: a request stays in the visitor's own browser,
   and /admin shows only what was entered on that same device. */
window.NADEAU_CONFIG = {
  supabaseUrl: "",      // for example "https://abcdefghijkl.supabase.co"
  supabaseKey: "",      // the anon or publishable key
  site: "nadeau-ice"    // which site's requests this is. Must match the staff list in the setup file.
};
