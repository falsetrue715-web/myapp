const express = require('express');
const pool = require('./db');
const cors = require('cors');


const app = express();
app.use(cors());
app.use(express.json());

//GET ROUTE
app.get('/users', (req, res) => {
    pool.query('SELECT * FROM users', (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

//POST ROUTE
app.post('/users', (req, res) => {
    const {name, email} =  req.body;

    pool.query('INSERT INTO users (name, email) VALUES (?, ?)', [name, email],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'user ditambahkan!' });
    });
});

//PUT ROUTE
app.put('/users/:id', (req, res) => {
    const { name, email } = req.body;
    const { id } = req.params;

    pool.query(
        'UPDATE users SET name = ?, email = ? WHERE user_id = ?',
        [name, email, id],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: err.message });
            }
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'User not found!' });
            }
            res.json({ message: 'User updated!' });
        }
    );
});

//DELETE ROW 
app.delete('/users', (req, res) => {
    const {id} = req.params;

    pool.query('DELETE FROM users WHERE user_id = ?', [id],
        (err, result) => {
            if (err) { 
             console.error(err);
             return res.status(500).json ({ error: err.message });
        }
          if (result.affectedRows === 0) {
            return res.status(404).json ({ message: 'user not found!'});
          }
          res.json({message: 'user deleted!'});

 });
});


app.listen(5000, () => {
   console.log('Server running on port 5000');
});