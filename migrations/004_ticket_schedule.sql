alter table tickets add column if not exists scheduled_at timestamptz;

update tickets
set scheduled_at = created_at + (sla_hours * interval '1 hour')
where scheduled_at is null;

update tickets
set scheduled_at = date_trunc('day', now() + interval '1 day') + interval '10 hours'
where id in ('TCK-104', 'TCK-120', 'TCK-200', 'TCK-201');

update tickets
set scheduled_at = date_trunc('day', now() + interval '1 day') + interval '14 hours 30 minutes'
where id in ('TCK-108', 'TCK-131');

create index if not exists idx_tickets_scheduled on tickets(scheduled_at);
