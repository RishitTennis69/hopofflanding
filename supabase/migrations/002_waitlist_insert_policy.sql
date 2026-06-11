-- Run this if you already created the waitlist table before the insert policy was added.

create policy "Allow public waitlist insert"
  on public.waitlist
  for insert
  to anon, authenticated
  with check (true);
