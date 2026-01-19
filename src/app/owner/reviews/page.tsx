'use client';

import { ElementType } from 'react';
import {
  Star,
  MessageSquare,
  ThumbsUp,
  TrendingUp,
  Filter,
  MoreVertical,
} from 'lucide-react';

/* ================= TYPES ================= */
type Stat = {
  title: string;
  value: string;
  icon: ElementType;
};

type RatingRow = {
  stars: number;
  count: number;
};

type Review = {
  initials: string;
  name: string;
  service: string;
  staff: string;
  date: string;
  rating: number;
  comment: string;
  response?: string;
};

/* ================= DATA ================= */
const stats: Stat[] = [
  { title: 'Avg Rating', value: '4.6', icon: Star },
  { title: 'Reviews', value: '273', icon: MessageSquare },
  { title: 'Response', value: '91%', icon: ThumbsUp },
  { title: 'This Week', value: '+12', icon: TrendingUp },
];

const ratings: RatingRow[] = [
  { stars: 5, count: 186 },
  { stars: 4, count: 62 },
  { stars: 3, count: 18 },
  { stars: 2, count: 4 },
  { stars: 1, count: 3 },
];

const reviews: Review[] = [
  {
    initials: 'SJ',
    name: 'Sarah Johnson',
    service: 'Swedish Massage',
    staff: 'Maria Santos',
    date: '1/6/2024',
    rating: 5,
    comment:
      'Absolutely amazing experience! Maria was incredibly professional and the massage was exactly what I needed.',
    response:
      "Thank you so much for your kind words, Sarah! We're thrilled you enjoyed your experience with Maria.",
  },
  {
    initials: 'MC',
    name: 'Michael Chen',
    service: 'Deep Tissue Massage',
    staff: 'James Wilson',
    date: '1/5/2024',
    rating: 4,
    comment:
      'James did an excellent job working on my tight shoulders. Very knowledgeable and helpful.',
  },
  {
    initials: 'ED',
    name: 'Emily Davis',
    service: 'Facial Treatment',
    staff: 'Anna Lee',
    date: '1/4/2024',
    rating: 5,
    comment:
      'Great facial, my skin feels amazing! Only wish the treatment room was slightly warmer.',
    response:
      "Thanks for the feedback, Emily! We've noted your comment and will ensure better comfort next time.",
  },
  {
    initials: 'RB',
    name: 'Robert Brown',
    service: 'Hot Stone Therapy',
    staff: 'David Kim',
    date: '1/3/2024',
    rating: 3,
    comment:
      'Massage was relaxing, but I had to wait 15 minutes past my appointment time.',
    response:
      'We sincerely apologize for the wait, Robert. We are working to improve scheduling accuracy.',
  },
];

/* ================= PAGE ================= */
export default function ReviewsPage(): React.ReactElement {
  const totalReviews = ratings.reduce((a, b) => a + b.count, 0);

  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-serif font-bold text-cocoa">Reviews & Feedback</h1>
          <p className="text-sm text-taupe">Monitor customer satisfaction and respond to reviews</p>
        </div>

        <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-borderSoft text-sm font-medium">
          <Filter className="w-4 h-4 text-taupe" /> Filter Reviews
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <StatCard key={i} {...s} />
        ))}
      </div>

      {/* MAIN CONTENT */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

        {/* RATING BREAKDOWN */}
        <div className="bg-pearl border border-borderSoft rounded-2xl p-6">
          <h2 className="font-bold text-cocoa mb-4">Rating Breakdown</h2>

          <div className="text-center mb-6">
            <p className="text-3xl font-bold text-cocoa">4.6</p>
            <div className="flex justify-center gap-1 text-gold mt-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 text-gold fill-current" />
              ))}
            </div>
            <p className="text-xs text-taupe mt-1">Based on {totalReviews} reviews</p>
          </div>

          <div className="space-y-3">
            {ratings.map((r) => {
              const percent = Math.round((r.count / totalReviews) * 100);
              return (
                <div key={r.stars} className="flex items-center gap-3">
                  <span className="w-10 text-sm text-taupe">{r.stars} ★</span>
                  <div className="flex-1 h-2 rounded-full bg-linen">
                    <div className="h-full rounded-full bg-gold" style={{ width: `${percent}%` }} />
                  </div>
                  <span className="w-10 text-xs text-taupe">{r.count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* REVIEWS LIST */}
        <div className="xl:col-span-2 space-y-6">
          {reviews.map((r, i) => (
            <div key={i} className="bg-pearl border border-borderSoft rounded-2xl p-6">
              <div className="flex justify-between items-start">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-linen text-taupe font-bold flex items-center justify-center text-sm">{r.initials}</div>

                  <div>
                    <p className="font-bold text-cocoa">{r.name}{' '}
                      <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-linen text-taupe">{r.service}</span>
                    </p>

                    <p className="text-xs text-taupe mt-1">★ {r.rating} · {r.staff} · {r.date}</p>
                  </div>
                </div>

                <MoreVertical className="w-4 h-4 text-taupe" />
              </div>

              <p className="mt-4 text-sm text-cocoa">{r.comment}</p>

              {r.response && (
                <div className="mt-4 bg-linen border-l-4 border-gold p-4 rounded-lg text-sm">
                  <p className="font-semibold text-taupe mb-1">Owner Response</p>
                  <p className="text-cocoa">{r.response}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================= STAT CARD ================= */
function StatCard({
  title,
  value,
  icon: Icon,
}: {
  title: string;
  value: string;
  icon: ElementType;
}): React.ReactElement {
  return (
    <div className="bg-pearl border border-borderSoft rounded-xl p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-linen">
          <Icon className="w-4 h-4 text-taupe" />
        </div>
        <div>
          <p className="text-lg font-bold text-cocoa">{value}</p>
          <p className="text-xs text-taupe">{title}</p>
        </div>
      </div>
    </div>
  );
}
