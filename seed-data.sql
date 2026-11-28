insert into public.employees (
  employee_number,
  full_name,
  gender,
  position,
  department,
  email,
  phone,
  join_date,
  employment_status
)
select
  'EMP' || lpad(n::text, 3, '0'),
  'Pegawai ' || lpad(n::text, 3, '0'),
  case when n % 2 = 0 then 'Perempuan' else 'Laki-laki' end,
  case (n - 1) % 8
    when 0 then 'Direktur'
    when 1 then 'Manager'
    when 2 then 'Supervisor'
    when 3 then 'Staff Administrasi'
    when 4 then 'Staff Keuangan'
    when 5 then 'Staff IT'
    when 6 then 'Staff HRD'
    else 'Staff Operasional'
  end,
  case n % 3
    when 0 then 'Umum'
    when 1 then 'Keuangan'
    else 'Operasional'
  end,
  'pegawai' || lpad(n::text, 3, '0') || '@example.com',
  '08120000' || lpad(n::text, 4, '0'),
  date '2024-01-01' + (n - 1),
  case
    when n % 10 = 0 then 'Nonaktif'
    else 'Aktif'
  end
from generate_series(1, 50) as n
on conflict (employee_number) do update
set gender = coalesce(employees.gender, excluded.gender),
    position = coalesce(employees.position, excluded.position),
    department = coalesce(employees.department, excluded.department),
    join_date = coalesce(employees.join_date, excluded.join_date),
    employment_status = case
      when employees.employment_status = 'Cuti'
        and employees.email = excluded.email
      then excluded.employment_status
      else employees.employment_status
    end;