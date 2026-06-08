import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  ArrowLeft,
  MapPin,
  Calendar,
  DollarSign,
  Building2,
  Briefcase,
  CheckCircle,
  RefreshCw,
  Hash,
  ExternalLink,
  Loader2,
} from "lucide-react";
import { Internship } from "../data/internships";

interface ExtendedProfile {
  name: string;
  email: string;
  education: string;
  skills: string[];
  sectorInterest: string;
  location: string;
}

export function Recommendations() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<ExtendedProfile | null>(null);
  const [recommendations, setRecommendations] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storedProfile = sessionStorage.getItem("candidateProfile");

    if (!storedProfile) {
      navigate("/profile");
      return;
    }

    const candidateProfile = JSON.parse(storedProfile);
    setProfile(candidateProfile);

    // Fetch recommendations from Python backend
    fetch("/api/recommendations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(candidateProfile),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to get recommendations");
        return res.json();
      })
      .then((data) => {
        setRecommendations(data.recommendations);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [navigate]);

  if (!profile) {
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-10 h-10 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-lg text-gray-700 font-medium">Finding best matches for you...</p>
          <p className="text-sm text-gray-500 mt-1">Our AI engine is analyzing your profile</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center px-4">
        <div className="text-center bg-white p-8 rounded-lg shadow-md max-w-md">
          <p className="text-red-600 font-medium mb-2">Something went wrong</p>
          <p className="text-sm text-gray-600 mb-4">{error}</p>
          <Button onClick={() => window.location.reload()} className="bg-blue-600 hover:bg-blue-700 text-white">
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  const handleRetake = () => {
    navigate("/profile");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="bg-blue-600 text-white py-4 px-4 shadow-md">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/profile")}
            className="text-white hover:bg-blue-700 hover:text-white"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-xl md:text-2xl font-bold">
              Your Recommendations
            </h1>
            <p className="text-sm text-blue-100">
              Top matches based on your profile
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/")}
            className="text-white hover:bg-blue-700 hover:text-white hidden sm:flex"
          >
            Start Over
          </Button>
        </div>
      </header>

      {/* Profile Summary */}
      <div className="max-w-5xl mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 md:p-6 mb-6">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-bold text-gray-900 mb-3">
                Your Profile Summary
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-gray-600">Education:</span>{" "}
                  <span className="font-medium text-gray-900">
                    {profile.education}
                  </span>
                </div>
                <div>
                  <span className="text-gray-600">Sector:</span>{" "}
                  <span className="font-medium text-gray-900">
                    {profile.sectorInterest}
                  </span>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-gray-600">Skills:</span>{" "}
                  <div className="inline-flex flex-wrap gap-1.5 mt-1">
                    {profile.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="text-xs"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-gray-600">Location:</span>{" "}
                  <span className="font-medium text-gray-900">
                    {profile.location}
                  </span>
                </div>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/profile")}
              className="shrink-0"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        </div>

        {/* Results Header */}
        <div className="mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
            <span className="text-blue-600">{recommendations.length}</span> Best
            Matches for You
          </h2>
          <p className="text-sm md:text-base text-gray-600">
            These internships closely match your profile. Review and apply to
            the ones that interest you.
          </p>
        </div>

        {/* Recommendations List */}
        <div className="space-y-4 mb-8">
          {recommendations.map((internship, index) => (
            <div
              key={internship.id}
              className="bg-white rounded-lg shadow-md border border-gray-200 p-5 md:p-6 hover:shadow-lg transition-shadow"
            >
              {/* Match Badge */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Match #{index + 1}
                </Badge>
              </div>

              {/* Title and Company */}
              <div className="mb-4">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
                  {internship.title}
                </h3>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Building2 className="w-4 h-4" />
                    <span className="font-medium">{internship.company}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Hash className="w-3 h-3 text-blue-600" />
                    <span className="font-mono bg-blue-50 text-blue-700 px-2 py-1 rounded border border-blue-200">
                      {internship.pmSchemeId}
                    </span>
                  </div>
                </div>
              </div>

              {/* Key Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Briefcase className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>{internship.sector}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>
                    {internship.location}, {internship.state}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>{internship.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <DollarSign className="w-4 h-4 text-blue-600 shrink-0" />
                  <span className="font-medium">{internship.stipend}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-700 mb-4">
                {internship.description}
              </p>

              {/* Skills Required */}
              <div className="mb-4">
                <p className="text-xs font-medium text-gray-600 mb-2">
                  Skills Required:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {internship.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className={`text-xs ${
                        profile.skills.some(
                          (s) =>
                            s.toLowerCase().includes(skill.toLowerCase()) ||
                            skill.toLowerCase().includes(s.toLowerCase())
                        )
                          ? "bg-blue-50 border-blue-300 text-blue-700"
                          : ""
                      }`}
                    >
                      {skill}
                      {profile.skills.some(
                        (s) =>
                          s.toLowerCase().includes(skill.toLowerCase()) ||
                          skill.toLowerCase().includes(s.toLowerCase())
                      ) && " ✓"}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Eligibility */}
              <div className="mb-4 p-3 bg-gray-50 rounded border border-gray-200">
                <p className="text-xs font-medium text-gray-600 mb-1">
                  Eligibility:
                </p>
                <p className="text-sm text-gray-700">{internship.eligibility}</p>
              </div>

              {/* Apply Button */}
              <Button
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() =>
                  window.open("https://pminternship.mca.gov.in/login/", "_blank")
                }
              >
                Apply Now on PM Portal
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="max-w-4xl mx-auto px-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={handleRetake}
              variant="outline"
              size="lg"
              className="w-full border-blue-200 text-blue-600 hover:bg-blue-50"
            >
              <RefreshCw className="w-5 h-5 mr-2" />
              Retake Assessment
            </Button>
          </div>
          <p className="text-xs text-center text-gray-500 mt-2">
            Use the PM Scheme ID when applying on the official portal
          </p>
        </div>

        {/* Help Section */}
        <div className="bg-blue-50 rounded-lg p-4 md:p-6 border border-blue-100">
          <h3 className="font-bold text-gray-900 mb-2">Next Steps</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex gap-2">
              <span className="text-blue-600">1.</span>
              <span>
                Review all recommendations and shortlist your favorites
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-blue-600">2.</span>
              <span>
                Click "Apply Now" to submit your application for an internship
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-blue-600">3.</span>
              <span>
                Not satisfied? Update your profile to get different
                recommendations
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}