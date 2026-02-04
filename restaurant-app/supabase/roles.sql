create or replace function public.has_role(roles text[])
returns boolean
language plpgsql
stable
security definer
as $$
declare
  r text;
begin
  select role into r from public.users where id = auth.uid();
  if r is null then
    return false;
  end if;
  return r = any (roles);
end;
$$;
