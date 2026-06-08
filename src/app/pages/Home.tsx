import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Sparkles, Target, Users, Award } from "lucide-react";
import { RecentInternships } from "../components/RecentInternships";

export function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="bg-blue-600 text-white py-4 px-4 shadow-md">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex-1">
              <h1 className="text-xl md:text-2xl font-bold">
                PM Internship Scheme
              </h1>
              <p className="text-sm md:text-base text-blue-100 mt-1">
                AI-Powered Internship Finder
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        {/* Recent Internships Dropdown */}
        <div className="mb-6">
          <RecentInternships />
        </div>

        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-blue-100 rounded-full mb-4">
            <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-blue-600" />
          </div>
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
            Find Your Perfect Internship Match
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Get personalized internship recommendations based on your education,
            skills, and interests. Simple, fast, and designed for you.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-3">
              <Target className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">
              Smart Matching
            </h3>
            <p className="text-sm text-gray-600">
              AI analyzes your profile to find internships that match your
              skills and goals
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-full mb-3">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Easy to Use</h3>
            <p className="text-sm text-gray-600">
              Simple form, clear results. Built for everyone, including
              first-time users
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-100 rounded-full mb-3">
              <Award className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">
              Top Opportunities
            </h3>
            <p className="text-sm text-gray-600">
              Get 3-5 best-matched internships from leading companies across
              India
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Button
            onClick={() => navigate("/profile")}
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-lg shadow-lg"
          >
            Get Started - Find Internships
          </Button>
          <p className="text-sm text-gray-500 mt-4">
            Takes only 2 minutes to complete
          </p>
        </div>

        {/* Info Section */}
        <div className="mt-16 bg-blue-50 rounded-lg p-6 md:p-8 border border-blue-100">
          <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3">
            About PM Internship Scheme
          </h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            The Prime Minister's Internship Scheme provides valuable industry
            exposure and skill development opportunities to youth across India.
            This AI-powered recommendation tool helps you discover internships
            that match your profile, making it easier to find the right
            opportunity.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
              <p className="text-gray-700">
                Opportunities across multiple sectors
              </p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
              <p className="text-gray-700">Stipend-based internships</p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
              <p className="text-gray-700">
                Available in cities across all states
              </p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
              <p className="text-gray-700">2-4 months duration</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 py-6 mt-16">
        <div className="max-w-4xl mx-auto px-4 text-center text-sm text-gray-600">
          <p>
            © 2026 Prime Minister's Internship Scheme. Powered by AI Technology.
          </p>
        </div>
      </footer>
    </div>
  );
}