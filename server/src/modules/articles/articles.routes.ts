import { Router } from 'express';
import {
  listArticles,
  getArticle,
  createArticle,
  updateArticle,
  deleteArticle,
} from './articles.controller';
import { authenticate, authorize } from '../../middleware/auth';
import { UserRole } from '@estatehub/shared';

const router = Router();

router.get('/', listArticles);
router.get('/:id', getArticle);

router.post('/', authenticate, authorize(UserRole.ADMIN), createArticle);
router.patch('/:id', authenticate, authorize(UserRole.ADMIN), updateArticle);
router.delete('/:id', authenticate, authorize(UserRole.ADMIN), deleteArticle);

export default router;
