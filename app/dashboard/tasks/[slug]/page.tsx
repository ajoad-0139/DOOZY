import TasksContainer from "@/components/containers/tasks_container";
import { TasksContainerSkeleton } from "@/components/skeletons/task_skeleton";
import { Suspense } from "react";

interface PageProps {
    params: Promise<{slug: string}>;
}

const TaskContent = async ({ params }: PageProps) => {
    const { slug } = await params;
    return (
        <TasksContainer slug={slug}/>
    );
};

const DynamicTaskPage = ({ params }: PageProps) => {
    return (
        <Suspense fallback={<TasksContainerSkeleton/>}>
            <TaskContent params={params} />
        </Suspense>
    );
};

export default DynamicTaskPage;