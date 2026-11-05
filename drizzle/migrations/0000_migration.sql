CREATE TABLE public.youtube_connection (
  id int PRIMARY KEY DEFAULT 1,
  access_token text NOT NULL,
  refresh_token text,
  expires_at timestamptz NOT NULL,
  channel_id text,
  channel_title text,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.youtube_connection TO service_role;
ALTER TABLE public.youtube_connection ENABLE ROW LEVEL SECURITY;