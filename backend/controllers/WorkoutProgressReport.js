const ScheduleWorkout = require("../models/ScheduleWorkout");
const WorkoutEntry = require("../models/WorkoutEntry");



const getWorkoutProgress = async (req, res) => {
  try {
    const schedules = await ScheduleWorkout.find();
    const entries = await WorkoutEntry.find();

    const report = schedules.map((schedule) => {
      const { workout, date, exercises } = schedule;
      const entry = entries.find(
        (e) =>
          e.workout === workout &&
          new Date(e.date).toDateString() === new Date(date).toDateString()
      );

      let totalScore = 0;
      let totalPossible = 0;
      let completedExercises = [];
      let exerciseDetails = [];

      exercises.forEach((ex) => {
        const done = entry?.exercises?.find((x) => x.name === ex.name);
        let exScore = 0;

        if (done) {
          const setScore = Math.min(done.sets / ex.sets, 1);
          const repScore = Math.min(done.reps / ex.reps, 1);
          const weightScore = Math.min(done.weight / ex.weight, 1);

          exScore = ((setScore + repScore + weightScore) / 3) * 100;
          completedExercises.push(done);

          exerciseDetails.push({
            name: ex.name,
            scheduled: { sets: ex.sets, reps: ex.reps, weight: ex.weight },
            completed: { sets: done.sets, reps: done.reps, weight: done.weight },
            percentage: Math.round(exScore),
          });
        } else {
          exerciseDetails.push({
            name: ex.name,
            scheduled: { sets: ex.sets, reps: ex.reps, weight: ex.weight },
            completed: null,
            percentage: 0,
          });
        }

        totalScore += exScore;
        totalPossible += 100;
      });

      const percentage =
        totalPossible > 0 ? Math.round((totalScore / totalPossible) * 100) : 0;

      let remark = "Not Attempted";
      if (percentage >= 90) remark = "🏆 Excellent Performance";
      else if (percentage >= 70) remark = "💪 Good Progress";
      else if (percentage >= 40) remark = "⚠️ Needs Improvement";
      else if (percentage > 0) remark = "🚧 Poor Effort";

      return {
        date,
        workout,
        scheduledExercises: exercises,
        completedExercises,
        percentage,
        remark,
        exerciseDetails,
      };
    });

    res.json(report);
  } catch (error) {
    console.error("Error generating progress report:", error);
    res.status(500).json({ message: "Server error generating report" });
  }
};
module.exports = { getWorkoutProgress };

