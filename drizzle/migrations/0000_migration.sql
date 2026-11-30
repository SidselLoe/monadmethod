ALTER TABLE public.applications
  ADD COLUMN program text NOT NULL DEFAULT 'os',
  ADD COLUMN lts_building text,
  ADD COLUMN lts_help text,
  ADD COLUMN helper_questions text[];
ALTER TABLE public.applications ADD CONSTRAINT applications_program_check CHECK (program IN ('os','lts'));
ALTER TABLE public.applications ADD CONSTRAINT applications_lts_lengths CHECK (
  (lts_building IS NULL OR char_length(lts_building) <= 4000) AND
  (lts_help IS NULL OR char_length(lts_help) <= 4000) AND
  (helper_questions IS NULL OR cardinality(helper_questions) <= 10));