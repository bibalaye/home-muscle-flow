
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Timer, Trophy, User, Dumbbell, Calendar } from "lucide-react";
import { ExerciseList } from "@/components/ExerciseList";
import { WorkoutPrograms } from "@/components/WorkoutPrograms";
import { ActiveWorkout } from "@/components/ActiveWorkout";
import { ProfileStats } from "@/components/ProfileStats";

const Index = () => {
  const [currentView, setCurrentView] = useState("home");
  const [activeWorkout, setActiveWorkout] = useState(null);

  if (activeWorkout) {
    return (
      <ActiveWorkout 
        workout={activeWorkout} 
        onComplete={() => setActiveWorkout(null)}
        onExit={() => setActiveWorkout(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white p-6 pb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">FitHome</h1>
            <p className="text-orange-100">Musculation à domicile</p>
          </div>
          <div className="bg-white/20 p-3 rounded-full">
            <Dumbbell className="w-6 h-6" />
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white/20 p-3 rounded-lg text-center">
            <Trophy className="w-5 h-5 mx-auto mb-1" />
            <div className="text-sm font-semibold">7</div>
            <div className="text-xs text-orange-100">Séances</div>
          </div>
          <div className="bg-white/20 p-3 rounded-lg text-center">
            <Timer className="w-5 h-5 mx-auto mb-1" />
            <div className="text-sm font-semibold">45min</div>
            <div className="text-xs text-orange-100">Moyenne</div>
          </div>
          <div className="bg-white/20 p-3 rounded-lg text-center">
            <Calendar className="w-5 h-5 mx-auto mb-1" />
            <div className="text-sm font-semibold">3</div>
            <div className="text-xs text-orange-100">Cette semaine</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white shadow-sm border-b">
        <div className="flex">
          {[
            { id: "home", label: "Accueil", icon: Play },
            { id: "exercises", label: "Exercices", icon: Dumbbell },
            { id: "programs", label: "Programmes", icon: Calendar },
            { id: "profile", label: "Profil", icon: User }
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setCurrentView(id)}
              className={`flex-1 flex flex-col items-center py-3 px-2 transition-colors ${
                currentView === id
                  ? "text-orange-600 border-b-2 border-orange-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <Icon className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 pb-20">
        {currentView === "home" && (
          <div className="space-y-6">
            {/* Quick Start */}
            <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Play className="w-5 h-5" />
                  Entraînement rapide
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-blue-100">
                  Prêt pour une séance de 20 minutes ?
                </p>
                <Button 
                  variant="secondary" 
                  className="w-full bg-white text-blue-600 hover:bg-blue-50"
                  onClick={() => setActiveWorkout({
                    name: "Express Full Body",
                    duration: 20,
                    exercises: [
                      { name: "Pompes", duration: 45, rest: 15, reps: "Max" },
                      { name: "Squats", duration: 45, rest: 15, reps: "Max" },
                      { name: "Planche", duration: 30, rest: 30, reps: "Tenir" },
                      { name: "Burpees", duration: 45, rest: 15, reps: "Max" }
                    ]
                  })}
                >
                  Commencer maintenant
                </Button>
              </CardContent>
            </Card>

            {/* Today's Recommendation */}
            <Card>
              <CardHeader>
                <CardTitle>Recommandé aujourd'hui</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                  <div>
                    <h3 className="font-semibold text-orange-900">Haut du corps</h3>
                    <p className="text-sm text-orange-700">30 minutes • Niveau intermédiaire</p>
                  </div>
                  <Button 
                    size="sm" 
                    className="bg-orange-500 hover:bg-orange-600"
                    onClick={() => setActiveWorkout({
                      name: "Haut du corps",
                      duration: 30,
                      exercises: [
                        { name: "Pompes classiques", duration: 45, rest: 15, reps: "12-15" },
                        { name: "Pompes diamant", duration: 45, rest: 15, reps: "10-12" },
                        { name: "Pike push-ups", duration: 45, rest: 15, reps: "8-10" },
                        { name: "Dips sur chaise", duration: 45, rest: 15, reps: "12-15" },
                        { name: "Planche", duration: 45, rest: 15, reps: "30-60s" }
                      ]
                    })}
                  >
                    <Play className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div>
                    <h3 className="font-semibold text-blue-900">Cardio HIIT</h3>
                    <p className="text-sm text-blue-700">15 minutes • Haute intensité</p>
                  </div>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-blue-500 text-blue-600 hover:bg-blue-50"
                    onClick={() => setActiveWorkout({
                      name: "Cardio HIIT",
                      duration: 15,
                      exercises: [
                        { name: "Jumping Jacks", duration: 30, rest: 10, reps: "Max" },
                        { name: "Burpees", duration: 30, rest: 10, reps: "Max" },
                        { name: "High Knees", duration: 30, rest: 10, reps: "Max" },
                        { name: "Mountain Climbers", duration: 30, rest: 10, reps: "Max" }
                      ]
                    })}
                  >
                    <Play className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {currentView === "exercises" && <ExerciseList />}
        {currentView === "programs" && <WorkoutPrograms onStartWorkout={setActiveWorkout} />}
        {currentView === "profile" && <ProfileStats />}
      </div>
    </div>
  );
};

export default Index;
