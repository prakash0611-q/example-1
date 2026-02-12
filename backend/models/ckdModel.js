const brain = require("brain.js");

const net = new brain.NeuralNetwork();

// Dummy trained model (simulated)
net.train([
  {
    input: {
      chromium: 0.12,
      ph: 6.8,
      tds: 540,
      fluoride: 1.2,
      cadmium: 0.004,
      exposure: 12
    },
    output: { high: 1 }
  },
  {
    input: {
      chromium: 0.02,
      ph: 7.2,
      tds: 300,
      fluoride: 0.5,
      cadmium: 0.001,
      exposure: 3
    },
    output: { low: 1 }
  }
]);

module.exports = net;
