export default function TextAreaInput({ label, id, error, ...props }) {
  return (
    <div>
      {label && <label htmlFor={id} className="label">{label}</label>}
      <textarea id={id} className={`input min-h-[100px] resize-y ${error ? 'border-red-400' : ''}`} {...props} />
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
