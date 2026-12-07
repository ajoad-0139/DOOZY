
import type { TaskViewProps } from "@/types/task";
import DailyTaskCard from "../cards/daily_task_card";

const DailyView = ({ tasks }: TaskViewProps) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const days = [0, 1, 2, 3, 4, 5, 6,].map((i) => {
    const date = new Date(today);
    date.setDate(date.getDate() + i);

    const nextDay = new Date(date);
    nextDay.setDate(nextDay.getDate() + 1);

    const dayTasks = tasks
      .filter((task) => {
        const start = new Date(task.startDate);
        const end = new Date(task.endDate);

        return start < nextDay && end > date;
      })
      .sort(
        (a, b) =>
          new Date(a.startDate).getTime() -
          new Date(b.startDate).getTime()
      );

    return { date, tasks: dayTasks };
  });

  return (
    <div className="flex max-w-3xl flex-col gap-10 text-gray-900 p-8">
      {days.map(({ date, tasks }) => {
        const isToday = date.getTime() === today.getTime();

        return (
          <section
            key={date.toISOString()}
            className="grid grid-cols-1 gap-3 sm:grid-cols-[90px_1fr] sm:gap-x-4"
          >
            {/* Date */}
            <header className="flex items-baseline gap-2 self-start sm:sticky sm:top-2">
              <span
                className={`text-2xl font-bold ${
                  isToday ? "text-blue-500" : ""
                }`}
              >
                {date.getDate()}
              </span>

              <span
                className={`text-sm ${
                  isToday ? "text-blue-500" : "text-gray-400"
                }`}
              >
                {date.toLocaleDateString([], { weekday: "short" })}
              </span>
            </header>

            {/* Tasks */}
            {tasks.length === 0 ? (
              <div className="flex pl-20">
                <div className="w-full py-4 flex flex-col items-start justify-center  bg-[#f7f3e8] px-4  rounded-md shadow-sm">
                  <p className="text-sm font-semibold text-gray-500">
                    No tasks for this day
                  </p>
                  <p className="text-xs text-gray-400">
                    Looks like you have some free time!
                  </p>
                </div>
              </div>
            ) : (
              <ol>
                {tasks.map((task, index) => {
                  const start = new Date(task.startDate);
                  const end = new Date(task.endDate);

                  const continued = start < date;

                  const time = (value: Date) =>
                    value.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: false,
                    });

                  return (
                    <li
                      key={task.id}
                      className="relative grid grid-cols-[48px_20px_1fr] items-start gap-x-2 pb-3"
                    >
                      {/* Time */}
                      <time className="pt-1 text-right text-sm text-gray-400">
                        {continued ? "00:00" : time(start)}
                      </time>

                      {/* Timeline */}
                      <span className="relative flex h-full justify-center">
                        <span className="z-10 mt-2 h-2.5 w-2.5 rounded-full border border-gray-400 bg-white" />

                        {index < tasks.length - 1 && (
                          <span className="absolute -bottom-2 top-4.5 w-px bg-gray-300" />
                        )}
                      </span>

                      {/* Task Card */}
                      <DailyTaskCard task={task}/>
                    </li>
                  );
                })}
              </ol>
            )}
          </section>
        );
      })}
    </div>
  );
};

export default DailyView;
