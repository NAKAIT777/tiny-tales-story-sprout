-- Toddler videos table for managing drafts, processing, scheduled and published videos
CREATE TABLE IF NOT EXISTS public.toddler_videos (
  id text PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  topic text NOT NULL,
  status text NOT NULL CHECK (status IN ('draft', 'processing', 'scheduled', 'published')),
  script jsonb NOT NULL,
  voice_settings jsonb NOT NULL DEFAULT '{"voice": "soft", "speed": 0.9, "captions": true}'::jsonb,
  aspect_ratio text NOT NULL DEFAULT '9:16',
  scheduled_at timestamptz,
  published_at timestamptz,
  youtube_video_id text,
  views int NOT NULL DEFAULT 0,
  emoji text NOT NULL DEFAULT '🧸',
  thumbnail_url text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Index for cron job finding scheduled videos ready to publish
CREATE INDEX IF NOT EXISTS idx_toddler_videos_scheduled 
  ON public.toddler_videos(status, scheduled_at) 
  WHERE status = 'scheduled';

CREATE INDEX IF NOT EXISTS idx_toddler_videos_user 
  ON public.toddler_videos(user_id, status);

-- Channel settings table for API keys and default parameters
CREATE TABLE IF NOT EXISTS public.channel_settings (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  openai_key text,
  anthropic_key text,
  elevenlabs_key text,
  replicate_key text,
  default_voice text NOT NULL DEFAULT 'soft',
  default_speed numeric NOT NULL DEFAULT 0.9,
  auto_captions boolean NOT NULL DEFAULT true,
  made_for_kids boolean NOT NULL DEFAULT true,
  default_tags text[] NOT NULL DEFAULT ARRAY['Shorts', 'ToddlerLearning', 'ChinuTV', 'KidsSongs'],
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Publishing audit log table
CREATE TABLE IF NOT EXISTS public.publishing_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  video_id text REFERENCES public.toddler_videos(id) ON DELETE SET NULL,
  status text NOT NULL,
  message text NOT NULL,
  details jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Row Level Security
ALTER TABLE public.toddler_videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.channel_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.publishing_logs ENABLE ROW LEVEL SECURITY;

-- Permissions for authenticated users
CREATE POLICY "Users can manage own videos" ON public.toddler_videos
  FOR ALL TO authenticated
  USING (auth.uid() = user_id OR user_id IS NULL)
  WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can manage own settings" ON public.channel_settings
  FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can read own publishing logs" ON public.publishing_logs
  FOR SELECT TO authenticated
  USING (true);

-- Service role access for serverless cron and API routes
GRANT ALL ON public.toddler_videos TO service_role;
GRANT ALL ON public.channel_settings TO service_role;
GRANT ALL ON public.publishing_logs TO service_role;

