export interface Article {
  id: string;
  title: string;
  content: string;
  category_id: string | null;
  published: boolean;
  created_at: string;
  updated_at: string;
};
