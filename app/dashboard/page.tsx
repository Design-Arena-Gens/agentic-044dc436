"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import { Zap, Battery, Droplets, Plus, TrendingUp, Clock, CheckCircle } from "lucide-react";

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<{ name?: string; email: string } | null>(null);
  const [projects, setProjects] = useState<any[]>([]);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      router.push("/auth/signin");
      return;
    }
    setUser(JSON.parse(userData));

    const savedProjects = localStorage.getItem("projects");
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    }
  }, [router]);

  if (!user) {
    return null;
  }

  const stats = [
    {
      label: "Projets totaux",
      value: projects.length,
      icon: CheckCircle,
      color: "bg-green-100 text-green-600",
    },
    {
      label: "En cours",
      value: projects.filter(p => p.status === "in_progress").length,
      icon: Clock,
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: "Terminés",
      value: projects.filter(p => p.status === "completed").length,
      icon: TrendingUp,
      color: "bg-purple-100 text-purple-600",
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Bienvenue, {user.name || user.email.split("@")[0]}!
            </h1>
            <p className="text-gray-600">
              Gérez vos projets solaires et créez de nouvelles notes de calcul
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-3xl font-bold text-gray-900">{stat.value}</span>
                  </div>
                  <p className="text-gray-600 font-medium">{stat.label}</p>
                </div>
              );
            })}
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Créer un nouveau calcul</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Link
                href="/dashboard/calculator/ongrid"
                className="group bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-lg hover:border-green-500 transition-all"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-600 transition-colors">
                  <Zap className="w-8 h-8 text-green-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Calcul On-grid</h3>
                <p className="text-gray-600 mb-4">
                  Système connecté au réseau électrique
                </p>
                <div className="flex items-center text-green-600 font-semibold group-hover:text-green-700">
                  <Plus className="w-5 h-5 mr-1" />
                  Nouveau calcul
                </div>
              </Link>

              <Link
                href="/dashboard/calculator/offgrid"
                className="group bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-lg hover:border-blue-500 transition-all"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                  <Battery className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Calcul Off-grid</h3>
                <p className="text-gray-600 mb-4">
                  Système autonome avec stockage
                </p>
                <div className="flex items-center text-blue-600 font-semibold group-hover:text-blue-700">
                  <Plus className="w-5 h-5 mr-1" />
                  Nouveau calcul
                </div>
              </Link>

              <Link
                href="/dashboard/calculator/pumping"
                className="group bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-lg hover:border-cyan-500 transition-all"
              >
                <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-cyan-600 transition-colors">
                  <Droplets className="w-8 h-8 text-cyan-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Calcul Pompage</h3>
                <p className="text-gray-600 mb-4">
                  Système de pompage solaire
                </p>
                <div className="flex items-center text-cyan-600 font-semibold group-hover:text-cyan-700">
                  <Plus className="w-5 h-5 mr-1" />
                  Nouveau calcul
                </div>
              </Link>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Projets récents</h2>
              <Link
                href="/dashboard/projects"
                className="text-green-600 hover:text-green-700 font-semibold"
              >
                Voir tous →
              </Link>
            </div>
            
            {projects.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm p-12 text-center border border-gray-100">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Plus className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Aucun projet pour le moment
                </h3>
                <p className="text-gray-600 mb-6">
                  Commencez par créer votre premier calcul solaire
                </p>
                <Link
                  href="/dashboard/calculator/ongrid"
                  className="inline-block px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-all"
                >
                  Créer un projet
                </Link>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {projects.slice(0, 4).map((project, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-1">
                          {project.name}
                        </h3>
                        <p className="text-sm text-gray-600">{project.type}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        project.status === "completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-blue-100 text-blue-700"
                      }`}>
                        {project.status === "completed" ? "Terminé" : "En cours"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>{new Date(project.date).toLocaleDateString("fr-FR")}</span>
                      <Link
                        href={`/dashboard/projects/${project.id}`}
                        className="text-green-600 hover:text-green-700 font-semibold"
                      >
                        Voir détails →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
