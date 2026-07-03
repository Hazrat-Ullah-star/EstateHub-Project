import Link from 'next/link';

export default function Custom403() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-800">
      <h1 className="text-6xl font-bold mb-4">403</h1>
      <h2 className="text-2xl font-semibold mb-6">Forbidden</h2>
      <p className="mb-8">You do not have permission to access this page.</p>
      <Link href="/" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
        Return Home
      </Link>
    </div>
  );
}
