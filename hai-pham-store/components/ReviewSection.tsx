'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';

type Review = {
  id: string;
  rating: number;
  comment: string;
  created_at: string;
  users: { name: string } | null;
};

function Stars({ rating, interactive = false, onRate }: { rating: number; interactive?: boolean; onRate?: (r: number) => void }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type={interactive ? 'button' : undefined}
          onClick={() => interactive && onRate?.(i)}
          onMouseEnter={() => interactive && setHover(i)}
          onMouseLeave={() => interactive && setHover(0)}
          className={interactive ? 'cursor-pointer' : 'cursor-default pointer-events-none'}
          aria-label={interactive ? `Rate ${i} stars` : undefined}
        >
          <svg
            className="w-4 h-4"
            fill={(hover || rating) >= i ? '#C9A84C' : 'none'}
            stroke="#C9A84C"
            strokeWidth={1.5}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
          </svg>
        </button>
      ))}
    </div>
  );
}

export default function ReviewSection({ productId }: { productId: number }) {
  const { data: session } = useSession();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const loadReviews = () => {
    fetch(`/api/reviews/${productId}`)
      .then((r) => r.json())
      .then((data) => { if (Array.isArray(data)) setReviews(data); })
      .catch(() => {});
  };

  useEffect(loadReviews, [productId]);

  const avgRating = reviews.length
    ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
    : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) { setError('Please select a rating.'); return; }
    setSubmitting(true);
    setError('');
    const res = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, rating, comment }),
    });
    setSubmitting(false);
    if (res.ok) {
      setSubmitted(true);
      setRating(0);
      setComment('');
      loadReviews();
    } else {
      const d = await res.json();
      setError(d.error ?? 'Failed to submit review.');
    }
  };

  return (
    <div>
      <div className="flex items-end gap-4 mb-8">
        <h2 className="font-serif text-2xl text-charcoal">Reviews</h2>
        {reviews.length > 0 && (
          <div className="flex items-center gap-2 pb-1">
            <Stars rating={Math.round(avgRating)} />
            <span className="text-sm text-charcoal/40">{avgRating.toFixed(1)} · {reviews.length} review{reviews.length !== 1 ? 's' : ''}</span>
          </div>
        )}
      </div>

      {/* Review list */}
      {reviews.length === 0 ? (
        <p className="text-charcoal/40 text-sm mb-10">No reviews yet. Be the first to share your thoughts.</p>
      ) : (
        <div className="space-y-6 mb-12">
          {reviews.map((r) => (
            <div key={r.id} className="border-b border-charcoal/8 pb-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-gold text-charcoal flex items-center justify-center text-xs font-semibold">
                  {r.users?.name?.[0]?.toUpperCase() ?? '?'}
                </div>
                <div>
                  <p className="text-sm font-medium text-charcoal">{r.users?.name ?? 'Member'}</p>
                  <p className="text-xs text-charcoal/30">{new Date(r.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</p>
                </div>
                <div className="ml-auto">
                  <Stars rating={r.rating} />
                </div>
              </div>
              {r.comment && <p className="text-sm text-charcoal/60 leading-relaxed pl-11">{r.comment}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Write a review */}
      {session ? (
        submitted ? (
          <div className="bg-gold/10 border border-gold/20 p-5">
            <p className="text-sm text-charcoal/70">Thank you for your review!</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-cream p-6 space-y-4 max-w-lg">
            <p className="text-xs tracking-[0.2em] uppercase text-charcoal/40">Write a Review</p>
            <div>
              <p className="text-sm text-charcoal/60 mb-2">Your rating</p>
              <Stars rating={rating} interactive onRate={setRating} />
            </div>
            <div>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={3}
                placeholder="Share your thoughts about this piece..."
                className="w-full border border-charcoal/15 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-gold bg-white resize-none"
              />
            </div>
            {error && <p className="text-red-500 text-xs">{error}</p>}
            <button
              type="submit"
              disabled={submitting}
              className="bg-charcoal text-cream text-xs tracking-[0.2em] uppercase px-8 py-3 hover:bg-gold hover:text-charcoal transition-colors disabled:opacity-50"
            >
              {submitting ? 'Submitting…' : 'Submit Review'}
            </button>
          </form>
        )
      ) : (
        <p className="text-sm text-charcoal/40">
          <a href="/auth/login" className="text-gold hover:underline">Sign in</a> to leave a review.
        </p>
      )}
    </div>
  );
}
