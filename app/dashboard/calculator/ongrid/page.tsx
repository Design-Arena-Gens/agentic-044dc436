"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import { Zap, Save, Calculator } from "lucide-react";

export default function OnGridCalculator() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    projectName: "",
    location: "",
    dailyConsumption: "",
    peakPower: "",
    panelPower: "",
    systemVoltage: "",
    efficiency: "85",
    orientation: "south",
    tilt: "30",
  });

  const [results, setResults] = useState<any>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const calculateSystem = () => {
    const dailyConsumption = parseFloat(formData.dailyConsumption);
    const peakPower = parseFloat(formData.peakPower);
    const panelPower = parseFloat(formData.panelPower);
    const efficiency = parseFloat(formData.efficiency) / 100;

    const numberOfPanels = Math.ceil(peakPower / panelPower);
    const totalPower = numberOfPanels * panelPower;
    const dailyProduction = (totalPower * 5 * efficiency) / 1000;
    const annualProduction = dailyProduction * 365;
    const annualSavings = annualProduction * 0.15;

    setResults({
      numberOfPanels,
      totalPower,
      dailyProduction: dailyProduction.toFixed(2),
      annualProduction: annualProduction.toFixed(2),
      annualSavings: annualSavings.toFixed(2),
      roiYears: (totalPower * 1.5 / annualSavings).toFixed(1),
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
      type: "On-grid",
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
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Calcul On-grid</h1>
                <p className="text-gray-600">Système connecté au réseau électrique</p>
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Ex: Installation résidentielle"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Ex: Paris, France"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Paramètres du système</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Consommation journalière (kWh) *
                  </label>
                  <input
                    type="number"
                    name="dailyConsumption"
                    value={formData.dailyConsumption}
                    onChange={handleChange}
                    required
                    step="0.1"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Ex: 25"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Puissance crête souhaitée (kWc) *
                  </label>
                  <input
                    type="number"
                    name="peakPower"
                    value={formData.peakPower}
                    onChange={handleChange}
                    required
                    step="0.1"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Ex: 6"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Ex: 400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tension du système (V) *
                  </label>
                  <select
                    name="systemVoltage"
                    value={formData.systemVoltage}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">Sélectionner</option>
                    <option value="230">230V (Monophasé)</option>
                    <option value="400">400V (Triphasé)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Orientation
                  </label>
                  <select
                    name="orientation"
                    value={formData.orientation}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="south">Sud</option>
                    <option value="south-east">Sud-Est</option>
                    <option value="south-west">Sud-Ouest</option>
                    <option value="east">Est</option>
                    <option value="west">Ouest</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Inclinaison (degrés)
                  </label>
                  <input
                    type="number"
                    name="tilt"
                    value={formData.tilt}
                    onChange={handleChange}
                    min="0"
                    max="90"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Ex: 30"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rendement du système (%)
                  </label>
                  <input
                    type="number"
                    name="efficiency"
                    value={formData.efficiency}
                    onChange={handleChange}
                    min="50"
                    max="100"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Ex: 85"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-all"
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
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Nombre de panneaux</p>
                  <p className="text-3xl font-bold text-green-600">{results.numberOfPanels}</p>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Puissance totale</p>
                  <p className="text-3xl font-bold text-blue-600">{results.totalPower} Wc</p>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Production journalière</p>
                  <p className="text-3xl font-bold text-purple-600">{results.dailyProduction} kWh</p>
                </div>

                <div className="p-4 bg-yellow-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Production annuelle</p>
                  <p className="text-3xl font-bold text-yellow-600">{results.annualProduction} kWh</p>
                </div>

                <div className="p-4 bg-cyan-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Économies annuelles</p>
                  <p className="text-3xl font-bold text-cyan-600">{results.annualSavings} €</p>
                </div>

                <div className="p-4 bg-orange-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Retour sur investissement</p>
                  <p className="text-3xl font-bold text-orange-600">{results.roiYears} ans</p>
                </div>
              </div>

              <button
                onClick={saveProject}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-all"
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
