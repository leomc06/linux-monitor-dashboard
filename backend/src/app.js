const express = require('express');

const cors = require('cors');

const { exec } = require('child_process');

const app = express();

app.use(cors());


// CPU
app.get('/cpu', (req, res) => {

  exec("top -bn1 | grep 'Cpu(s)'", (err, stdout) => {

    if (err) {

      return res.status(500).json({
        erro: err.message
      });
    }

    res.json({
      cpu: stdout
    });
  });
});


// RAM
app.get('/memory', (req, res) => {

  exec("free -h", (err, stdout) => {

    if (err) {

      return res.status(500).json({
        erro: err.message
      });
    }

    res.json({
      memory: stdout
    });
  });
});


// DISCO
app.get('/disk', (req, res) => {

  exec("df -h", (err, stdout) => {

    if (err) {

      return res.status(500).json({
        erro: err.message
      });
    }

    res.json({
      disk: stdout
    });
  });
});


// UPTIME
app.get('/uptime', (req, res) => {

  exec("uptime", (err, stdout) => {

    if (err) {

      return res.status(500).json({
        erro: err.message
      });
    }

    res.json({
      uptime: stdout
    });
  });
});


// DOCKER CONTAINERS
app.get('/containers', (req, res) => {

  exec("docker ps", (err, stdout) => {

    if (err) {

      return res.status(500).json({
        erro: err.message
      });
    }

    res.json({
      containers: stdout
    });
  });
});


app.listen(4000, () => {

  console.log('Monitoring API rodando 🚀');
});
