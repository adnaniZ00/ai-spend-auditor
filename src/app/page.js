"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";

const AI_TOOLS = [
  "Cursor", "GitHub Copilot", "Claude", "ChatGPT", 
  "Anthropic API", "OpenAI API", "Gemini", "Windsurf"
];

const USE_CASES = ["coding", "writing", "data", "research", "mixed"];

export default function Home() {
  // 1. Define our state
  const [isLoaded, setIsLoaded] = useState(false);
  const [teamSize, setTeamSize] = useState("");
  const [useCase, setUseCase] = useState("coding");
  const [tools, setTools] = useState([
    { id: 1, name: "ChatGPT", plan: "Plus", spend: 20, seats: 1 }
  ]);

  // 2. Load from LocalStorage on mount (Fulfills the persistence requirement)
  useEffect(() => {
    const savedData = localStorage.getItem("aiSpendData");
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setTeamSize(parsed.teamSize || "");
      setUseCase(parsed.useCase || "coding");
      setTools(parsed.tools || []);
    }
    setIsLoaded(true); // Prevents hydration mismatch
  }, []);

  // 3. Save to LocalStorage whenever state changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("aiSpendData", JSON.stringify({ teamSize, useCase, tools }));
    }
  }, [teamSize, useCase, tools, isLoaded]);

  // Helper functions for the dynamic tool list
  const addTool = () => {
    setTools([...tools, { id: Date.now(), name: "Cursor", plan: "Pro", spend: 0, seats: 1 }]);
  };

  const removeTool = (id) => {
    setTools(tools.filter(t => t.id !== id));
  };

  const updateTool = (id, field, value) => {
    setTools(tools.map(t => t.id === id ? { ...t, [field]: value } : t));
  };

  // Run the audit (We will build the actual logic tomorrow)
  const handleAudit = () => {
    alert("Audit Engine coming on Day 3!");
    console.log({ teamSize, useCase, tools });
  };

  // Don't render until localStorage is checked to prevent UI flashing
  if (!isLoaded) return null;

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">AI Spend Auditor</h1>
          <p className="mt-3 text-lg text-slate-600">Find out if you are overpaying for your team's AI tools in 30 seconds.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Company Profile</CardTitle>
            <CardDescription>Tell us a bit about your team's size and primary focus.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none">Total Team Size</label>
                <input 
                  type="number" 
                  value={teamSize} 
                  onChange={(e) => setTeamSize(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g. 10"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none">Primary Use Case</label>
                <select 
                  value={useCase} 
                  onChange={(e) => setUseCase(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {USE_CASES.map(uc => (
                    <option key={uc} value={uc}>{uc.charAt(0).toUpperCase() + uc.slice(1)}</option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Current Stack</CardTitle>
              <CardDescription>List the tools you are currently paying for.</CardDescription>
            </div>
            <Button onClick={addTool} variant="outline" size="sm" className="flex items-center gap-2">
              <Plus className="w-4 h-4" /> Add Tool
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {tools.map((tool) => (
              <div key={tool.id} className="flex flex-wrap items-end gap-3 p-4 border rounded-lg bg-slate-50/50">
                
                <div className="flex-1 min-w-[150px] space-y-2">
                  <label className="text-xs font-semibold text-slate-500 uppercase">Tool</label>
                  <select 
                    value={tool.name} 
                    onChange={(e) => updateTool(tool.id, 'name', e.target.value)}
                    className="flex h-9 w-full rounded-md border border-slate-300 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {AI_TOOLS.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>

                <div className="w-32 space-y-2">
                  <label className="text-xs font-semibold text-slate-500 uppercase">Plan</label>
                  <input 
                    type="text" 
                    value={tool.plan} 
                    onChange={(e) => updateTool(tool.id, 'plan', e.target.value)}
                    className="flex h-9 w-full rounded-md border border-slate-300 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. Pro"
                  />
                </div>

                <div className="w-24 space-y-2">
                  <label className="text-xs font-semibold text-slate-500 uppercase">Seats</label>
                  <input 
                    type="number" 
                    value={tool.seats} 
                    onChange={(e) => updateTool(tool.id, 'seats', Number(e.target.value))}
                    className="flex h-9 w-full rounded-md border border-slate-300 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="w-32 space-y-2">
                  <label className="text-xs font-semibold text-slate-500 uppercase">Spend ($/mo)</label>
                  <input 
                    type="number" 
                    value={tool.spend} 
                    onChange={(e) => updateTool(tool.id, 'spend', Number(e.target.value))}
                    className="flex h-9 w-full rounded-md border border-slate-300 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <Button variant="ghost" size="icon" onClick={() => removeTool(tool.id)} className="h-9 w-9 text-red-500 hover:text-red-700 hover:bg-red-50">
                  <Trash2 className="w-4 h-4" />
                </Button>

              </div>
            ))}
          </CardContent>
        </Card>

        <Button onClick={handleAudit} className="w-full text-lg h-14 bg-blue-600 hover:bg-blue-700 text-white">
          Run Free Audit
        </Button>

      </div>
    </main>
  );
}