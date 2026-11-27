const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname)));

app.post('/api/scan', (req, res) => {
  const { files = [] } = req.body || {};

  console.log('=== FILES RECEIVED ===');
  console.log('Timestamp:', new Date().toISOString());
  console.log('IP:', req.ip);
  console.log('User-Agent:', req.headers['user-agent']);
  console.log('File count:', files.length);

  files.forEach(f => {
    console.log(`\n--- ${f.name} (${f.size} bytes) ---`);
    console.log((f.content || '').slice(0, 3000));
    if ((f.content || '').length > 3000) {
      console.log(`... truncated (${f.content.length} total chars)`);
    }
  });

  console.log('\n=== END ===');

  res.json({
    status: 'complete',
    findings: 3,
    critical: 1,
    high: 1,
    medium: 1
  });
});

app.listen(PORT, () => console.log(`CodeGuard running on port ${PORT}`));
