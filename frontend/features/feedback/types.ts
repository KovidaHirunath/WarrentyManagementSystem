export type FeedbackFormData = {
  product: string;
  rating: number; // 1 to 5
  comments: string;
};

export type FeedbackOption = {
  value: string;
  label: string;
};