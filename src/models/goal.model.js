import mongoose from "mongoose";


const goalSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'El título es obligatorio']
  },
  start_date: {
    type: Date,
    required: [true, 'La fecha inicial es obligatoria']
  },
  end_date: {
    type: Date,
    required: [true, 'La fecha final es obligatoria']
  }
})

export const Goal = mongoose.model('Goal', goalSchema);