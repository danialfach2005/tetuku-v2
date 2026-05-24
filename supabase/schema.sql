-- Tetuku.id Database Schema
-- Run this in your Supabase SQL Editor

-- 1. Enable pgcrypto for generating unique hashes
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 2. Create Products Table
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    name TEXT NOT NULL,
    marketplace TEXT NOT NULL,
    base_url TEXT NOT NULL,
    estimated_commission NUMERIC NOT NULL DEFAULT 0,
    popularity INTEGER NOT NULL DEFAULT 0
);

-- 3. Create Clicks Table (Tracking)
CREATE TABLE IF NOT EXISTS public.clicks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
    tracking_id TEXT NOT NULL,
    ip_hash TEXT NOT NULL,
    user_agent TEXT NOT NULL,
    is_fraud BOOLEAN DEFAULT FALSE
);

-- 4. Create Conversions Table (Commission tracking)
CREATE TABLE IF NOT EXISTS public.conversions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    click_id UUID REFERENCES public.clicks(id) ON DELETE CASCADE,
    revenue NUMERIC NOT NULL DEFAULT 0,
    status TEXT DEFAULT 'pending'
);

-- 5. Enable Row Level Security (RLS)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clicks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversions ENABLE ROW LEVEL SECURITY;

-- 6. RLS Policies

-- PRODUCTS: Anyone can read products
CREATE POLICY "Products are readable by everyone" 
ON public.products FOR SELECT 
USING (true);

-- CLICKS: 
-- Anyone/Anonymous can insert a click (needed for Edge Function redirect tracking)
CREATE POLICY "Anyone can insert clicks" 
ON public.clicks FOR INSERT 
WITH CHECK (true);

-- Users can only see their own tracked clicks
CREATE POLICY "Users can view their own tracked clicks" 
ON public.clicks FOR SELECT 
USING (auth.uid()::text = tracking_id);

-- CONVERSIONS: 
-- Users can only view their own conversions (through joined click)
CREATE POLICY "Users can view their own conversions" 
ON public.conversions FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM public.clicks 
    WHERE public.clicks.id = public.conversions.click_id 
    AND public.clicks.tracking_id = auth.uid()::text
  )
);

-- 7. Insert Mock Data (For testing the E2E flow and Dashboard)
INSERT INTO public.products (id, name, marketplace, base_url, estimated_commission, popularity)
VALUES 
    ('550e8400-e29b-41d4-a716-446655440000', 'Wireless Noise-Cancelling Headphones Pro', 'Amazon', 'https://amazon.com/dp/mock', 25.00, 85),
    ('550e8400-e29b-41d4-a716-446655440001', 'Ergonomic Office Chair (Mesh)', 'Tokopedia', 'https://tokopedia.com/mock', 15.00, 60),
    ('550e8400-e29b-41d4-a716-446655440002', 'Mechanical Gaming Keyboard RGB', 'Shopee', 'https://shopee.co.id/mock', 12.00, 95);
