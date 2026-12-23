-- OffTempo enquiries: replace the old 10-field form (dental-era naming)
-- with name, email, website and one question. Existing rows are kept.
ALTER TABLE public.visibility_leads RENAME TO enquiries;

ALTER TABLE public.enquiries RENAME COLUMN improvement_goal TO message;
ALTER TABLE public.enquiries RENAME COLUMN clinic_name TO business_name;
ALTER TABLE public.enquiries RENAME COLUMN priority_treatment_one TO primary_focus;
ALTER TABLE public.enquiries RENAME COLUMN priority_treatment_two TO secondary_focus;

ALTER TABLE public.enquiries ALTER COLUMN business_name DROP NOT NULL;
ALTER TABLE public.enquiries ALTER COLUMN location DROP NOT NULL;
ALTER TABLE public.enquiries ALTER COLUMN primary_focus DROP NOT NULL;
ALTER TABLE public.enquiries ALTER COLUMN website DROP NOT NULL;

DROP POLICY IF EXISTS "Anyone may submit a visibility lead" ON public.enquiries;
CREATE POLICY "Anyone may submit an enquiry"
ON public.enquiries
FOR INSERT
TO anon, authenticated
WITH CHECK (consent = true);
