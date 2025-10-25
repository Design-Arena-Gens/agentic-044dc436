"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import { Battery, Save, Calculator } from "lucide-react";

export default function OffGridCalculator() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    projectName: "",
    location: "",
    dailyConsumption: "",
    autonomyDays: "3",
    panelPower: "",
    batteryVoltage: "48",
    batteryCapacity: "",
    efficiency: "80",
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
    const autonomyDays = parseFloat(formData.autonomyDays);
    const panelPower = parseFloat(formData.panelPower);
    const batteryVoltage = parseFloat(formData.batteryVoltage);
    const efficiency = parseFloat(formData.efficiency) / 100;

    const totalEnergyNeeded = dailyConsumption * autonomyDays;
    const batteryCapacityNeeded = (totalEnergyNeeded * 1000) / (batteryVoltage * 0.5);
    const numberOfPanels = Math.ceil((dailyConsumption / (5 * efficiency)) / (panelPower / 1000));
    const totalPanelPower = numberOfPanels * panelPower;
    const numberOfBatteries = Math.ceil(batteryCapacityNeeded / 200);
    const totalBatteryCapacity = numberOfBatteries * 200;

    setResults({
      numberOfPanels,
      totalPanelPower,
      numberOfBatteries,
      totalBatteryCapacity: totalBatteryCapacity.toFixed(0),
      batteryCapacityNeeded: batteryCapacityNeeded.toFixed(0),
      dailyProduction: (totalPanelPower * 5 * efficiency / 1000).toFixed(2),
      estimatedCost: (totalPanelPower * 1.5 + numberOfBatteries * 500).toFixed(0),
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
      type: "Off-grid",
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
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <Battery className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Calcul Off-grid</h1>
                <p className="text-gray-600">Système autonome avec stockage d'énergie</p>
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: Chalet autonome"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: Alpes, France"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: 5"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Jours d'autonomie *
                  </label>
                  <input
                    type="number"
                    name="autonomyDays"
                    value={formData.autonomyDays}
                    onChange={handleChange}
                    required
                    min="1"
                    max="7"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: 3"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: 400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tension des batteries (V) *
                  </label>
                  <select
                    name="batteryVoltage"
                    value={formData.batteryVoltage}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="12">12V</option>
                    <option value="24">24V</option>
                    <option value="48">48V</option>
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: 80"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all"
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
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Nombre de panneaux solaires</p>
                  <p className="text-3xl font-bold text-blue-600">{results.numberOfPanels}</p>
                </div>

                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Puissance totale panneaux</p>
                  <p className="text-3xl font-bold text-green-600">{results.totalPanelPower} Wc</p>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Nombre de batteries</p>
                  <p className="text-3xl font-bold text-purple-600">{results.numberOfBatteries}</p>
                </div>

                <div className="p-4 bg-yellow-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Capacité totale batteries</p>
                  <p className="text-3xl font-bold text-yellow-600">{results.totalBatteryCapacity} Ah</p>
                </div>

                <div className="p-4 bg-cyan-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Production journalière</p>
                  <p className="text-3xl font-bold text-cyan-600">{results.dailyProduction} kWh</p>
                </div>

                <div className="p-4 bg-orange-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Coût estimé</p>
                  <p className="text-3xl font-bold text-orange-600">{results.estimatedCost} €</p>
                </div>
              </div>

              <button
                onClick={saveProject}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all"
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
