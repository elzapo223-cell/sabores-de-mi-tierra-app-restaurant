create or replace function public.create_order_with_items(
  p_user_id uuid,
  p_table_number int,
  p_items jsonb
) returns uuid
language plpgsql
security definer
as $$
declare
  new_order_id uuid;
  item jsonb;
  has_recipe boolean;
begin
  insert into public.orders(user_id, table_number, status, total_amount)
  values (p_user_id, p_table_number, 'pending', 0)
  returning id into new_order_id;

  for item in select * from jsonb_array_elements(p_items) loop
    insert into public.order_items(order_id, product_id, name, unit_price, quantity)
    values (
      new_order_id,
      item->>'product_id',
      item->>'name',
      (item->>'unit_price')::numeric,
      (item->>'quantity')::int
    );

    select exists(
      select 1
      from public.recipes r
      join public.recipe_items ri on ri.recipe_id = r.id
      where r.dish_id = item->>'product_id'
    ) into has_recipe;

    if has_recipe then
      for item_rec in
        select ri.ingredient_id, ri.quantity
        from public.recipes r
        join public.recipe_items ri on ri.recipe_id = r.id
        where r.dish_id = item->>'product_id'
      loop
        update public.products
          set current_stock = greatest(0, current_stock - (item_rec.quantity * (item->>'quantity')::int))
          where id = item_rec.ingredient_id;
        insert into public.inventory_movements(product_id, type, quantity, reason)
        values (item_rec.ingredient_id, 'out', (item_rec.quantity * (item->>'quantity')::int), 'sale');
      end loop;
    else
      update public.products
        set current_stock = greatest(0, current_stock - (item->>'quantity')::int)
        where id = item->>'product_id';
      insert into public.inventory_movements(product_id, type, quantity, reason)
      values (item->>'product_id', 'out', (item->>'quantity')::int, 'sale');
    end if;
  end loop;

  update public.orders
    set total_amount = coalesce((
      select sum(unit_price * quantity)
      from public.order_items
      where order_id = new_order_id
    ), 0)
  where id = new_order_id;

  return new_order_id;
end;
$$;
