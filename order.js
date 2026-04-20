const { Order } = require('./db')

// CREATE
async function create(data) {
  return await Order.create(data)
}

// LIST
async function list() {
  return await Order.find()
}

// GET ONE
async function get(id) {
  return await Order.findById(id)
}

// UPDATE
async function edit(id, data) {
  return await Order.findByIdAndUpdate(id, data, { new: true })
}

// DELETE
async function destroy(id) {
  return await Order.findByIdAndDelete(id)
}

module.exports = {
  create,
  list,
  get,
  edit,
  destroy
}