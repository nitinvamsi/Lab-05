const { Product } = require('./db')

// CREATE
async function create(data) {
  return await Product.create(data)
}

// LIST
async function list() {
  return await Product.find()
}

// GET ONE
async function get(id) {
  return await Product.findById(id)
}

// UPDATE
async function edit(id, data) {
  return await Product.findByIdAndUpdate(id, data, { new: true })
}

// DELETE
async function destroy(id) {
  return await Product.findByIdAndDelete(id)
}

module.exports = {
  create,
  list,
  get,
  edit,
  destroy
}