import type { NextApiRequest, NextApiResponse } from "next";
import monasteries from "@/data/monasteries.json";

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { id } = req.query;
  const monastery = (monasteries as any[]).find((m) => m.id === id);
  if (!monastery) {
    res.status(404).json({ message: "Monastery not found" });
    return;
  }
  res.status(200).json(monastery);
}


