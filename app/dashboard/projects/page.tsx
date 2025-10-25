"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import { FolderOpen, Trash2, Eye, Calendar, Zap, Battery, Droplets } from "lucide-react";

export default function Projects() {
  const router = useRouter();
  const [projects, setProjects] = useState<any[]>([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      router.push("/auth/signin");
      return;
    }

    const savedProjects = localStorage.getItem("projects");
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    }
  }, [router]);

  const deleteProject = (id: number) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce projet?")) {
      const updatedProjects = projects.filter(p => p.id !== id);
      setProjects(updatedProjects);
      localStorage.setItem("projects", JSON.stringify(updatedProjects));
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "On-grid":
        return <Zap className="w-5 h-5" />;
      case "Off-grid":
        return <Battery className="w-5 h-5" />;
      case "Pompage solaire":
        return <Droplets className="w-5 h-5" />;
      default:
        return <FolderOpen className="w-5 h-5" />;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case "On-grid":
        return "bg-green-100 text-green-600";
      case "Off-grid":
        return "bg-blue-100 text-blue-600";
      case "Pompage solaire":
        return "bg-cyan-100 text-cyan-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const filteredProjects = filter === "all" 
    ? projects 
    : projects.filter(p => p.type === filter);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Mes projets</h1>
            <p className="text-gray-600">
              Gérez tous vos projets solaires en un seul endroit
            </p>
          </div>

          <div className="mb-6 flex items-center gap-4">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filter === "all"
                  ? "bg-green-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              Tous ({projects.length})
            </button>
            <button
              onClick={() => setFilter("On-grid")}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filter === "On-grid"
                  ? "bg-green-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              On-grid ({projects.filter(p => p.type === "On-grid").length})
            </button>
            <button
              onClick={() => setFilter("Off-grid")}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filter === "Off-grid"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              Off-grid ({projects.filter(p => p.type === "Off-grid").length})
            </button>
            <button
              onClick={() => setFilter("Pompage solaire")}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filter === "Pompage solaire"
                  ? "bg-cyan-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              Pompage ({projects.filter(p => p.type === "Pompage solaire").length})
            </button>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-12 text-center border border-gray-100">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FolderOpen className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Aucun projet trouvé
              </h3>
              <p className="text-gray-600 mb-6">
                {filter === "all" 
                  ? "Commencez par créer votre premier projet solaire"
                  : `Aucun projet de type ${filter} pour le moment`
                }
              </p>
              <button
                onClick={() => router.push("/dashboard")}
                className="inline-block px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-all"
              >
                Créer un projet
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all overflow-hidden"
                >
                  <div className={`h-2 ${
                    project.type === "On-grid" ? "bg-green-600" :
                    project.type === "Off-grid" ? "bg-blue-600" :
                    "bg-cyan-600"
                  }`}></div>
                  
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-lg ${getColor(project.type)} flex items-center justify-center`}>
                        {getIcon(project.type)}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        project.status === "completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-blue-100 text-blue-700"
                      }`}>
                        {project.status === "completed" ? "Terminé" : "En cours"}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {project.name}
                    </h3>
                    
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                      <span className={`px-2 py-1 rounded ${getColor(project.type)} text-xs font-medium`}>
                        {project.type}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(project.date).toLocaleDateString("fr-FR")}
                      </span>
                    </div>

                    {project.results && (
                      <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          {project.type === "On-grid" && (
                            <>
                              <div>
                                <p className="text-gray-600">Panneaux</p>
                                <p className="font-semibold text-gray-900">{project.results.numberOfPanels}</p>
                              </div>
                              <div>
                                <p className="text-gray-600">Production</p>
                                <p className="font-semibold text-gray-900">{project.results.dailyProduction} kWh/j</p>
                              </div>
                            </>
                          )}
                          {project.type === "Off-grid" && (
                            <>
                              <div>
                                <p className="text-gray-600">Panneaux</p>
                                <p className="font-semibold text-gray-900">{project.results.numberOfPanels}</p>
                              </div>
                              <div>
                                <p className="text-gray-600">Batteries</p>
                                <p className="font-semibold text-gray-900">{project.results.numberOfBatteries}</p>
                              </div>
                            </>
                          )}
                          {project.type === "Pompage solaire" && (
                            <>
                              <div>
                                <p className="text-gray-600">Panneaux</p>
                                <p className="font-semibold text-gray-900">{project.results.numberOfPanels}</p>
                              </div>
                              <div>
                                <p className="text-gray-600">Eau/jour</p>
                                <p className="font-semibold text-gray-900">{project.results.dailyWaterProduction} L</p>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          alert("Fonctionnalité de visualisation détaillée à venir!");
                        }}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all"
                      >
                        <Eye className="w-4 h-4" />
                        Voir
                      </button>
                      <button
                        onClick={() => deleteProject(project.id)}
                        className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
