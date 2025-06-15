
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trophy, Calendar, Clock, Target, Flame, Award, TrendingUp, Settings } from "lucide-react";

const ProfileStats = () => {
  const stats = {
    totalWorkouts: 24,
    totalMinutes: 1080,
    currentStreak: 5,
    longestStreak: 12,
    favoriteCategory: "Full Body",
    level: "Intermédiaire",
    weeklyGoal: 4,
    completedThisWeek: 3
  };

  const achievements = [
    { name: "Premier pas", description: "Première séance terminée", unlocked: true, icon: "🎯" },
    { name: "Régularité", description: "5 jours consécutifs", unlocked: true, icon: "🔥" },
    { name: "Endurance", description: "Séance de +30 minutes", unlocked: true, icon: "💪" },
    { name: "Dévoué", description: "20 séances terminées", unlocked: true, icon: "🏆" },
    { name: "Champion", description: "100 séances terminées", unlocked: false, icon: "👑" },
    { name: "Iron Will", description: "30 jours consécutifs", unlocked: false, icon: "⚡" }
  ];

  const weeklyProgress = [
    { day: "Lun", completed: true },
    { day: "Mar", completed: true },
    { day: "Mer", completed: false },
    { day: "Jeu", completed: true },
    { day: "Ven", completed: false },
    { day: "Sam", completed: false },
    { day: "Dim", completed: false }
  ];

  const recentWorkouts = [
    { name: "HIIT Express", duration: 15, date: "Aujourd'hui", calories: 180 },
    { name: "Full Body", duration: 30, date: "Hier", calories: 250 },
    { name: "Core Crusher", duration: 20, date: "Il y a 2 jours", calories: 150 },
    { name: "Legs Power", duration: 25, date: "Il y a 3 jours", calories: 200 }
  ];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-1">Votre Profil</h2>
              <p className="text-purple-100">Niveau {stats.level}</p>
            </div>
            <div className="text-center">
              <Trophy className="w-12 h-12 mx-auto mb-2" />
              <div className="text-2xl font-bold">{stats.totalWorkouts}</div>
              <div className="text-xs text-purple-100">Séances</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Stats */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <Flame className="w-8 h-8 mx-auto mb-2 text-orange-500" />
            <div className="text-2xl font-bold">{stats.currentStreak}</div>
            <div className="text-sm text-gray-600">Jours consécutifs</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <Clock className="w-8 h-8 mx-auto mb-2 text-blue-500" />
            <div className="text-2xl font-bold">{Math.round(stats.totalMinutes / 60)}h</div>
            <div className="text-sm text-gray-600">Temps total</div>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Objectif hebdomadaire
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">
              {stats.completedThisWeek} / {stats.weeklyGoal} séances
            </span>
            <Badge variant={stats.completedThisWeek >= stats.weeklyGoal ? "default" : "secondary"}>
              {Math.round((stats.completedThisWeek / stats.weeklyGoal) * 100)}%
            </Badge>
          </div>
          
          <div className="flex justify-between gap-2">
            {weeklyProgress.map((day, index) => (
              <div key={index} className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs mb-1 ${
                    day.completed
                      ? "bg-green-500 text-white"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {day.completed ? "✓" : day.day[0]}
                </div>
                <span className="text-xs text-gray-500">{day.day}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="w-5 h-5" />
            Accomplissements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg border transition-all ${
                  achievement.unlocked
                    ? "bg-yellow-50 border-yellow-200"
                    : "bg-gray-50 border-gray-200 opacity-60"
                }`}
              >
                <div className="text-center">
                  <div className="text-2xl mb-1">{achievement.icon}</div>
                  <div className="font-medium text-sm">{achievement.name}</div>
                  <div className="text-xs text-gray-600">{achievement.description}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Workouts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Séances récentes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentWorkouts.map((workout, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-sm">{workout.name}</div>
                  <div className="text-xs text-gray-600">{workout.date}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium">{workout.duration} min</div>
                  <div className="text-xs text-gray-600">{workout.calories} cal</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Settings */}
      <Card>
        <CardContent className="p-4">
          <Button variant="outline" className="w-full justify-start">
            <Settings className="w-4 h-4 mr-2" />
            Paramètres
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export { ProfileStats };
