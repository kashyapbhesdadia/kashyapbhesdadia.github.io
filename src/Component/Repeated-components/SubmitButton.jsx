function SubmitButton({
  isSubmitting,
  children,
  loadingText = "Submitting...",
}) {
  return (
    <div>
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? loadingText : children}
      </button>
    </div>
  );
}

export default SubmitButton;
