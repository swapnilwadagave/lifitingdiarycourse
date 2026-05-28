import { format } from "date-fns";
import { auth } from "@clerk/nextjs/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { WorkoutDatePicker } from "./_components/workout-date-picker";
import { getWorkoutsForDate } from "@/data/workouts";

interface Props {
  searchParams: Promise<{ date?: string }>;
}

export default async function DashboardPage({ searchParams }: Props) {
  const { userId } = await auth();
  const { date } = await searchParams;

  const selectedDate = date ? new Date(date) : new Date();
  const workoutsForDate = await getWorkoutsForDate(userId!, selectedDate);

  return (
    <div className="container mx-auto max-w-2xl py-10 px-4">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      <div className="mb-8">
        <p className="text-sm text-muted-foreground mb-2">Selected date</p>
        <WorkoutDatePicker selectedDateStr={format(selectedDate, "yyyy-MM-dd")} />
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">
          Workouts on {format(selectedDate, "do MMM yyyy")}
        </h2>

        {workoutsForDate.length === 0 ? (
          <Card>
            <CardContent className="py-10 text-center text-muted-foreground">
              No workouts logged for this date.
            </CardContent>
          </Card>
        ) : (
          <div className="flex flex-col gap-4">
            {workoutsForDate.map((workout) => {
              const durationMs = workout.finishedAt
                ? workout.finishedAt.getTime() - workout.startedAt.getTime()
                : null;
              const durationMin = durationMs
                ? Math.round(durationMs / 60000)
                : null;

              return (
                <Card key={workout.id}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">
                        {workout.name ?? "Untitled Workout"}
                      </CardTitle>
                      {durationMin !== null && (
                        <Badge variant="secondary">{durationMin} min</Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    {workout.workoutExercises.length === 0 ? (
                      <p className="text-sm text-muted-foreground">No exercises logged.</p>
                    ) : (
                      <ul className="divide-y">
                        {workout.workoutExercises.map((we) => {
                          const setCount = we.sets.length;
                          const firstSet = we.sets[0];
                          return (
                            <li
                              key={we.id}
                              className="flex items-center justify-between py-2 text-sm"
                            >
                              <span className="font-medium">{we.exercise.name}</span>
                              <span className="text-muted-foreground">
                                {setCount > 0 && firstSet
                                  ? firstSet.weightKg && Number(firstSet.weightKg) > 0
                                    ? `${setCount} sets @ ${firstSet.weightKg}kg`
                                    : `${setCount} sets`
                                  : "—"}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
