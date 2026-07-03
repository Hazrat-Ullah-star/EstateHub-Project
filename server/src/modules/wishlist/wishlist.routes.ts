import { Router } from 'express';
import { listWishlist, addToWishlist, removeFromWishlist } from './wishlist.controller';
import { authenticate } from '../../middleware/auth';

const router = Router();

router.use(authenticate);

router.get('/', listWishlist);
router.post('/', addToWishlist);
router.delete('/:propertyId', removeFromWishlist);

export default router;
