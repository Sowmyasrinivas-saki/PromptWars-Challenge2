interface FollowUpBoxProps {
  content: string;
}

export function FollowUpBox({ content }: FollowUpBoxProps) {
  return (
    <div className="mt-3 p-3 rounded-lg bg-gradient-to-r from-[#f0fdf4] to-[#ecfdf5] border border-[#bbf7d0]">
      <p className="text-sm font-bold text-[#138808] mb-1">👉 Next:</p>
      <p className="text-sm text-[#14532d]">{content}</p>
    </div>
  );
}
