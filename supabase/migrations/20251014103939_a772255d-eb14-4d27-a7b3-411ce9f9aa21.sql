-- Add registration_number column to profiles table
ALTER TABLE public.profiles 
ADD COLUMN registration_number TEXT;

-- Create a unique index on registration_number for students
CREATE UNIQUE INDEX idx_profiles_registration_number ON public.profiles(registration_number) WHERE registration_number IS NOT NULL;