import { nanoid } from "nanoid";
import redis from "../../../lib/redis";

export default async function handler(req, res) {
  if (req.method !== "POST")
    return res.status(405).json({ error: "Method not allowed" });

  const { content, ttl_seconds, max_views } = req.body;

  if (!content || typeof content !== "string") {
    return res.status(400).json({ error: "Invalid content" });
  }

  if (ttl_seconds && ttl_seconds < 1)
    return res.status(400).json({ error: "Invalid ttl" });

  if (max_views && max_views < 1)
    return res.status(400).json({ error: "Invalid views" });

  const id = nanoid(8);
  const paste = {
    content,
    created_at: Date.now(),
    ttl: ttl_seconds || null,
    max_views: max_views || null,
    views: 0
  };

  await redis.set(`paste:${id}`, JSON.stringify(paste));

  res.status(201).json({
    id,
    url: `${process.env.NEXT_PUBLIC_BASE_URL}/p/${id}`
  });
}
