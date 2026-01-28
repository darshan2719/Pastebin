import redis from "../../../lib/redis";
import { now } from "../../../lib/time";

export default async function handler(req, res) {
  const { id } = req.query;
  const raw = await redis.get(`paste:${id}`);

  if (!raw) return res.status(404).json({ error: "Not found" });

  const paste = JSON.parse(raw);
  const currentTime = now(req);

  if (paste.ttl && currentTime > paste.created_at + paste.ttl * 1000)
    return res.status(404).json({ error: "Expired" });

  if (paste.max_views && paste.views >= paste.max_views)
    return res.status(404).json({ error: "View limit exceeded" });

  paste.views += 1;
  await redis.set(`paste:${id}`, JSON.stringify(paste));

  res.status(200).json({
    content: paste.content,
    remaining_views: paste.max_views
      ? paste.max_views - paste.views
      : null,
    expires_at: paste.ttl
      ? new Date(paste.created_at + paste.ttl * 1000)
      : null
  });
}
