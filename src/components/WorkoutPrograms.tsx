
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Play, Clock, Users, Trophy, Target } from "lucide-react";

const programs = [
  {
    id: 1,
    name: "Débutant - 4 semaines",
    description: "Programme parfait pour commencer la musculation à domicile",
    duration: "4 semaines",
    sessionsPerWeek: 3,
    difficulty: "Débutant",
    category: "Programme complet",
    workouts: [
      {
        name: "Jour 1 - Full Body",
        duration: 25,
        exercises: [
          { name: "Pompes (genoux)", duration: 30, rest: 30, reps: "8-12" },
          { name: "Squats", duration: 45, rest: 30, reps: "12-15" },
          { name: "Planche", duration: 20, rest: 40, reps: "Tenir" },
          { name: "Fentes", duration: 45, rest: 30, reps: "10 chaque" }
        ]
      }
    ]
  },
  {
    id: 2,
    name: "HIIT Intense",
    description: "Brûlez un maximum de calories en un minimum de temps",
    duration: "15-20 min",
    sessionsPerWeek: 4,
    difficulty: "Avancé",
    category: "Cardio",
    workouts: [
      {
        name: "HIIT Express",
        duration: 15,
        exercises: [
          { name: "Burpees", duration: 30, rest: 10, reps: "Max" },
          { name: "Jumping Jacks", duration: 30, rest: 10, reps: "Max" },
          { name: "Mountain Climbers", duration: 30, rest: 10, reps: "Max" },
          { name: "High Knees", duration: 30, rest: 10, reps: "Max" }
        ]
      }
    ]
  },
  {
    id: 3,
    name: "Force & Masse",
    description: "Développez votre force et votre masse musculaire",
    duration: "6 semaines",
    sessionsPerWeek: 4,
    difficulty: "Intermédiaire",
    category: "Force",
    workouts: [
      {
        name: "Haut du corps - Force",
        duration: 35,
        exercises: [
          { name: "Pompes", duration: 45, rest: 60, reps: "Max" },
          { name: "Pompes diamant", duration: 30, rest: 60, reps: "Max" },
          { name: "Pike push-ups", duration: 30, rest: 60, reps: "Max" },
          { name: "Dips sur chaise", duration: 45, rest: 60, reps: "Max" }
        ]
      }
    ]
  },
  {
    id: 4,
    name: "Core Crusher",
    description: "Renforcez votre sangle abdominale en profondeur",
    duration: "3 semaines",
    sessionsPerWeek: 5,
    difficulty: "Intermédiaire",
    category: "Abdominaux",
    workouts: [
      {
        name: "Abdos Intense",
        duration: 20,
        exercises: [
          { name: "Planche", duration: 45, rest: 15, reps: "Tenir" },
          { name: "Crunchs", duration: 45, rest: 15, reps: "Max" },
          { name: "Planche latérale", duration: 30, rest: 15, reps: "Chaque côté" },
          { name: "Dead Bug", duration: 45, rest: 15, reps: "Alterné" }
        ]
      }
    ]
  },
  {
    id: 5,
    name: "Legs Power",
    description: "Sculptez et renforcez vos jambes et fessiers",
    duration: "4 semaines",
    sessionsPerWeek: 3,
    difficulty: "Intermédiaire",
    category: "Bas du corps",
    workouts: [
      {
        name: "Jambes & Fessiers",
        duration: 30,
        exercises: [
          { name: "Squats", duration: 45, rest: 30, reps: "15-20" },
          { name: "Fentes sautées", duration: 30, rest: 30, reps: "12 chaque" },
          { name: "Squats sumo", duration: 45, rest: 30, reps: "15-20" },
          { name: "Wall sit", duration: 30, rest: 30, reps: "Tenir" }
        ]
      }
    ]
  },
  {
    id: 6,
    name: "Mobilité & Récupération",
    description: "Améliorez votre mobilité et accélérez la récupération",
    duration: "Quotidien",
    sessionsPerWeek: 7,
    difficulty: "Débutant",
    category: "Bien-être",
    workouts: [
      {
        name: "Mobilité douce",
        duration: 15,
        exercises: [
          { name: "Étirements chat-vache", duration: 30, rest: 10, reps: "10" },
          { name: "Rotation des épaules", duration: 30, rest: 10, reps: "10 chaque sens" },
          { name: "Étirement des ischio", duration: 30, rest: 10, reps: "Tenir 30s" },
          { name: "Torsion du tronc", duration: 30, rest: 10, reps: "10 chaque côté" }
        ]
      }
    ]
  }
];

const WorkoutPrograms = ({ onStartWorkout }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Débutant": return "bg-green-100 text-green-800";
      case "Intermédiaire": return "bg-yellow-100 text-yellow-800";
      case "Avancé": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case "Programme complet": return "bg-purple-100 text-purple-800";
      case "Cardio": return "bg-orange-100 text-orange-800";
      case "Force": return "bg-blue-100 text-blue-800";
      case "Abdominaux": return "bg-pink-100 text-pink-800";
      case "Bas du corps": return "bg-indigo-100 text-indigo-800";
      case "Bien-être": return "bg-teal-100 text-teal-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold mb-2">Programmes d'entraînement</h2>
        <p className="text-gray-600">Choisissez le programme qui correspond à vos objectifs</p>
      </div>

      <div className="grid gap-6">
        {programs.map((program) => (
          <Card key={program.id} className="overflow-hidden">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg mb-2">{program.name}</CardTitle>
                  <p className="text-sm text-gray-600 mb-3">{program.description}</p>
                </div>
                <Trophy className="w-6 h-6 text-yellow-500 ml-2" />
              </div>
              
              <div className="flex flex-wrap gap-2">
                <Badge className={getDifficultyColor(program.difficulty)}>
                  {program.difficulty}
                </Badge>
                <Badge className={getCategoryColor(program.category)}>
                  {program.category}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-500" />
                  <span>{program.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-green-500" />
                  <span>{program.sessionsPerWeek}/semaine</span>
                </div>
              </div>

              {program.workouts && program.workouts.length > 0 && (
                <div className="bg-gray-50 p-3 rounded-lg">
                  <h4 className="font-medium mb-2 flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    Exemple de séance :
                  </h4>
                  <div className="text-sm">
                    <div className="font-medium">{program.workouts[0].name}</div>
                    <div className="text-gray-600 flex items-center gap-1 mt-1">
                      <Clock className="w-3 h-3" />
                      {program.workouts[0].duration} minutes
                    </div>
                  </div>
                </div>
              )}

              <Button 
                className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                onClick={() => onStartWorkout(program.workouts[0])}
              >
                <Play className="w-4 h-4 mr-2" />
                Commencer ce programme
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export { WorkoutPrograms };
