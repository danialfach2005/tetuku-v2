-- ============================================================
-- tetuku.id — Migration 003: Anti-Fraud & Conversions
-- ============================================================

-- ─── 1. CLICK LOGS ANTI-FRAUD ─────────────────────────────────

-- Add is_suspicious flag to existing click_logs table
ALTER TABLE public.click_logs
ADD COLUMN IF NOT EXISTS is_suspicious BOOLEAN DEFAULT false NOT NULL;

-- Index for anti-fraud rapid velocity queries
CREATE INDEX IF NOT EXISTS idx_click_logs_ip_time
  ON public.click_logs(ip_address, clicked_at DESC);

-- ─── 2. CONVERSIONS TABLE ─────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.conversions (
  id            UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  tracking_id   TEXT        NOT NULL REFERENCES public.affiliate_links(tracking_id) ON DELETE CASCADE,
  user_id       UUID        NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  revenue       NUMERIC     NOT NULL DEFAULT 0.00,
  currency      TEXT        NOT NULL DEFAULT 'IDR',
  status        TEXT        NOT NULL CHECK (status IN ('PENDING', 'CONFIRMED', 'REJECTED')),
  marketplace   TEXT        NOT NULL,
  order_id      TEXT        UNIQUE,
  created_at    TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at    TIMESTAMPTZ DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_conversions_user_id ON public.conversions(user_id);
CREATE INDEX IF NOT EXISTS idx_conversions_tracking_id ON public.conversions(tracking_id);

-- Auto-update updated_at for conversions
CREATE TRIGGER conversions_updated_at
  BEFORE UPDATE ON public.conversions
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ─── 3. CONVERSIONS RLS ───────────────────────────────────────

ALTER TABLE public.conversions ENABLE ROW LEVEL SECURITY;

-- Users can view their own conversions
CREATE POLICY "Users can view own conversions"
  ON public.conversions FOR SELECT
  USING (auth.uid() = user_id);

-- Only service role can insert/update conversions (via webhook/API postback)
CREATE POLICY "Service role can manage conversions"
  ON public.conversions FOR ALL
  USING (false) -- Disable for normal auth users
  WITH CHECK (false);
