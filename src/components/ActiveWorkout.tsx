
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Play, Pause, Square, SkipForward, Volume2, VolumeX } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ActiveWorkout = ({ workout, onComplete, onExit }) => {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [workoutStartTime] = useState(Date.now());
  const [soundEnabled, setSoundEnabled] = useState(true);
  const { toast } = useToast();

  const currentExercise = workout.exercises[currentExerciseIndex];
  const totalExercises = workout.exercises.length;
  const progress = ((currentExerciseIndex + (isResting ? 0.5 : 0)) / totalExercises) * 100;

  useEffect(() => {
    let interval;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => {
          if (time <= 1) {
            handleTimerComplete();
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const handleTimerComplete = () => {
    if (soundEnabled) {
      // Simulation d'un son (dans une vraie app, on utiliserait l'API Audio)
      console.log("Beep! Timer complete");
    }

    if (isResting) {
      // Fin du repos, passer à l'exercice suivant
      if (currentExerciseIndex < totalExercises - 1) {
        setCurrentExerciseIndex(prev => prev + 1);
        setIsResting(false);
        setTimeLeft(workout.exercises[currentExerciseIndex + 1].duration);
        toast({
          title: "Repos terminé !",
          description: `Commencez: ${workout.exercises[currentExerciseIndex + 1].name}`,
        });
      } else {
        // Fin du workout
        completeWorkout();
      }
    } else {
      // Fin de l'exercice, commencer le repos
      if (currentExercise.rest > 0) {
        setIsResting(true);
        setTimeLeft(currentExercise.rest);
        toast({
          title: "Exercice terminé !",
          description: `Temps de repos: ${currentExercise.rest}s`,
        });
      } else {
        // Pas de repos, passer directement au suivant
        handleTimerComplete();
      }
    }
  };

  const startTimer = () => {
    if (!isRunning && timeLeft === 0) {
      setTimeLeft(isResting ? currentExercise.rest : currentExercise.duration);
    }
    setIsRunning(true);
  };

  const pauseTimer = () => {
    setIsRunning(false);
  };

  const skipExercise = () => {
    if (currentExerciseIndex < totalExercises - 1) {
      setCurrentExerciseIndex(prev => prev + 1);
      setIsResting(false);
      setTimeLeft(0);
      setIsRunning(false);
    } else {
      completeWorkout();
    }
  };

  const completeWorkout = () => {
    const workoutDuration = Math.round((Date.now() - workoutStartTime) / 1000 / 60);
    toast({
      title: "Félicitations ! 🎉",
      description: `Workout terminé en ${workoutDuration} minutes !`,
    });
    onComplete();
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold">{workout.name}</h1>
          <p className="text-sm text-gray-600">
            Exercice {currentExerciseIndex + 1} sur {totalExercises}
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setSoundEnabled(!soundEnabled)}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </Button>
          <Button variant="outline" onClick={onExit}>
            <Square className="w-4 h-4 mr-2" />
            Quitter
          </Button>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <Progress value={progress} className="h-2" />
        <p className="text-xs text-gray-600 mt-1">
          {Math.round(progress)}% complété
        </p>
      </div>

      {/* Current Exercise */}
      <Card className="mb-6">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-2">
            <Badge variant={isResting ? "secondary" : "default"} className="text-lg px-4 py-2">
              {isResting ? "REPOS" : "EXERCICE"}
            </Badge>
          </div>
          <CardTitle className="text-2xl">
            {isResting ? "Temps de repos" : currentExercise.name}
          </CardTitle>
          {!isResting && (
            <p className="text-gray-600">
              {currentExercise.reps} répétitions
            </p>
          )}
        </CardHeader>
        <CardContent className="text-center space-y-6">
          {/* Timer */}
          <div className="relative">
            <div className="text-6xl font-bold text-orange-600 mb-2">
              {formatTime(timeLeft)}
            </div>
            <div className="text-sm text-gray-600">
              {isResting ? "Récupération" : "Temps d'exercice"}
            </div>
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4">
            {!isRunning ? (
              <Button 
                onClick={startTimer}
                size="lg"
                className="bg-green-500 hover:bg-green-600"
              >
                <Play className="w-6 h-6 mr-2" />
                {timeLeft === 0 ? "Commencer" : "Reprendre"}
              </Button>
            ) : (
              <Button 
                onClick={pauseTimer}
                size="lg"
                variant="outline"
              >
                <Pause className="w-6 h-6 mr-2" />
                Pause
              </Button>
            )}
            
            <Button 
              onClick={skipExercise}
              size="lg"
              variant="outline"
            >
              <SkipForward className="w-6 h-6 mr-2" />
              Passer
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Exercise List */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Programme</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {workout.exercises.map((exercise, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
                  index === currentExerciseIndex
                    ? "bg-orange-100 border-2 border-orange-300"
                    : index < currentExerciseIndex
                    ? "bg-green-50 border border-green-200"
                    : "bg-gray-50 border border-gray-200"
                }`}
              >
                <div className="flex-1">
                  <div className="font-medium text-sm">{exercise.name}</div>
                  <div className="text-xs text-gray-600">
                    {exercise.duration}s • {exercise.reps} reps
                    {exercise.rest > 0 && ` • ${exercise.rest}s repos`}
                  </div>
                </div>
                <div className="text-xs">
                  {index < currentExerciseIndex ? (
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      ✓
                    </Badge>
                  ) : index === currentExerciseIndex ? (
                    <Badge className="bg-orange-500">
                      En cours
                    </Badge>
                  ) : (
                    <Badge variant="outline">
                      À venir
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export { ActiveWorkout };
