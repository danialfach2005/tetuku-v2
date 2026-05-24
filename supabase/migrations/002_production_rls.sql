-- ============================================================
-- tetuku.id — Production RLS Policies & Hardening
-- ============================================================

-- First, ensure all tables have RLS enabled
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.affiliate_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.click_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlist_items ENABLE ROW LEVEL SECURITY;

-- Drop existing permissive or initial policies to start fresh
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can view own links" ON public.affiliate_links;
DROP POLICY IF EXISTS "Users can create own links" ON public.affiliate_links;
DROP POLICY IF EXISTS "Users can delete own links" ON public.affiliate_links;
DROP POLICY IF EXISTS "Users can view own click logs" ON public.click_logs;
DROP POLICY IF EXISTS "Service role can insert click logs" ON public.click_logs;
DROP POLICY IF EXISTS "Users can view own wishlist" ON public.wishlist_items;
DROP POLICY IF EXISTS "Users can add to own wishlist" ON public.wishlist_items;
DROP POLICY IF EXISTS "Users can remove from own wishlist" ON public.wishlist_items;

-- ─── 1. PROFILES (users) ──────────────────────────────────────
-- SELECT: user can read own row
CREATE POLICY "profiles_select_own"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

-- UPDATE: only own row
CREATE POLICY "profiles_update_own"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

-- ─── 2. AFFILIATE LINKS ───────────────────────────────────────
-- SELECT: auth.uid() = user_id
CREATE POLICY "affiliate_links_select_own"
  ON public.affiliate_links FOR SELECT
  USING (auth.uid() = user_id);

-- INSERT: auth.uid() = user_id
CREATE POLICY "affiliate_links_insert_own"
  ON public.affiliate_links FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- DELETE: auth.uid() = user_id
CREATE POLICY "affiliate_links_delete_own"
  ON public.affiliate_links FOR DELETE
  USING (auth.uid() = user_id);

-- UPDATE: prevent updates to critical fields or allow own updates
CREATE POLICY "affiliate_links_update_own"
  ON public.affiliate_links FOR UPDATE
  USING (auth.uid() = user_id);

-- ─── 3. CLICK LOGS ────────────────────────────────────────────
-- INSERT: public allowed (for tracking via Edge Function / client)
CREATE POLICY "click_logs_insert_public"
  ON public.click_logs FOR INSERT
  WITH CHECK (true);

-- SELECT: ONLY owner via link_owner_id
CREATE POLICY "click_logs_select_own"
  ON public.click_logs FOR SELECT
  USING (auth.uid() = link_owner_id);

-- No UPDATE or DELETE allowed for click logs (immutable audit trail)

-- ─── 4. WISHLIST ──────────────────────────────────────────────
-- SELECT: auth.uid() = user_id
CREATE POLICY "wishlist_select_own"
  ON public.wishlist_items FOR SELECT
  USING (auth.uid() = user_id);

-- INSERT: auth.uid() = user_id
CREATE POLICY "wishlist_insert_own"
  ON public.wishlist_items FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- DELETE: auth.uid() = user_id
CREATE POLICY "wishlist_delete_own"
  ON public.wishlist_items FOR DELETE
  USING (auth.uid() = user_id);

-- ─── 5. PRODUCTS (Optional Table) ─────────────────────────────
-- If we ever cache products in the DB, they should be public read-only.
CREATE TABLE IF NOT EXISTS public.products (
  id            TEXT PRIMARY KEY,
  marketplace   TEXT NOT NULL,
  title         TEXT NOT NULL,
  price         NUMERIC NOT NULL,
  currency      TEXT DEFAULT 'IDR',
  image_url     TEXT,
  url           TEXT NOT NULL,
  rating        NUMERIC,
  review_count  INTEGER,
  sold_count    INTEGER,
  shop_name     TEXT,
  location      TEXT,
  discount      INTEGER,
  updated_at    TIMESTAMPTZ DEFAULT now() NOT NULL
);

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "products_select_public"
  ON public.products FOR SELECT
  USING (true);

-- Only service role can insert/update products
CREATE POLICY "products_service_role_all"
  ON public.products FOR ALL
  USING (false) -- Disable for normal auth users
  WITH CHECK (false);
