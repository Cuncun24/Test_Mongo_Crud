import request from 'supertest'
import mongoose from 'mongoose'
import app from '../app.js'

let productoId

afterAll(async () => {
  await mongoose.connection.close()
})

describe('API CRUD Productos', () => {

  test('Crear producto', async () => {
    const res = await request(app)
      .post('/api/productos')
      .send({
        codigo: 1002,
        nombre: 'Camiseta Negra',
        precio: 45000,
        categoria: 'Ropa'
      })

    expect(res.statusCode).toBe(201)
    expect(res.body).toHaveProperty('_id')

    productoId = res.body._id
  })

  test('Listar productos', async () => {
    const res = await request(app).get('/api/productos')
    expect(res.statusCode).toBe(200)
    expect(Array.isArray(res.body)).toBe(true)
  })

  test('Obtener producto por ID', async () => {
    const res = await request(app).get(`/api/productos/${productoId}`)
    expect(res.statusCode).toBe(200)
    expect(res.body._id).toBe(productoId)
  })

  test('Actualizar producto', async () => {
  const res = await request(app)
    .put(`/api/productos/${productoId}`)
    .send({
      precio: 50000,
      categoria: 'Ropa'
    })

  expect(res.statusCode).toBe(200)
})

  test('Eliminar producto', async () => {
    const res = await request(app)
      .delete(`/api/productos/${productoId}`)

    expect(res.statusCode).toBe(200)
  })

})