import type { Request, Response } from "express"
import Offer from "../models/Offer.ts"

export type CodeGeneratorFn = () => string

export class OfferController {
  private generateCode: CodeGeneratorFn

  constructor(generateCode: CodeGeneratorFn) {
    this.generateCode = generateCode
  }

  public createOffer = async (req: Request, res: Response) => {
    try {
      const rawName = req.body?.name
      const rawDiscount = req.body?.discountPercentage

      if (typeof rawName !== "string") {
        return res.status(400).json({ message: "invalid offer name" })
      }

      const trimmedName = rawName.trim()
      if (trimmedName.length < 1 || trimmedName.length > 255) {
        return res.status(400).json({ message: "invalid offer name" })
      }

      if (
        typeof rawDiscount !== "number" ||
        !Number.isInteger(rawDiscount) ||
        rawDiscount < 1 ||
        rawDiscount > 100
      ) {
        return res.status(400).json({ message: "invalid discount percentage" })
      }

      const code = this.generateCode()

      const offer = await Offer.create({
        name: trimmedName,
        code,
        discountPercentage: rawDiscount,
        isUsed: false,
      })

      return res.status(201).json(offer)
    } catch (er) {
      console.log("internal server error" + er)
      return res.status(500).json({ message: "internal server error" })
    }
  }

  public getOffers = async (_req: Request, res: Response) => {
    try {
      const offers = await Offer.findAll({
        where: { isUsed: false },
        attributes: ["id", "name", "code", "discountPercentage", "isUsed"],
        order: [["id", "ASC"]],
      })

      return res.status(200).json(offers)
    } catch (er) {
      console.log("internal server error" + er)
      return res.status(500).json({ message: "internal server error" })
    }
  }
} 