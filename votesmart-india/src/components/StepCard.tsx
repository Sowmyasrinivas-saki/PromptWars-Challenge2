interface StepCardProps {
  number: number;
  content: string;
}

export function StepCard({ number, content }: StepCardProps) {
  return (
    <div className="flex gap-3 items-start bg-[#f8faff] border border-[#dde3f5] border-l-4 border-l-[#FF9933] rounded-lg p-3 my-2">
      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#FF9933] text-white text-xs font-bold flex items-center justify-center mt-0.5">
        {number}
      </div>
      <p className="text-sm text-[#1a1a2e] leading-relaxed flex-1">{content}</p>
    </div>
  );
}
