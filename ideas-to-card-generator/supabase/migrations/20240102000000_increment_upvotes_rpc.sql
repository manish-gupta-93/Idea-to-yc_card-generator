-- Create an RPC to safely increment upvotes without race conditions
CREATE OR REPLACE FUNCTION increment_upvote(card_id UUID)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  UPDATE public.startup_cards
  SET upvotes = upvotes + 1
  WHERE id = card_id AND is_public = true;
END;
$$;
