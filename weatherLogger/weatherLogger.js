
const fs = require('fs');
const { EventEmitter } = require('events');

const emitter = new EventEmitter();
const FILE = 'weather.json';


emitter.on('fetch', (weatherData) => {
  try {
    const temp = weatherData.current.temperature_c;
    const city = weatherData.location.city;
    console.log(`Current temperature in ${city}: ${temp}°C`);
  } catch (e) {
    console.error('Malformed weather data:', e.message);
  }
});


emitter.on('error', (err) => {
  console.error('Error event received:', err.message || err);
});


console.log('weatherLogger: reading file...');
fs.readFile(FILE, 'utf8', (err, raw) => {
  if (err) {
   
    emitter.emit('error', err);
    return;
  }

  try {
    const parsed = JSON.parse(raw);
 
    emitter.emit('fetch', parsed);
  } catch (parseErr) {
    emitter.emit('error', parseErr);
  }
});
