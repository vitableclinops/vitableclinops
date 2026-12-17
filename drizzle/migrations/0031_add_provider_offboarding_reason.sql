ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS offboarding_reason text;

ALTER TABLE public.profiles
  DROP CONSTRAINT IF EXISTS profiles_offboarding_reason_check;

ALTER TABLE public.profiles
  ADD CONSTRAINT profiles_offboarding_reason_check
  CHECK (offboarding_reason IS NULL OR offboarding_reason IN ('voluntary_resignation', 'company_termination'));