alter table public.employees enable row level security;

drop policy if exists "employees_select" on public.employees;
drop policy if exists "employees_insert" on public.employees;
drop policy if exists "employees_update" on public.employees;
drop policy if exists "employees_delete" on public.employees;

create policy "employees_select"
on public.employees
for select
to anon, authenticated
using (true);

create policy "employees_insert"
on public.employees
for insert
to anon, authenticated
with check (true);

create policy "employees_update"
on public.employees
for update
to anon, authenticated
using (true)
with check (true);

create policy "employees_delete"
on public.employees
for delete
to anon, authenticated
using (true);