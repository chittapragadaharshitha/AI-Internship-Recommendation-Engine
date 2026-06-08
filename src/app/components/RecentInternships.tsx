import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  ChevronDown,
  ChevronUp,
  MapPin,
  Calendar,
  DollarSign,
  Building2,
  Briefcase,
  ExternalLink,
} from "lucide-react";
import { internships } from "../data/internships";

export function RecentInternships() {
  const [isOpen, setIsOpen] = useState(false);

  // Get the 5 most recent internships (last 5 in the array)
  const recentInternships = internships.slice(-5).reverse();

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-900">
            Recently Added Internships
          </span>
          <Badge variant="secondary" className="bg-blue-100 text-blue-700">
            {recentInternships.length} New
          </Badge>
        </div>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-gray-600" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-600" />
        )}
      </button>

      {isOpen && (
        <div className="border-t border-gray-200 divide-y divide-gray-100">
          {recentInternships.map((internship) => (
            <div
              key={internship.id}
              className="p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="mb-2">
                <h4 className="font-semibold text-gray-900 mb-1">
                  {internship.title}
                </h4>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>{internship.company}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-3 text-xs text-gray-600">
                <div className="flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-blue-600" />
                  <span>{internship.sector}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-blue-600" />
                  <span>{internship.location}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-blue-600" />
                  <span>{internship.duration}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <DollarSign className="w-3.5 h-3.5 text-blue-600" />
                  <span className="font-medium">{internship.stipend}</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono bg-blue-50 text-blue-700 px-2 py-1 rounded border border-blue-200">
                  {internship.pmSchemeId}
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  className="text-xs h-7"
                  onClick={() =>
                    window.open(
                      "https://pminternship.mca.gov.in/login/",
                      "_blank"
                    )
                  }
                >
                  View
                  <ExternalLink className="w-3 h-3 ml-1" />
                </Button>
              </div>
            </div>
          ))}

          <div className="p-3 bg-gray-50">
            <Button
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              onClick={() =>
                window.open("https://pminternship.mca.gov.in/login/", "_blank")
              }
            >
              View All on PM Portal
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
