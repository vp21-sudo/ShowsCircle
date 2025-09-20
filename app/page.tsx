import { Calendar, Users, Play } from "lucide-react";
import Link from "next/link";

const Page = () => {
  return (
    <div className="w-full pt-16 min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative w-full h-screen flex flex-col justify-center items-center bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 w-32 h-32 bg-purple-600 rounded-full blur-3xl"></div>
          <div className="absolute bottom-40 right-20 w-48 h-48 bg-blue-600 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-indigo-600 rounded-full blur-2xl"></div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <h1 className="text-6xl md:text-7xl font-bold text-gray-800 mb-6 leading-tight">
            Connect, Share, and Discover
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto">
            Join a vibrant community of TV and movie enthusiasts. Your next
            favorite show is just a recommendation away.
          </p>
          <Link
            href={"/shows"}
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Sign Up for Free
          </Link>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-10 animate-pulse delay-1000">
          <div className="w-16 h-16 bg-purple-200 rounded-lg flex items-center justify-center shadow-lg">
            <Play className="w-8 h-8 text-purple-600" />
          </div>
        </div>
        <div className="absolute top-1/3 right-16 animate-pulse delay-2000">
          <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center shadow-lg">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
        </div>
        <div className="absolute bottom-1/4 left-1/4 animate-pulse">
          <div className="w-14 h-14 bg-indigo-200 rounded-lg flex items-center justify-center shadow-lg">
            <Calendar className="w-7 h-7 text-indigo-600" />
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Feature 1 */}
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                <Calendar className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Share Your Journey
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Document your viewing history, rate your favorite shows and
                movies, and share your thoughts with the community.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Discover & Connect
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Connect with friends, join discussions, and explore a vast
                library of content to find your next watch.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                <Play className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Personalized Recommendations
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Receive tailored recommendations based on your viewing habits
                and preferences, ensuring you never miss out.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-50 py-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-8 mb-4 md:mb-0">
              <a
                href="#"
                className="text-gray-600 hover:text-purple-600 transition-colors"
              >
                About
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-purple-600 transition-colors"
              >
                Contact
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-purple-600 transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-purple-600 transition-colors"
              >
                Privacy Policy
              </a>
            </div>
            <p className="text-gray-500">
              © 2025 ShowsCircle. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Page;
