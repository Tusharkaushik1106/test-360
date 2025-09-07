import type { NextApiRequest, NextApiResponse } from "next";
import monasteries from "@/data/monasteries.json";

export default function handler(
  _req: NextApiRequest,
  res: NextApiResponse
) {
  // GET all monasteries
  res.status(200).json(monasteries);
}


