const Spinner = ({ size = "h-5 w-5" }) => {
  return (
    <div
      className={`animate-spin rounded-full border-2 border-white border-t-transparent ${size}`}
    />
  );
};

export default Spinner;
