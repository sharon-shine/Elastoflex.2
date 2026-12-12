// Illustrative design data, explicitly labelled in every consuming component.
// Replace this module with approved customer content before commercial launch.
export const sampleProductRatings: Record<string, { score: number; count: number }> = {
  original: { score: 4.8, count: 128 },
  ortho: { score: 4.9, count: 96 },
  hybrid: { score: 4.9, count: 84 },
  essential: { score: 4.7, count: 62 },
  cloud: { score: 4.8, count: 74 },
  cool: { score: 4.8, count: 53 },
  latex: { score: 4.7, count: 41 },
  dual: { score: 4.8, count: 58 },
  reserve: { score: 4.9, count: 37 },
};

export type SampleReview = {
  id: string; name: string; initials: string; location: string;
  product: string; score: number; title: string; body: string;
};
export const sampleReviews: SampleReview[] = [
  { id: 'priya', name: 'Priya M.', initials: 'PM', location: 'Bengaluru', product: 'Luminous', score: 5, title: 'My favourite part of coming home.', body: 'Soft enough to settle into, with a lovely steady feel underneath. Exactly the kind of comfortable I was looking for.' },
  { id: 'arjun', name: 'Arjun S.', initials: 'AS', location: 'Mumbai', product: 'Universe', score: 5, title: 'Just the right amount of firm.', body: 'I prefer a mattress with a little more structure. This feels supportive and welcoming, without that hard, board-like feeling.' },
  { id: 'meera', name: 'Meera R.', initials: 'MR', location: 'Chennai', product: 'Polaris', score: 5, title: 'A little hotel feeling, every night.', body: 'The quilted top has such a lovely finish. A soft first impression, with a gentle lift when you turn over.' },
  { id: 'rahul', name: 'Rahul K.', initials: 'RK', location: 'Pune', product: 'Sirius', score: 4, title: 'Made for slow Sunday mornings.', body: 'A generous, cushioned feel that makes reading in bed especially nice. The softer comfort is a lovely fit for me.' },
  { id: 'ananya', name: 'Ananya P.', initials: 'AP', location: 'Hyderabad', product: 'Vega', score: 5, title: 'A fresh start to the evening.', body: 'The surface feels light and comfortable. I like how easy it is to settle in after a busy day.' },
  { id: 'dev', name: 'Dev A.', initials: 'DA', location: 'Delhi', product: 'Luminous', score: 5, title: 'Simple, comfortable, well considered.', body: 'Choosing the right size was straightforward. A comfortable everyday mattress with the clean, unfussy feel I wanted for my room.' },
  { id: 'isha', name: 'Isha N.', initials: 'IN', location: 'Kochi', product: 'Polaris', score: 4, title: 'Comfort with a little bounce.', body: 'I like the responsive feel when I move. There is a nice balance between gentle cushioning and an easy, buoyant surface.' },
  { id: 'kabir', name: 'Kabir D.', initials: 'KD', location: 'Ahmedabad', product: 'Pegasus', score: 5, title: 'The softer landing I had in mind.', body: 'The deeper quilted top makes the whole bed feel inviting. It is a lovely finishing touch to a room made for rest.' },
];
