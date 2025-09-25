import express from 'express';
import {cacheControl} from "../middleware/cacheControl.middleware.js";

const router = express.Router();

router.use(cacheControl);

export default router;