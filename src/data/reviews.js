export const towns = ['All', 'Shadnagar', 'Nagarkurnool']

export const businesses = [
  { id: 1, name: 'Sri Sai Electricals', category: 'Electrician', town: 'Shadnagar', rating: 4.6, reviews: 128, responseRate: 92 },
  { id: 2, name: 'Lakshmi Plumbing Works', category: 'Plumber', town: 'Shadnagar', rating: 4.2, reviews: 86, responseRate: 74 },
  { id: 3, name: 'Green Leaf Salon', category: 'Salon', town: 'Shadnagar', rating: 4.8, reviews: 211, responseRate: 97 },
  { id: 4, name: 'Vinayaka AC Services', category: 'AC Repair', town: 'Shadnagar', rating: 3.9, reviews: 64, responseRate: 51 },
  { id: 5, name: 'Nagarkurnool Tiffins', category: 'Restaurant', town: 'Nagarkurnool', rating: 4.4, reviews: 173, responseRate: 81 },
  { id: 6, name: 'Krishna Auto Garage', category: 'Mechanic', town: 'Nagarkurnool', rating: 4.1, reviews: 95, responseRate: 66 },
  { id: 7, name: 'Bhavani Tailors', category: 'Tailor', town: 'Nagarkurnool', rating: 4.7, reviews: 58, responseRate: 88 },
  { id: 8, name: 'Ramesh Pest Control', category: 'Pest Control', town: 'Nagarkurnool', rating: 3.6, reviews: 42, responseRate: 45 },
]

export const monthlyTrend = [
  { month: 'Jul', Shadnagar: 62, Nagarkurnool: 38 },
  { month: 'Aug', Shadnagar: 71, Nagarkurnool: 44 },
  { month: 'Sep', Shadnagar: 68, Nagarkurnool: 52 },
  { month: 'Oct', Shadnagar: 84, Nagarkurnool: 57 },
  { month: 'Nov', Shadnagar: 92, Nagarkurnool: 63 },
  { month: 'Dec', Shadnagar: 101, Nagarkurnool: 71 },
]

export const starDistribution = {
  Shadnagar: [
    { stars: 5, count: 268 },
    { stars: 4, count: 126 },
    { stars: 3, count: 48 },
    { stars: 2, count: 21 },
    { stars: 1, count: 26 },
  ],
  Nagarkurnool: [
    { stars: 5, count: 189 },
    { stars: 4, count: 102 },
    { stars: 3, count: 39 },
    { stars: 2, count: 17 },
    { stars: 1, count: 21 },
  ],
}

export const recentReviews = [
  { id: 1, author: 'Pranav R.', business: 'Green Leaf Salon', town: 'Shadnagar', stars: 5, text: 'Clean place, on time, and the staff explained everything. Will come back.', date: '2 days ago' },
  { id: 2, author: 'Swathi K.', business: 'Nagarkurnool Tiffins', town: 'Nagarkurnool', stars: 4, text: 'Fresh idli and good chutney. Gets crowded after 8am.', date: '3 days ago' },
  { id: 3, author: 'Mahesh G.', business: 'Vinayaka AC Services', town: 'Shadnagar', stars: 2, text: 'Technician came a day late. Repair works but no follow-up call.', date: '5 days ago' },
  { id: 4, author: 'Anitha P.', business: 'Bhavani Tailors', town: 'Nagarkurnool', stars: 5, text: 'Perfect blouse stitching, delivered before the function.', date: '1 week ago' },
  { id: 5, author: 'Ravi T.', business: 'Sri Sai Electricals', town: 'Shadnagar', stars: 5, text: 'Fixed full house wiring issue in one visit. Fair price.', date: '1 week ago' },
]
