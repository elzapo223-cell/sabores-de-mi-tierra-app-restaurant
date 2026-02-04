alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.inventory_movements enable row level security;
alter table public.reservations enable row level security;
alter table public.recipes enable row level security;
alter table public.recipe_items enable row level security;
alter table public.tables enable row level security;
alter table public.settings enable row level security;
alter table public.settings_audit enable row level security;

drop policy if exists select_products_authenticated on public.products;
drop policy if exists insert_products_authenticated on public.products;
drop policy if exists update_products_authenticated on public.products;
create policy select_products_role on public.products
for select to authenticated using (public.has_role(array['admin','waiter','customer']));
create policy insert_products_role on public.products
for insert to authenticated with check (public.has_role(array['admin']));
create policy update_products_role on public.products
for update to authenticated using (public.has_role(array['admin'])) with check (public.has_role(array['admin']));

drop policy if exists select_orders_authenticated on public.orders;
drop policy if exists insert_orders_authenticated on public.orders;
drop policy if exists update_orders_authenticated on public.orders;
create policy select_orders_role on public.orders
for select to authenticated using (public.has_role(array['admin','waiter']));
create policy insert_orders_role on public.orders
for insert to authenticated with check (public.has_role(array['admin','waiter']));
create policy update_orders_role on public.orders
for update to authenticated using (public.has_role(array['admin','waiter'])) with check (public.has_role(array['admin','waiter']));
create policy delete_orders_role on public.orders
for delete to authenticated using (public.has_role(array['admin']));

drop policy if exists select_order_items_authenticated on public.order_items;
drop policy if exists insert_order_items_authenticated on public.order_items;
drop policy if exists update_order_items_authenticated on public.order_items;
create policy select_order_items_role on public.order_items
for select to authenticated using (public.has_role(array['admin','waiter']));
create policy insert_order_items_role on public.order_items
for insert to authenticated with check (public.has_role(array['admin','waiter']));
create policy update_order_items_role on public.order_items
for update to authenticated using (public.has_role(array['admin','waiter'])) with check (public.has_role(array['admin','waiter']));
create policy delete_order_items_role on public.order_items
for delete to authenticated using (public.has_role(array['admin']));

drop policy if exists select_inventory_authenticated on public.inventory_movements;
drop policy if exists insert_inventory_authenticated on public.inventory_movements;
create policy select_inventory_role on public.inventory_movements
for select to authenticated using (public.has_role(array['admin','waiter']));
create policy insert_inventory_role on public.inventory_movements
for insert to authenticated with check (public.has_role(array['admin','waiter']));

drop policy if exists select_reservations_authenticated on public.reservations;
drop policy if exists insert_reservations_authenticated on public.reservations;
drop policy if exists update_reservations_authenticated on public.reservations;
create policy select_reservations_role on public.reservations
for select to authenticated using (public.has_role(array['admin','waiter']));
create policy insert_reservations_role on public.reservations
for insert to authenticated with check (public.has_role(array['admin','waiter']));
create policy update_reservations_role on public.reservations
for update to authenticated using (public.has_role(array['admin','waiter'])) with check (public.has_role(array['admin','waiter']));

drop policy if exists select_recipes_authenticated on public.recipes;
drop policy if exists insert_recipes_admin on public.recipes;
drop policy if exists update_recipes_admin on public.recipes;
create policy select_recipes_role on public.recipes
for select to authenticated using (public.has_role(array['admin']));
create policy insert_recipes_role on public.recipes
for insert to authenticated with check (public.has_role(array['admin']));
create policy update_recipes_role on public.recipes
for update to authenticated using (public.has_role(array['admin'])) with check (public.has_role(array['admin']));

drop policy if exists select_recipe_items_authenticated on public.recipe_items;
drop policy if exists insert_recipe_items_admin on public.recipe_items;
drop policy if exists update_recipe_items_admin on public.recipe_items;
create policy select_recipe_items_role on public.recipe_items
for select to authenticated using (public.has_role(array['admin']));
create policy insert_recipe_items_role on public.recipe_items
for insert to authenticated with check (public.has_role(array['admin']));
create policy update_recipe_items_role on public.recipe_items
for update to authenticated using (public.has_role(array['admin'])) with check (public.has_role(array['admin']));

drop policy if exists select_tables_authenticated on public.tables;
drop policy if exists insert_tables_admin on public.tables;
drop policy if exists update_tables_admin on public.tables;
create policy select_tables_authenticated on public.tables
for select to authenticated using (public.has_role(array['admin']));
create policy insert_tables_admin on public.tables
for insert to authenticated with check (public.has_role(array['admin']));
create policy update_tables_admin on public.tables
for update to authenticated using (public.has_role(array['admin'])) with check (public.has_role(array['admin']));
create policy select_settings_admin on public.settings
for select to authenticated using (public.has_role(array['admin']));
create policy upsert_settings_admin on public.settings
for insert to authenticated with check (public.has_role(array['admin']));
create policy update_settings_admin on public.settings
for update to authenticated using (public.has_role(array['admin'])) with check (public.has_role(array['admin']));
create policy select_settings_audit_admin on public.settings_audit
for select to authenticated using (public.has_role(array['admin']));
create policy insert_settings_audit_admin on public.settings_audit
for insert to authenticated with check (public.has_role(array['admin']));
