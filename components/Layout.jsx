export default function Layout({ children }) {
  return (
    <div className="min-h-screen font-sans" style={{ color: '#f0f0f0' }}>
      <div
        className="mx-auto px-6 py-10"
      >
        {children}
      </div>
    </div>
  );
}