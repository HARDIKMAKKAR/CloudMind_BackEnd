const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let services = [
  { id: 1, name: "Auth API", status: "Running", region: "ap-south-1" }
];

app.get('/services', (req, res) => {
  res.json(services);
});

app.post('/deploy', (req, res) => {

  const service = {
    id: services.length + 1,
    name: req.body.name,
    status: "Deploying",
    region: req.body.region
  };

  services.push(service);

  res.json({ message: "Service deployment started", service });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});