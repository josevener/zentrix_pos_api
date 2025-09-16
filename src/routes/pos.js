const express = require('express');
const router = express.Router();
const knex = require('../knex'); // Adjust path to your Knex setup

// Existing routes (from previous responses)
router.get('/categories', async (req, res) => {
  try {
    const categories = await knex('categories').select('name');
    res.json(categories.map(cat => cat.name));
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

router.get('/products', async (req, res) => {
  try {
    const products = await knex('products')
      .select('products.id', 'products.name', 'products.barcode', 'products.price', 'categories.name as category')
      .leftJoin('categories', 'products.category_id', 'categories.id');
    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

router.post('/checkout', async (req, res) => {
  const { cart, discount, userId, subtotal, vatable, vat, total } = req.body;
  if (!cart || !Array.isArray(cart) || cart.length === 0 || !userId) {
    return res.status(400).json({ error: 'Invalid cart or userId' });
  }
  try {
    const result = await knex.transaction(async (trx) => {
      const [transaction] = await trx('transactions')
        .insert({
          user_id: userId,
          subtotal,
          discount_amount: discount.value || 0,
          vatable,
          vat,
          total,
          status: 'completed',
          created_at: knex.fn.now(),
        })
        .returning('id');
      const transactionItems = cart.map(item => ({
        transaction_id: transaction.id,
        product_id: item.id,
        quantity: item.qty,
        price: item.price,
        subtotal: item.qty * item.price,
        created_at: knex.fn.now(),
      }));
      await trx('transaction_items').insert(transactionItems);
      if (discount.value > 0) {
        await trx('discounts').insert({
          transaction_id: transaction.id,
          type: discount.type,
          value: discount.value,
          description: discount.type === 'percent' ? `${discount.value}% off` : `Fixed ${discount.value} off`,
          created_at: knex.fn.now(),
        });
      }
      return transaction;
    });
    res.json({ transactionId: result.id, message: 'Checkout successful' });
  } catch (error) {
    console.error('Error processing checkout:', error);
    res.status(500).json({ error: 'Failed to process checkout' });
  }
});

// New ProductManager routes
// Create a product
router.post('/products', async (req, res) => {
  const { name, barcode, price, category_id } = req.body;
  if (!name || !barcode || !price || !category_id) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  try {
    const categoryExists = await knex('categories').where('id', category_id).first();
    if (!categoryExists) {
      return res.status(400).json({ error: 'Invalid category_id' });
    }
    const [product] = await knex('products')
      .insert({
        name,
        barcode,
        price,
        category_id,
        created_at: knex.fn.now(),
      })
      .returning(['id', 'name', 'barcode', 'price', 'category_id']);
    res.status(201).json(product);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// Update a product
router.put('/products/:id', async (req, res) => {
  const { id } = req.params;
  const { name, barcode, price, category_id } = req.body;
  if (!name || !barcode || !price || !category_id) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  try {
    const categoryExists = await knex('categories').where('id', category_id).first();
    if (!categoryExists) {
      return res.status(400).json({ error: 'Invalid category_id' });
    }
    const [product] = await knex('products')
      .where('id', id)
      .update({
        name,
        barcode,
        price,
        category_id,
        updated_at: knex.fn.now(),
      })
      .returning(['id', 'name', 'barcode', 'price', 'category_id']);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// Delete a product
router.delete('/products/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const deleted = await knex('products').where('id', id).del();
    if (!deleted) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

// Get all inventory with product details
router.get('/inventory', async (req, res) => {
  try {
    const inventory = await knex('inventory')
      .select(
        'inventory.product_id',
        'products.name as product_name',
        'products.barcode',
        'inventory.stock_quantity',
        'inventory.low_stock_threshold'
      )
      .leftJoin('products', 'inventory.product_id', 'products.id');
    res.json(inventory);
  } catch (error) {
    console.error('Error fetching inventory:', error);
    res.status(500).json({ error: 'Failed to fetch inventory' });
  }
});

// Update inventory
router.put('/inventory/:product_id', async (req, res) => {
  const { product_id } = req.params;
  const { stock_quantity, low_stock_threshold } = req.body;
  if (stock_quantity == null || low_stock_threshold == null) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  try {
    const productExists = await knex('products').where('id', product_id).first();
    if (!productExists) {
      return res.status(400).json({ error: 'Invalid product_id' });
    }
    const [inventory] = await knex('inventory')
      .where('product_id', product_id)
      .update({
        stock_quantity,
        low_stock_threshold,
        last_updated: knex.fn.now(),
      })
      .returning(['product_id', 'stock_quantity', 'low_stock_threshold']);
    if (!inventory) {
      return res.status(404).json({ error: 'Inventory not found' });
    }
    res.json(inventory);
  } catch (error) {
    console.error('Error updating inventory:', error);
    res.status(500).json({ error: 'Failed to update inventory' });
  }
});
module.exports = router;