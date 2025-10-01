export default async function handler(req, res) {
  const { q } = req.query;
  if (!q) return res.status(400).json({ error: 'Missing query' });

  try {
    const response = await fetch(
      `https://stock.adobe.io/Rest/Media/1/Search/Files?locale=en_US&search_parameters[words]=${encodeURIComponent(q)}`,
      {
        headers: {
          'x-api-key': process.env.ADOBE_API_KEY,
          'Authorization': `Bearer ${process.env.ADOBE_ACCESS_TOKEN}`,
        },
      }
    );

    const data = await response.json();

    const results = (data.files || []).map(file => ({
      title: file.title || 'Untitled',
      keywords: file.keywords || [],
      downloads: file.nb_downloads || 0,
    }));

    res.status(200).json(results);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch from Adobe API', details: error.message });
  }
}
