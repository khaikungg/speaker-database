export default function Footer() {
  return (
    <footer className="bg-navy-900 border-t border-navy-700 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 text-center text-navy-300">
        <p>&copy; {new Date().getFullYear()} Speaker Database. All rights reserved.</p>
      </div>
    </footer>
  );
}
