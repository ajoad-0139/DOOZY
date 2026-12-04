import TasksContainer from "@/components/containers/tasks_container";
import { Suspense } from "react";

interface PageProps {
    params: Promise<{slug: string}>;
}

const TaskContent = async ({ params }: PageProps) => {
    const { slug } = await params;
    console.log(slug)
    return (
        <TasksContainer/>
    );
};

const DynamicTaskPage = ({ params }: PageProps) => {
    return (
        <Suspense fallback={<div>Loading tasks...</div>}>
            <TaskContent params={params} />
        </Suspense>
    );
};

export default DynamicTaskPage;