const Products = require('./products')
const Orders = require('./orders')
const { Product } = require('./db')

// ---------------- PRODUCTS ----------------

exports.createProduct = async (req, res) => {
  try {
    const data = await Products.create(req.body)
    res.json(data)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

exports.listProducts = async (req, res) => {
  const data = await Products.list()
  res.json(data)
}

exports.getProduct = async (req, res) => {
  const data = await Products.get(req.params.id)
  res.json(data)
}

exports.editProduct = async (req, res) => {
  const data = await Products.edit(req.params.id, req.body)
  res.json(data)
}

exports.deleteProduct = async (req, res) => {
  await Products.destroy(req.params.id)
  res.json({ message: 'Deleted' })
}

// ---------------- ORDERS ----------------

exports.createOrder = async (req, res) => {
  try {
    const { buyerEmail, products } = req.body

    const foundProducts = await Product.find({
      _id: { $in: products }
    })

    const order = await Orders.create({
      buyerEmail,
      products: foundProducts,
      status: 'CREATED'
    })

    res.json(order)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

exports.listOrders = async (req, res) => {
  const data = await Orders.list()
  res.json(data)
}

exports.editOrder = async (req, res) => {
  const data = await Orders.edit(req.params.id, req.body)
  res.json(data)
}

exports.deleteOrder = async (req, res) => {
  await Orders.destroy(req.params.id)
  res.json({ message: 'Deleted' })
}