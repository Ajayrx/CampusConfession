-- Create confessions table for anonymous posts
CREATE TABLE public.confessions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  pseudonym TEXT NOT NULL,
  content TEXT NOT NULL,
  tag TEXT NOT NULL,
  image_url TEXT,
  reactions JSONB NOT NULL DEFAULT '{"heart": 0, "laugh": 0, "cry": 0, "eyes": 0, "fire": 0}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security (but allow public access since it's anonymous)
ALTER TABLE public.confessions ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (anonymous app)
CREATE POLICY "Anyone can view confessions" 
ON public.confessions 
FOR SELECT 
USING (true);

CREATE POLICY "Anyone can create confessions" 
ON public.confessions 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Anyone can update reactions" 
ON public.confessions 
FOR UPDATE 
USING (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_confessions_updated_at
BEFORE UPDATE ON public.confessions
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create index for better performance on tag filtering
CREATE INDEX idx_confessions_tag ON public.confessions(tag);
CREATE INDEX idx_confessions_created_at ON public.confessions(created_at DESC);