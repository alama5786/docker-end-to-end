const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const mongoUrl = process.env.MONGO_URL || 'mongodb://mongo:27017/employees';

mongoose.connect(mongoUrl, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('MongoDB connected');
}).catch(err => {
  console.error('MongoDB connection error:', err);
});

const EmployeeSchema = new mongoose.Schema({
  name: String,
  role: String,
  createdAt: { type: Date, default: Date.now }
});
const Employee = mongoose.model('Employee', EmployeeSchema);

app.get('/', (req, res) => res.send('Employee API is running'));

app.post('/employee', async (req, res) => {
  try {
    const emp = new Employee(req.body);
    await emp.save();
    return res.status(201).json(emp);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.get('/employees', async (req, res) => {
  const list = await Employee.find().sort({ createdAt: -1 });
  res.json(list);
});

// simple health endpoint
app.get('/health', (req, res) => res.json({ status: 'ok' }));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server listening on ${port}`));
