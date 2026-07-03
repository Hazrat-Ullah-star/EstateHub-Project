import { Response } from 'express';
import { prisma } from '../../config/db';
import { AuthenticatedRequest } from '../../middleware/auth';

const articleAuthorSelect = {
  id: true,
  name: true,
  email: true,
  profileImage: true,
};

export const listArticles = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { includeUnpublished } = req.query;
    const isAdmin = req.user?.role === 'ADMIN';

    // Admins can request unpublished articles for CMS management
    const publishedFilter = (includeUnpublished === 'true' && isAdmin)
      ? undefined // no filter — return all
      : true;    // default: only published

    const where = publishedFilter !== undefined ? { published: publishedFilter } : {};

    const articles = await prisma.article.findMany({
      where,
      include: { author: { select: articleAuthorSelect } },
      orderBy: { createdAt: 'desc' },
    });

    return res.json(articles);
  } catch (error) {
    console.error('List articles error:', error);
    return res.status(500).json({ message: 'Internal server error fetching articles' });
  }
};

export const getArticle = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;

    const article = await prisma.article.findUnique({
      where: { id },
      include: { author: { select: articleAuthorSelect } },
    });

    if (!article) {
      return res.status(404).json({ message: 'Article not found' });
    }

    if (!article.published) {
      return res.status(404).json({ message: 'Article not found' });
    }

    return res.json(article);
  } catch (error) {
    console.error('Get article error:', error);
    return res.status(500).json({ message: 'Internal server error fetching article' });
  }
};

export const createArticle = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const { title, content, published } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: 'title and content are required' });
    }

    const article = await prisma.article.create({
      data: {
        title,
        content,
        published: published ?? false,
        authorId: req.user.id,
      },
      include: { author: { select: articleAuthorSelect } },
    });

    return res.status(201).json({
      message: 'Article created successfully',
      article,
    });
  } catch (error) {
    console.error('Create article error:', error);
    return res.status(500).json({ message: 'Internal server error creating article' });
  }
};

export const updateArticle = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { title, content, published } = req.body;

    const existing = await prisma.article.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ message: 'Article not found' });
    }

    const updateData: { title?: string; content?: string; published?: boolean } = {};
    if (title !== undefined) updateData.title = title;
    if (content !== undefined) updateData.content = content;
    if (published !== undefined) updateData.published = published;

    const article = await prisma.article.update({
      where: { id },
      data: updateData,
      include: { author: { select: articleAuthorSelect } },
    });

    return res.json({
      message: 'Article updated successfully',
      article,
    });
  } catch (error) {
    console.error('Update article error:', error);
    return res.status(500).json({ message: 'Internal server error updating article' });
  }
};

export const deleteArticle = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;

    const existing = await prisma.article.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ message: 'Article not found' });
    }

    await prisma.article.delete({ where: { id } });

    return res.json({ message: 'Article deleted successfully' });
  } catch (error) {
    console.error('Delete article error:', error);
    return res.status(500).json({ message: 'Internal server error deleting article' });
  }
};
