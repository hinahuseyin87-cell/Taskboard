const db = require('./database.js');
const express = require('express');
const app = express();

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Contact Us
app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;
  db.run(
    `INSERT INTO messages (username, email, password) VALUES (?, ?, ?)`,
    [name, email, message],
    function (err) {
      if (err) {
        console.error(err);
        res.status(500).send('Error submitting message');
      } else {
        res.status(200).send('Message submitted successfully');
      }
    }
  );
});

// TaskBoard
app.get('/api/tasks', (req, res) => {
  db.all('SELECT * FROM tasks', [], (err, rows) => {
    if (err) {
      console.error(err);
      res.status(500).send('Error fetching tasks');
    } else {
      res.status(200).json(rows);
    }
  });
});

app.post('/api/tasks', (req, res) => {
  const { title, description, status } = req.body;
  db.run(
    `INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)`,
    [title, description, status],
    function (err) {
      if (err) {
        console.error(err);
        res.status(500).send('Error submitting task');
      } else {
        res.status(200).json({ id: this.lastID, title, description, status });
      }
    }
  );
});

app.delete('/api/tasks/:id', (req, res) => {
  db.run('DELETE FROM tasks WHERE id = ?', [req.params.id], function (err) {
    if (err) {
      console.error(err);
      res.status(500).send('Error deleting task');
    } else {
      res.status(200).json({ success: true });
    }
  });
});

// Register
app.post('/register', (req, res) => {
  const { username, email, password } = req.body;
  db.run(
    `INSERT INTO users (username, email, password) VALUES (?, ?, ?)`,
    [username, email, password],
    function (err) {
      if (err) {
        console.error(err);
        res.status(500).send('Error submitting registration. <a href="/register.html">Try again</a>');
      } else {
        res.redirect('/login.html');
      }
    }
  );
});

// Login
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  db.get(
    `SELECT * FROM users WHERE username = ? AND password = ?`,
    [username, password],
    (err, user) => {
      if (err) {
        console.error(err);
        res.status(500).send('Error logging in');
      } else if (user) {
        res.redirect('/board.html');
      } else {
        res.send('Invalid username or password! <a href="/login.html">Try again</a>');
      }
    }
  );
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
