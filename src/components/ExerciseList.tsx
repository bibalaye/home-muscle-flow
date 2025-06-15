
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Play, Clock, Target } from "lucide-react";
import { Button } from "@/components/ui/button";

const exercises = [
  {
    id: 1,
    name: "Pompes classiques",
    category: "Haut du corps",
    difficulty: "Débutant",
    duration: "30-60s",
    description: "Exercice de base pour renforcer pectoraux, épaules et triceps",
    instructions: [
      "Position de planche, mains légèrement plus larges que les épaules",
      "Descendez en gardant le corps droit",
      "Remontez en poussant avec les bras"
    ],
    musclesWorked: ["Pectoraux", "Triceps", "Épaules"]
  },
  {
    id: 2,
    name: "Squats",
    category: "Bas du corps",
    difficulty: "Débutant",
    duration: "45-90s",
    description: "Mouvement fondamental pour les jambes et les fessiers",
    instructions: [
      "Pieds écartés largeur d'épaules",
      "Descendez comme pour vous asseoir",
      "Remontez en poussant sur les talons"
    ],
    musclesWorked: ["Quadriceps", "Fessiers", "Mollets"]
  },
  {
    id: 3,
    name: "Planche",
    category: "Core",
    difficulty: "Intermédiaire",
    duration: "30-120s",
    description: "Renforcement du core et stabilité du tronc",
    instructions: [
      "Position de planche sur les avant-bras",
      "Corps aligné de la tête aux pieds",
      "Maintenez la position en respirant"
    ],
    musclesWorked: ["Abdominaux", "Lombaires", "Épaules"]
  },
  {
    id: 4,
    name: "Burpees",
    category: "Full Body",
    difficulty: "Avancé",
    duration: "30-60s",
    description: "Exercice complet combinant cardio et force",
    instructions: [
      "Debout, descendez en squat",
      "Sautez en position de planche",
      "Pompe, sautez vers les mains, sautez vers le haut"
    ],
    musclesWorked: ["Tout le corps", "Cardio"]
  },
  {
    id: 5,
    name: "Fentes",
    category: "Bas du corps",
    difficulty: "Débutant",
    duration: "45-90s",
    description: "Renforcement unilatéral des jambes",
    instructions: [
      "Un pied devant, un pied derrière",
      "Descendez le genou arrière vers le sol",
      "Remontez en poussant sur la jambe avant"
    ],
    musclesWorked: ["Quadriceps", "Fessiers", "Mollets"]
  },
  {
    id: 6,
    name: "Mountain Climbers",
    category: "Cardio",
    difficulty: "Intermédiaire",
    duration: "30-60s",
    description: "Cardio intense avec renforcement du core",
    instructions: [
      "Position de planche haute",
      "Alternez rapidement les genoux vers la poitrine",
      "Gardez le rythme soutenu"
    ],
    musclesWorked: ["Abdominaux", "Cardio", "Épaules"]
  }
];

const ExerciseList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [selectedExercise, setSelectedExercise] = useState(null);

  const categories = ["Tous", "Haut du corps", "Bas du corps", "Core", "Full Body", "Cardio"];
  
  const filteredExercises = exercises.filter(exercise => {
    const matchesSearch = exercise.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "Tous" || exercise.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Débutant": return "bg-green-100 text-green-800";
      case "Intermédiaire": return "bg-yellow-100 text-yellow-800";
      case "Avancé": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  if (selectedExercise) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4 mb-4">
          <Button variant="outline" onClick={() => setSelectedExercise(null)}>
            ← Retour
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl">{selectedExercise.name}</CardTitle>
              <Badge className={getDifficultyColor(selectedExercise.difficulty)}>
                {selectedExercise.difficulty}
              </Badge>
            </div>
            <p className="text-gray-600">{selectedExercise.description}</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-orange-500" />
                <span className="text-sm">{selectedExercise.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-blue-500" />
                <span className="text-sm">{selectedExercise.category}</span>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Instructions :</h3>
              <ol className="list-decimal list-inside space-y-1">
                {selectedExercise.instructions.map((instruction, index) => (
                  <li key={index} className="text-sm text-gray-700">{instruction}</li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Muscles travaillés :</h3>
              <div className="flex flex-wrap gap-2">
                {selectedExercise.musclesWorked.map((muscle, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {muscle}
                  </Badge>
                ))}
              </div>
            </div>

            <Button className="w-full bg-orange-500 hover:bg-orange-600">
              <Play className="w-4 h-4 mr-2" />
              Commencer l'exercice
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input
          placeholder="Rechercher un exercice..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Categories */}
      <div className="flex overflow-x-auto gap-2 pb-2">
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category)}
            className="whitespace-nowrap"
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Exercise List */}
      <div className="grid gap-4">
        {filteredExercises.map((exercise) => (
          <Card
            key={exercise.id}
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setSelectedExercise(exercise)}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold">{exercise.name}</h3>
                <Badge className={getDifficultyColor(exercise.difficulty)}>
                  {exercise.difficulty}
                </Badge>
              </div>
              <p className="text-sm text-gray-600 mb-3">{exercise.description}</p>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <Target className="w-3 h-3" />
                  {exercise.category}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {exercise.duration}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export { ExerciseList };
