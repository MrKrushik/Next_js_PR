type CardProps = {
  title: string;
  description: string;
  emoji: string;
};

export default function Card({ title, description, emoji }: CardProps) {
  return (
    <div className="max-w-sm w-full bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      <div className="p-6">
        <div className="w-12 h-12 mb-4 rounded-lg bg-gray-100 flex items-center justify-center text-2xl">
          {emoji}
        </div>

        <h5 className="mb-2 text-lg font-semibold text-gray-900">
          {title}
        </h5>

        <p className="text-gray-600 text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}