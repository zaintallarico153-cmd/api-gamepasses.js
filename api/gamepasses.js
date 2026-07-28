// Vercel serverless function – deploy as /api/gamepasses.js
export default async function handler(req, res) {
  const { userId } = req.query;
  if (!userId) return res.status(400).json({ error: 'missing userId' });

  try {
    const response = await fetch(
      `https://inventory.roblox.com/v2/users/${userId}/inventory?assetTypes=34&limit=100`,
      { headers: { 'User-Agent': 'RobloxGamePassProxy/1.0' } }
    );
    const data = await response.json();
    const passes = (data.data || []).map(item => ({
      assetId: item.itemId,
      name: item.name,
    }));
    res.status(200).json(passes);
  } catch (err) {
    res.status(500).json({ error: 'fetch failed' });
  }
}
