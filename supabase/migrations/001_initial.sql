-- ============================================================
-- tetuku.id — Initial Database Schema
-- Run this in Supabase SQL Editor or via `supabase db push`
-- ============================================================

-- ─── Extensions ──────────────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── Profiles (extends auth.users) ───────────────────────────
CREATE TABLE IF NOT EXISTS public.profiles (
  id           UUID        PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email        TEXT        UNIQUE NOT NULL,
  name         TEXT        NOT NULL,
  avatar_url   TEXT,
  created_at   TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at   TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- ─── Affiliate Links ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.affiliate_links (
  id             UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id        UUID        NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  tracking_id    TEXT        UNIQUE NOT NULL,
  original_url   TEXT        NOT NULL,
  marketplace    TEXT        NOT NULL CHECK (marketplace IN ('SHOPEE', 'TOKOPEDIA', 'AMAZON', 'LAZADA')),
  product_id     TEXT        NOT NULL,
  product_title  TEXT,
  product_image  TEXT,
  created_at     TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at     TIMESTAMPTZ DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_affiliate_links_user_id    ON public.affiliate_links(user_id);
CREATE INDEX IF NOT EXISTS idx_affiliate_links_tracking_id ON public.affiliate_links(tracking_id);

-- ─── Click Logs ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.click_logs (
  id                  UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  affiliate_link_id   UUID        NOT NULL REFERENCES public.affiliate_links(id) ON DELETE CASCADE,
  link_owner_id       UUID        NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  ip_address          TEXT,
  user_agent          TEXT,
  referer             TEXT,
  marketplace         TEXT        NOT NULL,
  clicked_at          TIMESTAMPTZ DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_click_logs_link_owner_id      ON public.click_logs(link_owner_id);
CREATE INDEX IF NOT EXISTS idx_click_logs_affiliate_link_id  ON public.click_logs(affiliate_link_id);
CREATE INDEX IF NOT EXISTS idx_click_logs_clicked_at         ON public.click_logs(clicked_at DESC);

-- ─── Wishlist ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.wishlist_items (
  id            UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID        NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  product_id    TEXT        NOT NULL,
  marketplace   TEXT        NOT NULL,
  product_data  JSONB       NOT NULL,
  added_at      TIMESTAMPTZ DEFAULT now() NOT NULL,
  UNIQUE(user_id, product_id, marketplace)
);

CREATE INDEX IF NOT EXISTS idx_wishlist_user_id ON public.wishlist_items(user_id);

-- ─── Auto-update updated_at ───────────────────────────────────
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER affiliate_links_updated_at
  BEFORE UPDATE ON public.affiliate_links
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ─── Auto-create profile on signup ───────────────────────────
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ─── Row Level Security ───────────────────────────────────────
ALTER TABLE public.profiles       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.affiliate_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.click_logs      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlist_items  ENABLE ROW LEVEL SECURITY;

-- profiles
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- affiliate_links
CREATE POLICY "Users can view own links"
  ON public.affiliate_links FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own links"
  ON public.affiliate_links FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own links"
  ON public.affiliate_links FOR DELETE USING (auth.uid() = user_id);

-- click_logs (read-only for link owners; inserts done via service role in Edge Function)
CREATE POLICY "Users can view own click logs"
  ON public.click_logs FOR SELECT USING (auth.uid() = link_owner_id);

-- Allow service role to insert click logs (Edge Function uses service role key)
CREATE POLICY "Service role can insert click logs"
  ON public.click_logs FOR INSERT WITH CHECK (true);

-- wishlist_items
CREATE POLICY "Users can view own wishlist"
  ON public.wishlist_items FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can add to own wishlist"
  ON public.wishlist_items FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can remove from own wishlist"
  ON public.wishlist_items FOR DELETE USING (auth.uid() = user_id);
