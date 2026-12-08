import { Router } from "express"
import { OfferController } from "../controllers/offer.controller.ts"
import { generateSixDigitCode } from "../utils/generateCode.util.ts"

export class OfferRoutes {
  static get router(): Router {
    const router = Router()
    const offerController = new OfferController(generateSixDigitCode)

    router.post("/", offerController.createOffer)
    router.get("/", offerController.getOffers)

    return router
  }
}