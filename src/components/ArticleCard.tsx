import { CreditCard as Edit, Trash2, FileText, CheckCircle, Circle } from 'lucide-react';

type Article = {
  id: string;
  title: string;
  content: string;
  category_id: string | null;
  published: boolean;
  created_at: string;
  updated_at: string;
};

type ArticleCardProps = {
  article: Article;
  onEdit: (article: Article) => void;
  onDelete: (id: string) => void;
};

export default function ArticleCard({ article, onEdit, onDelete }: ArticleCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200">
      <div className="flex items-start gap-6 p-6">
        <div className="w-16 h-16 bg-gradient-to-br from-orange-50 to-yellow-50 rounded-lg flex items-center justify-center flex-shrink-0">
          <FileText size={32} className="text-orange-600" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-2xl font-bold text-gray-800">{article.title}</h3>
            {article.published ? (
              <span className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                <CheckCircle size={14} />
                Published
              </span>
            ) : (
              <span className="flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                <Circle size={14} />
                Draft
              </span>
            )}
          </div>

          {article.content && (
            <p className="text-gray-600 text-base leading-relaxed mb-4 line-clamp-3">
              {article.content}
            </p>
          )}

          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span>Created: {formatDate(article.created_at)}</span>
            <span>•</span>
            <span>Updated: {formatDate(article.updated_at)}</span>
          </div>
        </div>

        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={() => onEdit(article)}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Edit size={16} />
            <span className="hidden sm:inline">Edit</span>
          </button>
          <button
            onClick={() => onDelete(article.id)}
            className="flex items-center justify-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
