const express = require('express');

const app = express();

app.use('/dashboard', (req,res) => {
  res.send('Hello from the dashboard');
});

app.use('/hello', (req,res) => {
   res.send('Hello from the /hello endpoint');
});

app.use('/test', (req,res) => {
res.send('Hello response from the /test endpoint');
});

app.listen(7777,() => {
    console.log('Server is running on port 7777');
});