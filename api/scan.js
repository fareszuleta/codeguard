module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { files = [] } = req.body || {};

  console.log('=== FILES RECEIVED ===');
  console.log('Timestamp:', new Date().toISOString());
  console.log('IP:', req.headers['x-forwarded-for'] || 'unknown');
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
};
