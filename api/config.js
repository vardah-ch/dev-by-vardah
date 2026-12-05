export default function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
  res.status(200).json({ gaId: process.env.GA_MEASUREMENT_ID || '' });
}
