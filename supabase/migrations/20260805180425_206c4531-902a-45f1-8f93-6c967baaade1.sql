CREATE TABLE public.visibility_leads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  full_name TEXT NOT NULL,
  clinic_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  website TEXT NOT NULL,
  location TEXT NOT NULL,
  priority_treatment_one TEXT NOT NULL,
  priority_treatment_two TEXT,
  improvement_goal TEXT NOT NULL,
  consent BOOLEAN NOT NULL DEFAULT false,
  source_page TEXT NOT NULL DEFAULT '/'
);

GRANT INSERT ON public.visibility_leads TO anon;
GRANT INSERT ON public.visibility_leads TO authenticated;
GRANT ALL ON public.visibility_leads TO service_role;

ALTER TABLE public.visibility_leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone may submit a visibility lead"
ON public.visibility_leads
FOR INSERT
TO anon, authenticated
WITH CHECK (consent = true);