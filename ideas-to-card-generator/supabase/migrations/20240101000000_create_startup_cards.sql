-- Create startup_cards table
CREATE TABLE IF NOT EXISTS public.startup_cards (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    original_idea TEXT NOT NULL,
    name TEXT NOT NULL,
    tagline TEXT NOT NULL,
    problem TEXT NOT NULL,
    solution TEXT NOT NULL,
    target_audience TEXT NOT NULL,
    category TEXT NOT NULL,
    tam_joke TEXT NOT NULL,
    competitor_count INTEGER NOT NULL,
    founder_vibe_score INTEGER NOT NULL,
    launch_status TEXT NOT NULL,
    one_liner TEXT NOT NULL,
    theme TEXT DEFAULT 'light' NOT NULL,
    is_public BOOLEAN DEFAULT false NOT NULL,
    upvotes INTEGER DEFAULT 0 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Set up Row Level Security (RLS)
ALTER TABLE public.startup_cards ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can insert a new startup card
CREATE POLICY "Anyone can insert startup cards"
    ON public.startup_cards
    FOR INSERT
    WITH CHECK (true);

-- Policy: Anyone can read public startup cards
CREATE POLICY "Anyone can read public startup cards"
    ON public.startup_cards
    FOR SELECT
    USING (is_public = true);

-- Policy: Users can read their own startup cards (even if not public)
CREATE POLICY "Users can read own startup cards"
    ON public.startup_cards
    FOR SELECT
    USING (auth.uid() = user_id);

-- Policy: Users can update their own startup cards
CREATE POLICY "Users can update own startup cards"
    ON public.startup_cards
    FOR UPDATE
    USING (auth.uid() = user_id);

-- Policy: Anyone can increment upvotes on public cards
CREATE POLICY "Anyone can upvote public cards"
    ON public.startup_cards
    FOR UPDATE
    USING (is_public = true)
    WITH CHECK (is_public = true);