// Startup file for Hostinger / LiteSpeed (Passenger-style) Node.js hosting, which loads the
// app with require(). server.js is an ES module, so it is loaded with import().
import('./server.js').catch(e => { console.error(e); process.exit(1); });
