function InterviewCard({ children }) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-xl">
      {children}
    </div>
  );
}

export default InterviewCard;