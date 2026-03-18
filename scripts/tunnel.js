const fs = require('fs');
const path = require('path');
const localtunnel = require('localtunnel');

const port = Number(process.env.PORT || 3000);
const outputPath = path.join(__dirname, '..', 'public-url.txt');

async function startTunnel() {
  const tunnel = await localtunnel({ port });
  fs.writeFileSync(outputPath, `${tunnel.url}\n`, 'utf8');
  console.log(`Public URL: ${tunnel.url}`);

  tunnel.on('close', () => {
    console.log('Tunnel closed');
  });
}

startTunnel().catch((error) => {
  console.error('Failed to start tunnel:', error);
  process.exit(1);
});
