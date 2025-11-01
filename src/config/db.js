import mongoose from "mongoose"

 

export const DBConnection = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('CONECTADO A LA BD')
  } catch (e) {
    console.error('NO SE PUDO CONECTAR A LA BD', e.message)
    process.exit(-1)
  }
}