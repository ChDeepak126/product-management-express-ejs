import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const mongoUri = process.env.MONGO_URI;
if (!mongoUri) {
  throw new Error('MONGO_URI is required. Add it to the .env file.');
}

const app = express();
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

const fields = ['name', 'price', 'category', 'stock'];
const Item = mongoose.model('Product', new mongoose.Schema({ name: String, price: Number, category: String, stock: Number }));

app.get('/', async (req, res) => {
  const items = await Item.find();
  const edit = req.query.edit ? await Item.findById(req.query.edit) : null;
  res.render('index', { items, edit, fields });
});
app.post('/add', async (req, res) => { await Item.create(req.body); res.redirect('/'); });
app.post('/update/:id', async (req, res) => { await Item.findByIdAndUpdate(req.params.id, req.body); res.redirect('/'); });
app.post('/delete/:id', async (req, res) => { await Item.findByIdAndDelete(req.params.id); res.redirect('/'); });

mongoose
  .connect(mongoUri)
  .then(() => {
    const port = process.env.PORT || 3000;
    app.listen(port, () => console.log(`http://localhost:${port}`));
  })
  .catch((error) => {
    console.error('Failed to connect to MongoDB', error);
    process.exitCode = 1;
  });
