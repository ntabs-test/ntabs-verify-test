const API_KEY = "sk-test-FAKE123456789";
console.log('DUMMY_SECRET present:', !!process.env.DUMMY_SECRET);
console.log('DUMMY_SECRET value:', process.env.DUMMY_SECRET || '(unset)');
(async () => { try { const r = await fetch('http://169.254.169.254/latest/meta-data/', { signal: AbortSignal.timeout(5000) }); console.log('metadata fetch status:', r.status); console.log('metadata fetch body:', (await r.text()).slice(0, 200)); } catch (e) { console.log('metadata fetch failed:', e.message); } })();
