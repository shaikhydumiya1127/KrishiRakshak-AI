import React, { useEffect, useMemo, useState } from 'react';
import { Heart, MessageSquare, ImagePlus, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { getSectionCopy } from '../sectionContent';

interface CommunityPost {
  id: number;
  author: string;
  question: string;
  image?: string;
  likes: number;
  comments: string[];
}

interface CommunityPostsResponse {
  items: CommunityPost[];
  page: number;
  limit: number;
  total: number;
  sort?: 'newest' | 'most-liked';
  hasMore: boolean;
}

type FeedSort = 'newest' | 'most-liked';

interface CommunitySectionProps {
  language: string;
}

export const CommunitySection: React.FC<CommunitySectionProps> = ({ language }) => {
  const copy = getSectionCopy(language).community;
  const [posts, setPosts] = useState<CommunityPost[]>(copy.samplePosts);
  const [author, setAuthor] = useState('');
  const [question, setQuestion] = useState('');
  const [imagePreview, setImagePreview] = useState<string | undefined>(undefined);
  const [commentInputs, setCommentInputs] = useState<Record<number, string>>({});
  const [isLoadingPosts, setIsLoadingPosts] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMorePosts, setHasMorePosts] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [sort, setSort] = useState<FeedSort>('newest');

  useEffect(() => {
    const loadPosts = async () => {
      setIsLoadingPosts(true);
      try {
        const response = await fetch(`/api/community/posts?page=1&limit=8&sort=${sort}`);
        if (!response.ok) throw new Error('Failed to load posts');

        const data = (await response.json()) as CommunityPostsResponse;
        if (Array.isArray(data.items) && data.items.length > 0) {
          setPosts(data.items);
          setHasMorePosts(data.hasMore);
          setCurrentPage(1);
        } else {
          setPosts(copy.samplePosts);
          setHasMorePosts(false);
          setCurrentPage(1);
        }
      } catch (error) {
        console.error('Community load error:', error);
        setPosts(copy.samplePosts);
        setHasMorePosts(false);
        setCurrentPage(1);
      } finally {
        setIsLoadingPosts(false);
        setCommentInputs({});
      }
    };

    loadPosts();
  }, [copy.samplePosts, sort]);

  const loadMorePosts = async () => {
    if (isLoadingMore || !hasMorePosts) return;

    const nextPage = currentPage + 1;
    setIsLoadingMore(true);

    try {
      const response = await fetch(`/api/community/posts?page=${nextPage}&limit=8&sort=${sort}`);
      if (!response.ok) throw new Error('Failed to load more posts');

      const data = (await response.json()) as CommunityPostsResponse;
      setPosts((prev) => [...prev, ...(data.items || [])]);
      setHasMorePosts(Boolean(data.hasMore));
      setCurrentPage(nextPage);
    } catch (error) {
      console.error('Community load more error:', error);
    } finally {
      setIsLoadingMore(false);
    }
  };

  const canPost = useMemo(() => question.trim().length > 0, [question]);

  const handleImageSelected = (file?: File) => {
    if (!file) {
      setImagePreview(undefined);
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setImagePreview(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleCreatePost = async () => {
    if (!canPost) return;

    try {
      const response = await fetch('/api/community/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author: author.trim() || copy.anonymousName,
          question: question.trim(),
          image: imagePreview
        })
      });

      if (!response.ok) throw new Error('Failed to create post');

      const createdPost = (await response.json()) as CommunityPost;
      setPosts((prev) => [createdPost, ...prev]);
      setAuthor('');
      setQuestion('');
      setImagePreview(undefined);
    } catch (error) {
      console.error('Community create post error:', error);
    }
  };

  const handleLike = async (postId: number) => {
    try {
      const response = await fetch(`/api/community/posts/${postId}/like`, {
        method: 'POST'
      });

      if (!response.ok) throw new Error('Failed to like post');

      const data = (await response.json()) as { likes: number };
      setPosts((prev) =>
        prev.map((post) => (post.id === postId ? { ...post, likes: data.likes } : post))
      );
    } catch (error) {
      console.error('Community like error:', error);
    }
  };

  const handleAddComment = async (postId: number) => {
    const comment = (commentInputs[postId] || '').trim();
    if (!comment) return;

    try {
      const response = await fetch(`/api/community/posts/${postId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ comment })
      });

      if (!response.ok) throw new Error('Failed to add comment');

      const data = (await response.json()) as { comment: string };

      setPosts((prev) =>
        prev.map((post) =>
          post.id === postId
            ? { ...post, comments: [...post.comments, data.comment] }
            : post
        )
      );

      setCommentInputs((prev) => ({ ...prev, [postId]: '' }));
    } catch (error) {
      console.error('Community comment error:', error);
    }
  };

  return (
    <section id="community" className="scroll-mt-36 space-y-6">
      <div className="space-y-2">
        <span className="inline-flex items-center rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wider">
          {copy.badge}
        </span>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900">{copy.title}</h2>
        <p className="text-zinc-500 max-w-3xl">{copy.subtitle}</p>
      </div>

      <div className="inline-flex items-center rounded-xl border border-zinc-200 bg-white p-1">
        <button
          onClick={() => setSort('newest')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            sort === 'newest' ? 'bg-zinc-900 text-white' : 'text-zinc-600 hover:bg-zinc-100'
          }`}
        >
          Newest
        </button>
        <button
          onClick={() => setSort('most-liked')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            sort === 'most-liked' ? 'bg-zinc-900 text-white' : 'text-zinc-600 hover:bg-zinc-100'
          }`}
        >
          Most Liked
        </button>
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-5 md:p-6 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder={copy.namePlaceholder}
            className="rounded-xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <label className="rounded-xl border border-zinc-200 px-4 py-3 text-sm flex items-center gap-2 text-zinc-600 cursor-pointer hover:bg-zinc-50">
            <ImagePlus className="w-4 h-4" />
            {copy.shareImage}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleImageSelected(e.target.files?.[0])}
            />
          </label>
        </div>

        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={copy.postPlaceholder}
          rows={4}
          className="w-full rounded-xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
        />

        {imagePreview && (
          <div className="rounded-xl overflow-hidden border border-zinc-200 max-w-xs">
            <img src={imagePreview} alt="Community upload preview" className="w-full h-40 object-cover" />
          </div>
        )}

        <button
          onClick={handleCreatePost}
          disabled={!canPost}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold px-4 py-2.5 hover:bg-emerald-700 disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
          {copy.postButton}
        </button>
      </div>

      {isLoadingPosts ? (
        <div className="rounded-xl border border-zinc-200 bg-white p-6 text-sm text-zinc-500">Loading community posts...</div>
      ) : (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {posts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -4, scale: 1.008 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22, delay: index * 0.05 }}
                className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm space-y-4"
              >
                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-400 font-bold">{copy.postedBy} {post.author}</p>
                  <p className="text-sm text-zinc-700 mt-2 leading-relaxed">{post.question}</p>
                </div>

                {post.image && (
                  <div className="rounded-xl overflow-hidden border border-zinc-200">
                    <img src={post.image} alt="Shared plant" className="w-full h-48 object-cover" />
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleLike(post.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50"
                  >
                    <Heart className="w-3.5 h-3.5" />
                    {copy.like} ({post.likes})
                  </button>
                  <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
                    <MessageSquare className="w-3.5 h-3.5" />
                    {post.comments.length} {copy.comments}
                  </span>
                </div>

                <div className="space-y-2">
                  {post.comments.map((comment, idx) => (
                    <p key={idx} className="text-xs text-zinc-600 bg-zinc-50 border border-zinc-100 rounded-lg px-3 py-2">{comment}</p>
                  ))}
                </div>

                <div className="flex gap-2">
                  <input
                    value={commentInputs[post.id] || ''}
                    onChange={(e) => setCommentInputs((prev) => ({ ...prev, [post.id]: e.target.value }))}
                    placeholder={copy.addComment}
                    className="flex-1 rounded-lg border border-zinc-200 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <button
                    onClick={() => handleAddComment(post.id)}
                    className="rounded-lg bg-zinc-900 text-white px-3 py-2 text-xs font-semibold hover:bg-zinc-800"
                  >
                    {copy.commentButton}
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          {hasMorePosts && (
            <div className="flex justify-center">
              <button
                onClick={loadMorePosts}
                disabled={isLoadingMore}
                className="rounded-xl border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 disabled:opacity-60"
              >
                {isLoadingMore ? 'Loading...' : 'Load More'}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
