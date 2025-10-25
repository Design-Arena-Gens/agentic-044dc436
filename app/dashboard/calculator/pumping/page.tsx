"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import { Droplets, Save, Calculator } from "lucide-react";

export default function PumpingCalculator() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    projectName: "",
    location: "",
    waterDemand: "",
    pumpingHeight: "",
    pumpEfficiency: "60",
    panelPower: "",
    sunHours: "5",
    pumpType: "submersible",
    waterSource: "well",
  });

  const [results, setResults] = useState<any>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const calculateSystem = () => {
    const waterDemand = parseFloat(formData.waterDemand);
    const pumpingHeight = parseFloat(formData.pumpingHeight);
    const pumpEfficiency = parseFloat(formData.pumpEfficiency) / 100;
    const panelPower = parseFloat(formData.panelPower);
    const sunHours = parseFloat(formData.sunHours);

    const hydraulicPower = (waterDemand * pumpingHeight * 9.81) / (3600 * pumpEfficiency);
    const requiredPower = hydraulicPower / 0.85;
    const numberOfPanels = Math.ceil(requiredPower / (panelPower / 1000));
    const totalPanelPower = numberOfPanels * panelPower;
    const dailyWaterProduction = (totalPanelPower * sunHours * pumpEfficiency * 0.85 * 3600) / (pumpingHeight * 9.81);
    const annualWaterProduction = dailyWaterProduction * 365;

    setResults({
      hydraulicPower: hydraulicPower.toFixed(2),
      requiredPower: requiredPower.toFixed(2),
      numberOfPanels,
      totalPanelPower,
      dailyWaterProduction: dailyWaterProduction.toFixed(0),
      annualWaterProduction: annualWaterProduction.toFixed(0),
      estimatedCost: (totalPanelPower * 1.5 + 2000).toFixed(0),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    calculateSystem();
  };

  const saveProject = () => {
    const project = {
      id: Date.now(),
      name: formData.projectName,
      type: "Pompage solaire",
      status: "completed",
      date: new Date().toISOString(),
      data: formData,
      results,
    };

    const savedProjects = localStorage.getItem("projects");
    const projects = savedProjects ? JSON.parse(savedProjects) : [];
    projects.unshift(project);
    localStorage.setItem("projects", JSON.stringify(projects));

    router.push("/dashboard/projects");
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-cyan-600 rounded-lg flex items-center justify-center">
                <Droplets className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Calcul Pompage solaire</h1>
                <p className="text-gray-600">Système de pompage pour irrigation et eau potable</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Informations du projet</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom du projet *
                  </label>
                  <input
                    type="text"
                    name="projectName"
                    value={formData.projectName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                    placeholder="Ex: Pompage agricole"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Localisation *
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                    placeholder="Ex: Provence, France"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Paramètres du système</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Besoin en eau journalier (m³/jour) *
                  </label>
                  <input
                    type="number"
                    name="waterDemand"
                    value={formData.waterDemand}
                    onChange={handleChange}
                    required
                    step="0.1"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                    placeholder="Ex: 50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hauteur de pompage (m) *
                  </label>
                  <input
                    type="number"
                    name="pumpingHeight"
                    value={formData.pumpingHeight}
                    onChange={handleChange}
                    required
                    step="0.1"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                    placeholder="Ex: 30"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type de pompe
                  </label>
                  <select
                    name="pumpType"
                    value={formData.pumpType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  >
                    <option value="submersible">Submersible</option>
                    <option value="surface">Surface</option>
                    <option value="floating">Flottante</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Source d'eau
                  </label>
                  <select
                    name="waterSource"
                    value={formData.waterSource}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  >
                    <option value="well">Puits</option>
                    <option value="borehole">Forage</option>
                    <option value="river">Rivière</option>
                    <option value="lake">Lac</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rendement de la pompe (%)
                  </label>
                  <input
                    type="number"
                    name="pumpEfficiency"
                    value={formData.pumpEfficiency}
                    onChange={handleChange}
                    min="40"
                    max="80"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                    placeholder="Ex: 60"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Puissance par panneau (Wc) *
                  </label>
                  <input
                    type="number"
                    name="panelPower"
                    value={formData.panelPower}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                    placeholder="Ex: 400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Heures d'ensoleillement moyen
                  </label>
                  <input
                    type="number"
                    name="sunHours"
                    value={formData.sunHours}
                    onChange={handleChange}
                    min="3"
                    max="8"
                    step="0.5"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                    placeholder="Ex: 5"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-cyan-600 text-white font-semibold rounded-lg hover:bg-cyan-700 transition-all"
              >
                <Calculator className="w-5 h-5" />
                Calculer
              </button>
            </div>
          </form>

          {results && (
            <div className="mt-8 bg-white rounded-xl shadow-sm p-6 border border-gray-100 animate-fade-in">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Résultats du calcul</h2>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="p-4 bg-cyan-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Puissance hydraulique</p>
                  <p className="text-3xl font-bold text-cyan-600">{results.hydraulicPower} kW</p>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Puissance requise</p>
                  <p className="text-3xl font-bold text-blue-600">{results.requiredPower} kW</p>
                </div>

                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Nombre de panneaux</p>
                  <p className="text-3xl font-bold text-green-600">{results.numberOfPanels}</p>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Puissance totale</p>
                  <p className="text-3xl font-bold text-purple-600">{results.totalPanelPower} Wc</p>
                </div>

                <div className="p-4 bg-yellow-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Production d'eau journalière</p>
                  <p className="text-3xl font-bold text-yellow-600">{results.dailyWaterProduction} L</p>
                </div>

                <div className="p-4 bg-orange-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Coût estimé</p>
                  <p className="text-3xl font-bold text-orange-600">{results.estimatedCost} €</p>
                </div>
              </div>

              <button
                onClick={saveProject}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-cyan-600 text-white font-semibold rounded-lg hover:bg-cyan-700 transition-all"
              >
                <Save className="w-5 h-5" />
                Enregistrer le projet
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
