import Link from "next/link";
export default function WelcomePage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-blue-100">
      <h1 className="text-4xl font-bold text-blue-700">
        Welcome to Apartment Management System
      </h1>

      <p className="text-lg mt-4 text-gray-600">
        Manage apartments, residents, complaints, and more.
      </p>

      <Link
        href="/register"
        className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Get Started
      </Link>
    </div>
  );
}
