import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Checkbox } from "../components/ui/checkbox";
import { ArrowLeft, ArrowRight, User } from "lucide-react";
import { internships } from "../data/internships";
import { getUniqueSectors, getUniqueStates } from "../utils/recommendation";

export function ProfileForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    education: "",
    skills: [] as string[],
    sectorInterest: "",
    location: "",
  });

  const sectors = getUniqueSectors(internships);
  const states = ["Any Location", ...getUniqueStates(internships)];

  const availableSkills = [
    "Programming",
    "Web Development",
    "Communication",
    "Problem Solving",
    "Data Analysis",
    "Writing",
    "Design",
    "Management",
    "Customer Service",
    "Research",
    "Engineering",
    "Teaching",
    "Sales",
    "Accounting",
  ];

  const educationOptions = [
    "B.Tech/BE (Engineering)",
    "BCA/MCA (Computer Applications)",
    "BSc (Science)",
    "BCom (Commerce)",
    "BA (Arts)",
    "BBA/MBA (Business)",
    "Diploma (Engineering/Other)",
    "LLB (Law)",
    "Medical/Nursing",
    "Agriculture",
    "Other",
  ];

  const handleSkillToggle = (skill: string) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.education ||
      formData.skills.length === 0 ||
      !formData.sectorInterest ||
      !formData.location
    ) {
      alert("Please fill all required fields");
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert("Please enter a valid email address");
      return;
    }

    // Store profile in sessionStorage
    sessionStorage.setItem("candidateProfile", JSON.stringify(formData));
    navigate("/recommendations");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="bg-blue-600 text-white py-4 px-4 shadow-md">
        <div className="max-w-3xl mx-auto flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/")}
            className="text-white hover:bg-blue-700 hover:text-white"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-xl md:text-2xl font-bold">Your Profile</h1>
            <p className="text-sm text-blue-100">Tell us about yourself</p>
          </div>
        </div>
      </header>

      {/* Form */}
      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Build Your Profile
              </h2>
              <p className="text-sm text-gray-600">
                Help us find the best internships for you
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name">
                Your Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                className="w-full"
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">
                Email Address <span className="text-red-500">*</span>
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full"
              />
              <p className="text-xs text-gray-500">
                We'll send your recommendations to this email
              </p>
            </div>

            {/* Education */}
            <div className="space-y-2">
              <Label htmlFor="education">
                Education Level <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.education}
                onValueChange={(value) =>
                  setFormData({ ...formData, education: value })
                }
              >
                <SelectTrigger className="text-base">
                  <SelectValue placeholder="Select your education" />
                </SelectTrigger>
                <SelectContent>
                  {educationOptions.map((edu) => (
                    <SelectItem key={edu} value={edu}>
                      {edu}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Skills */}
            <div className="space-y-3">
              <Label>
                Your Skills <span className="text-red-500">*</span>
              </Label>
              <p className="text-sm text-gray-600">
                Select at least 1-3 skills you have
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {availableSkills.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center space-x-2 p-3 rounded-lg border border-gray-200 hover:bg-gray-50"
                  >
                    <Checkbox
                      id={skill}
                      checked={formData.skills.includes(skill)}
                      onCheckedChange={() => handleSkillToggle(skill)}
                    />
                    <label
                      htmlFor={skill}
                      className="text-sm font-medium cursor-pointer flex-1"
                    >
                      {skill}
                    </label>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500">
                Selected: {formData.skills.length} skill(s)
              </p>
            </div>

            {/* Sector Interest */}
            <div className="space-y-2">
              <Label htmlFor="sector">
                Sector of Interest <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.sectorInterest}
                onValueChange={(value) =>
                  setFormData({ ...formData, sectorInterest: value })
                }
              >
                <SelectTrigger className="text-base">
                  <SelectValue placeholder="Choose a sector" />
                </SelectTrigger>
                <SelectContent>
                  {sectors.map((sector) => (
                    <SelectItem key={sector} value={sector}>
                      {sector}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Location Preference */}
            <div className="space-y-2">
              <Label htmlFor="location">
                Location Preference <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.location}
                onValueChange={(value) =>
                  setFormData({ ...formData, location: value })
                }
              >
                <SelectTrigger className="text-base">
                  <SelectValue placeholder="Select preferred state" />
                </SelectTrigger>
                <SelectContent>
                  {states.map((state) => (
                    <SelectItem key={state} value={state}>
                      {state}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-gray-500">
                Select "Any Location" to see all options
              </p>
            </div>

            {/* Submit Button */}
            <div className="pt-4 border-t border-gray-200">
              <Button
                type="submit"
                size="lg"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white text-base"
              >
                Find My Internships
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </form>
        </div>

        {/* Help Text */}
        <div className="mt-6 bg-blue-50 rounded-lg p-4 border border-blue-100">
          <p className="text-sm text-gray-700">
            <strong>Need help?</strong> Select options that best describe you.
            The AI will match you with internships based on your profile. You
            can always come back and update your choices.
          </p>
        </div>
      </main>
    </div>
  );
}