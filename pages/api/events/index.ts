import type { NextApiRequest, NextApiResponse } from "next";
import events from "@/data/events.json";

export default function handler(
  _req: NextApiRequest,
  res: NextApiResponse
) {
  // GET all events
  res.status(200).json(events);
}


