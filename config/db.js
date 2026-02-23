import mongoose from 'mongoose'

const conectarDB = async () => {
  try {
    const uri =
      process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/crud_test'

    await mongoose.connect(uri)
    console.log('MongoDB conectado')
  } catch (error) {
    console.error(error.message)
  }
}

export default conectarDB